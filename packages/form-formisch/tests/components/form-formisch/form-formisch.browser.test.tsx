import { createForm, Field, Form, reset } from "@formisch/solid/v2";
import { cleanup, render } from "@solidjs/testing-library";
import * as v from "valibot";
import { afterEach, expect, test, vi } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";
import {
  CheckboxField,
  RadioGroupField,
  SelectField,
  SwitchField,
  TextareaField,
  TextField,
} from "@/components/form-formisch";

afterEach(cleanup);

const Schema = v.object({
  email: v.pipe(v.string(), v.email("Enter a valid email.")),
  bio: v.string(),
  role: v.picklist(["dev", "design"], "Pick a role."),
  plan: v.picklist(["free", "pro"], "Pick a plan."),
  terms: v.literal(true, "Accept the terms."),
  news: v.boolean(),
});

function setup(initialInput: Partial<v.InferInput<typeof Schema>> = {}) {
  const onSubmit = vi.fn();
  const refs: Record<string, HTMLElement> = {};
  render(() => {
    const form = createForm({
      schema: Schema,
      initialInput: { bio: "", news: false, ...initialInput },
    });
    return (
      <Form of={form} onSubmit={(output) => onSubmit(output)}>
        <Field of={form} path={["email"]}>
          {(field) => (
            <TextField
              field={field}
              ref={(element) => {
                refs.email = element;
              }}
              type="email"
              label="Email"
              placeholder="ada@example.com"
            />
          )}
        </Field>
        <Field of={form} path={["bio"]}>
          {(field) => <TextareaField field={field} label="Bio" />}
        </Field>
        <Field of={form} path={["role"]}>
          {(field) => (
            <SelectField
              field={field}
              label="Role"
              placeholder="Pick one"
              options={[
                { value: "dev", label: "Developer" },
                { value: "design", label: "Designer" },
              ]}
            />
          )}
        </Field>
        <Field of={form} path={["plan"]}>
          {(field) => (
            <RadioGroupField
              field={field}
              ref={(element) => {
                refs.plan = element;
              }}
              label="Plan"
              options={[
                { value: "free", label: "Free" },
                { value: "pro", label: "Pro" },
              ]}
            />
          )}
        </Field>
        <Field of={form} path={["terms"]}>
          {(field) => <CheckboxField field={field} label="Terms" />}
        </Field>
        <Field of={form} path={["news"]}>
          {(field) => <SwitchField field={field} label="News" />}
        </Field>
        <button type="submit">Send</button>
        <button type="button" onClick={() => reset(form)}>
          Reset
        </button>
      </Form>
    );
  });
  return { onSubmit, refs };
}

const email = () => page.getByRole("textbox", { name: "Email" });
const send = () => page.getByRole("button", { name: "Send" });

test("all fields write to the form and submit typed output", async () => {
  const { onSubmit, refs } = setup();
  await email().fill("ada@example.com");
  await page.getByRole("textbox", { name: "Bio" }).fill("Math");
  await page.getByText("Role").click();
  await page.getByRole("option", { name: "Designer" }).click();
  await expect.element(page.getByRole("combobox", { name: "Role" })).toHaveTextContent("Designer");
  await page.getByRole("radio", { name: "Pro" }).click();
  await page.getByText("Terms").click();
  await page.getByText("News").click();
  await send().click();
  await vi.waitFor(() =>
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      email: "ada@example.com",
      bio: "Math",
      role: "design",
      plan: "pro",
      terms: true,
      news: true,
    }),
  );
  expect(refs.email).toBe(email().element());
  expect(refs.plan).toBe(page.getByRole("radiogroup", { name: "Plan" }).element());
});

test("an invalid submit shows errors and focuses the first bad field, and a fix clears its error", async () => {
  const { onSubmit } = setup();
  await send().click();
  await expect.element(page.getByText("Enter a valid email.")).toBeVisible();
  await expect.element(page.getByText("Pick a role.")).toBeVisible();
  await expect.element(page.getByText("Pick a plan.")).toBeVisible();
  await expect.element(page.getByText("Accept the terms.")).toBeVisible();
  await expect.element(email()).toHaveFocus();
  await expect.element(email()).toHaveAttribute("aria-invalid", "true");
  expect(onSubmit).not.toHaveBeenCalled();

  await userEvent.keyboard("ada@example.com");
  await expect.element(page.getByText("Enter a valid email.")).not.toBeInTheDocument();
  await expect.element(email()).toHaveFocus();
});

test("an invalid submit can focus a select and a radio", async () => {
  setup({ email: "ada@example.com", terms: true });
  await send().click();
  await expect.element(page.getByRole("combobox", { name: "Role" })).toHaveFocus();
  await page.getByRole("combobox", { name: "Role" }).click();
  await page.getByRole("option", { name: "Developer" }).click();
  await send().click();
  await expect.element(page.getByRole("radio", { name: "Free" })).toHaveFocus();
});

test("shows initial values, and reset restores them", async () => {
  setup({ email: "ada@example.com", role: "dev", plan: "free", terms: true, news: true });
  const role = page.getByRole("combobox", { name: "Role" });
  const news = page.getByRole("switch", { name: "News" });
  await expect.element(role).toHaveTextContent("Developer");
  await expect.element(page.getByRole("radio", { name: "Free" })).toHaveAttribute("data-checked");

  await email().fill("nope");
  await news.click();
  await page.getByRole("radio", { name: "Pro" }).click();
  await expect.element(news).toHaveAttribute("data-unchecked");

  await page.getByRole("button", { name: "Reset" }).click();
  await expect.element(email()).toHaveValue("ada@example.com");
  await expect.element(news).toHaveAttribute("data-checked");
  await expect.element(page.getByRole("radio", { name: "Free" })).toHaveAttribute("data-checked");
});
