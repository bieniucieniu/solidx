import { cleanup, render } from "@solidjs/testing-library";
import { createSignal } from "solid-js";
import { afterEach, describe, expect, test } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";
import {
  Checkbox,
  FieldCardLayout,
  FieldChoiceLayout,
  FieldHorizontalLayout,
  FieldLayout,
  type FieldLayoutProps,
  FieldSetLayout,
  InputControl,
  RadioGroup,
  RadioGroupItem,
  RadioGroupItemLabel,
  Switch,
} from "@/components/ui";

afterEach(cleanup);

const texts = {
  label: "Label",
  description: "Description",
  action: "Action",
  errors: ["Error"],
  warnings: ["Warn"],
};

describe("order of the parts", () => {
  const input: FieldLayoutProps["input"] = (a11y) => <InputControl {...a11y} placeholder="Input" />;

  /** The texts and the input, in document order. */
  function order(container: HTMLElement) {
    const parts = container.querySelectorAll(
      "[data-slot=field-label]:not(:has([data-slot=field])), legend span, [data-slot=field-action], [data-slot=field-description], [data-slot=field-error], [data-slot=field-warning], input",
    );
    return [...parts].map((part) =>
      part instanceof HTMLInputElement ? "Input" : part.textContent,
    );
  }

  test.each([
    ["FieldLayout", FieldLayout, ["Label", "Action", "Error", "Warn", "Input", "Description"]],
    [
      "FieldHorizontalLayout",
      FieldHorizontalLayout,
      ["Label", "Action", "Error", "Warn", "Description", "Input"],
    ],
    [
      "FieldChoiceLayout",
      FieldChoiceLayout,
      ["Input", "Label", "Action", "Error", "Warn", "Description"],
    ],
    ["FieldCardLayout", FieldCardLayout, ["Label", "Error", "Warn", "Description", "Input"]],
    [
      "FieldSetLayout",
      FieldSetLayout,
      ["Label", "Action", "Error", "Warn", "Description", "Input"],
    ],
  ])("%s", (_name, Layout, expected) => {
    const { container } = render(() => <Layout {...texts} input={input} />);
    expect(order(container)).toEqual(expected);
  });
});

describe("accessibility", () => {
  test("label, description and messages reach the input, and warnings do not invalidate it", async () => {
    const [errors, setErrors] = createSignal<string[]>([]);
    render(() => (
      <FieldLayout
        label="Email"
        description="Work address."
        action={<a href="#help">Help</a>}
        errors={errors()}
        warnings={["Looks unusual."]}
        input={(a11y) => <InputControl {...a11y} />}
      />
    ));
    const input = page.getByRole("textbox", { name: "Email", exact: true });
    await expect.element(input).toHaveAccessibleDescription("Work address. Looks unusual.");
    await expect.element(input).not.toHaveAttribute("aria-invalid", "true");
    await expect.element(page.getByRole("link", { name: "Help" })).toBeVisible();

    setErrors(["Not an email."]);
    await expect
      .element(input)
      .toHaveAccessibleDescription("Work address. Not an email. Looks unusual.");
    await expect.element(input).toHaveAttribute("aria-invalid", "true");
    await expect.element(page.getByText("Work address.")).toBeVisible();
  });

  test("several errors and warnings show as lists that describe the input", async () => {
    const { container } = render(() => (
      <FieldLayout
        label="Password"
        errors={["Too short.", "No digit."]}
        warnings={["Easy to guess.", "Used before."]}
        input={(a11y) => <InputControl {...a11y} />}
      />
    ));
    const items = (slot: string) =>
      [...container.querySelectorAll(`[data-slot=${slot}] li`)].map((item) => item.textContent);
    expect(items("field-error")).toEqual(["Too short.", "No digit."]);
    expect(items("field-warning")).toEqual(["Easy to guess.", "Used before."]);
    const input = page.getByRole("textbox", { name: "Password" });
    await expect.element(input).toHaveAccessibleDescription(/Too short.*No digit.*Easy.*Used/);
  });

  test("a message shows without a label", async () => {
    render(() => (
      <FieldLayout
        errors={["Required."]}
        input={(a11y) => <InputControl {...a11y} aria-label="Bare" />}
      />
    ));
    await expect
      .element(page.getByRole("textbox", { name: "Bare" }))
      .toHaveAccessibleDescription("Required.");
  });

  test("an input without texts has no dangling references, and disabled reaches it", async () => {
    render(() => (
      <FieldLayout
        id="own-id"
        disabled
        input={(a11y) => <InputControl {...a11y} aria-label="Bare" />}
      />
    ));
    const input = page.getByRole("textbox", { name: "Bare" });
    await expect.element(input).toBeDisabled();
    await expect.element(input).toHaveAttribute("id", "own-id");
    await expect.element(input).not.toHaveAttribute("aria-labelledby");
    await expect.element(input).not.toHaveAttribute("aria-describedby");
  });

  test("clicking the label toggles a switch, a checkbox and a card", async () => {
    render(() => (
      <>
        <FieldHorizontalLayout label="Wi-Fi" input={(a11y) => <Switch {...a11y} />} />
        <FieldChoiceLayout label="Terms" input={(a11y) => <Checkbox {...a11y} />} />
        <FieldCardLayout
          label="Backups"
          description="Every night."
          input={(a11y) => <Checkbox {...a11y} />}
        />
      </>
    ));
    await page.getByText("Wi-Fi").click();
    await expect
      .element(page.getByRole("switch", { name: "Wi-Fi" }))
      .toHaveAttribute("data-checked");
    await page.getByText("Terms").click();
    await expect
      .element(page.getByRole("checkbox", { name: "Terms" }))
      .toHaveAttribute("data-checked");
    await page.getByText("Every night.").click();
    await expect
      .element(page.getByRole("checkbox", { name: "Backups", exact: true }))
      .toHaveAttribute("data-checked");
  });

  test("the legend names a radio group, without the action's text", async () => {
    render(() => (
      <FieldSetLayout
        label="Plan"
        action={<a href="#compare">Compare</a>}
        input={(a11y) => (
          <RadioGroup {...a11y}>
            <RadioGroupItemLabel>
              <RadioGroupItem value="a" />A
            </RadioGroupItemLabel>
          </RadioGroup>
        )}
      />
    ));
    await expect
      .element(page.getByRole("radiogroup", { name: "Plan", exact: true }))
      .toBeInTheDocument();
    await expect
      .element(page.getByRole("group", { name: "Plan", exact: true }))
      .toBeInTheDocument();
  });
});

test("typing and new errors keep the same input and its focus", async () => {
  const [value, setValue] = createSignal("");
  let created = 0;
  render(() => (
    <FieldLayout
      label="Name"
      errors={value().length > 2 ? ["Too long"] : null}
      input={(a11y) => {
        created++;
        return <InputControl {...a11y} value={value()} onValueChange={setValue} />;
      }}
    />
  ));
  const input = page.getByRole("textbox", { name: "Name" });
  const element = input.element();
  await input.click();
  await userEvent.keyboard("abcd");
  await expect.element(page.getByRole("alert")).toHaveTextContent("Too long");
  expect(value()).toBe("abcd");
  expect(created).toBe(1);
  expect(document.activeElement).toBe(element);
});
