import { cleanup, render } from "@solidjs/testing-library";
import { createSignal } from "solid-js";
import { afterEach, describe, expect, test } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { FieldError, type FieldErrors, FieldSeparator } from "@/components/ui";

afterEach(cleanup);

describe("FieldError", () => {
  test("follows its errors: nothing, one text, then a list without duplicates", async () => {
    const [errors, setErrors] = createSignal<FieldErrors>(null);
    const { container } = render(() => <FieldError errors={errors()} />);
    expect(container.querySelector("[data-slot=field-error]")).toBeNull();

    setErrors([{ message: "Required" }, undefined, { message: "" }]);
    await expect.element(page.getByRole("alert")).toHaveTextContent("Required");
    expect(container.querySelector("li")).toBeNull();

    setErrors(["Too short", { message: "No digits" }, "Too short"]);
    await expect.element(page.getByText("No digits")).toBeVisible();
    expect([...container.querySelectorAll("li")].map((li) => li.textContent)).toEqual([
      "Too short",
      "No digits",
    ]);
  });

  test("children win over errors", async () => {
    render(() => <FieldError errors={["From errors"]}>From children</FieldError>);
    await expect.element(page.getByText("From children")).toBeVisible();
    expect(page.getByText("From errors").query()).toBeNull();
  });
});

test("FieldSeparator shows its text only when it has some", () => {
  const { container } = render(() => (
    <>
      <FieldSeparator />
      <FieldSeparator>Or</FieldSeparator>
    </>
  ));
  const [plain, text] = container.querySelectorAll("[data-slot=field-separator]");
  expect(plain?.querySelector("[data-slot=field-separator-content]")).toBeNull();
  expect(text?.querySelector("[data-slot=field-separator-content]")?.textContent).toBe("Or");
});
