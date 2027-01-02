import Moon from "@lucide/solid/icons/moon";
import Sun from "@lucide/solid/icons/sun";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItemIndicator,
  DropdownMenuItemLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { For, createSignal, untrack } from "solid-js";

type Theme = "light" | "dark";
type ThemePreference = Theme | "system";

export const THEME_STORAGE_KEY = "solidx-theme";

// Runs in <head> before paint, so the first frame already has the right theme.
// Anything other than "light" / "dark" (missing, "system") follows the OS setting.
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})()`;

const options: { value: ThemePreference; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

function parsePreference(value: unknown): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

function readStoredPreference(): ThemePreference {
  try {
    return parsePreference(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    localStorage.removeItem(THEME_STORAGE_KEY);
    // Storage blocked: keep following the OS.
    return "system";
  }
}

const isBrowser = typeof document !== "undefined";

// The current theme lives in plain variables too: Solid 2 applies signal writes on the next
// microtask, and the <html> class must change in the same task as the choice.
let systemValue: Theme =
  isBrowser && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const [preference, setPreference] = createSignal<ThemePreference>(
  isBrowser ? readStoredPreference() : "system",
);

function applyTheme(preferenceValue: ThemePreference = untrack(preference)) {
  const theme = preferenceValue === "system" ? systemValue : preferenceValue;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function setThemePreference(next: ThemePreference) {
  setPreference(next);
  applyTheme(next);
  try {
    if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable (private mode, blocked site data).
  }
}

if (isBrowser) {
  // In "system" mode, follow the OS theme live, not only on load.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    systemValue = event.matches ? "dark" : "light";
    applyTheme();
  });

  // Keep other open tabs in step when the choice changes in one of them.
  window.addEventListener("storage", (event) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    setPreference(parsePreference(event.newValue));
    applyTheme();
  });
}

export function ThemeToggle(props: { class?: string }) {
  // The server can't know the theme, so the markup must not depend on it (hydration would
  // fail). Both icons render and the `.dark` class on <html> picks one, from the first paint.
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Change theme"
        class={buttonVariants({ variant: "ghost", size: "icon-lg", class: props.class })}
      >
        <Sun class="dark:hidden" />
        <Moon class="hidden dark:inline" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={preference()}
          onValueChange={(value) => setThemePreference(parsePreference(value))}
        >
          <For each={options}>
            {(option) => (
              <DropdownMenuRadioItem value={option.value}>
                <DropdownMenuItemLabel>{option.label}</DropdownMenuItemLabel>
                <DropdownMenuItemIndicator />
              </DropdownMenuRadioItem>
            )}
          </For>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
