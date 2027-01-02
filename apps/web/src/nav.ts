export type PackageId = "ui" | "m3" | "motion" | "xyflow" | "tiptap";

export type NavItem = {
  title: string;
  href: string;
  /** Pages below this one. The sidebar shows them only while one of them, or this page, is open. */
  children?: NavItem[];
};

export type PackageNav = {
  id: PackageId;
  title: string;
  href: string;
  description: string;
};

export const packages: PackageNav[] = [
  {
    id: "ui",
    title: "UI",
    href: "/ui",
    description: "Buttons, form controls, overlays, and layout.",
  },
  {
    id: "m3",
    title: "Material 3",
    href: "/m3",
    description: "Material 3 Expressive components on the same API as UI.",
  },
  {
    id: "motion",
    title: "Motion",
    href: "/motion",
    description: "Animate, hover, drag, spring, presence, and lists.",
  },
  {
    id: "xyflow",
    title: "XYFlow",
    href: "/xyflow",
    description: "A canvas for nodes and edges.",
  },
  {
    id: "tiptap",
    title: "Tiptap",
    href: "/tiptap",
    description: "Basic, markdown, and menu editors.",
  },
];

export const sidebars: Record<PackageId, NavItem[]> = {
  ui: [
    { title: "Overview", href: "/ui" },
    { title: "Accordion", href: "/ui/accordion" },
    { title: "Alert", href: "/ui/alert" },
    { title: "Alert dialog", href: "/ui/alert-dialog" },
    { title: "Aspect ratio", href: "/ui/aspect-ratio" },
    { title: "Avatar", href: "/ui/avatar" },
    { title: "Badge", href: "/ui/badge" },
    { title: "Breadcrumb", href: "/ui/breadcrumb" },
    { title: "Button", href: "/ui/button" },
    { title: "Button group", href: "/ui/button-group" },
    { title: "Calendar", href: "/ui/calendar" },
    { title: "Card", href: "/ui/card" },
    { title: "Checkbox", href: "/ui/checkbox" },
    { title: "Code block", href: "/ui/code-block" },
    { title: "Collapsible", href: "/ui/collapsible" },
    { title: "Combobox", href: "/ui/combobox" },
    { title: "Context menu", href: "/ui/context-menu" },
    { title: "Dialog", href: "/ui/dialog" },
    { title: "Drawer", href: "/ui/drawer" },
    { title: "Dropdown menu", href: "/ui/dropdown-menu" },
    { title: "Empty", href: "/ui/empty" },
    { title: "Field", href: "/ui/field" },
    { title: "Field layout", href: "/ui/field-layout" },
    {
      title: "Form",
      href: "/ui/form",
      children: [
        { title: "Text field", href: "/ui/form/text-field" },
        { title: "Textarea field", href: "/ui/form/textarea-field" },
        { title: "Select field", href: "/ui/form/select-field" },
        { title: "Radio group field", href: "/ui/form/radio-group-field" },
        { title: "Checkbox field", href: "/ui/form/checkbox-field" },
        { title: "Switch field", href: "/ui/form/switch-field" },
      ],
    },
    { title: "Hover card", href: "/ui/hover-card" },
    { title: "Input", href: "/ui/input" },
    { title: "Input group", href: "/ui/input-group" },
    { title: "Input OTP", href: "/ui/input-otp" },
    { title: "Item", href: "/ui/item" },
    { title: "Kbd", href: "/ui/kbd" },
    { title: "Label", href: "/ui/label" },
    { title: "Menubar", href: "/ui/menubar" },
    { title: "Native select", href: "/ui/native-select" },
    { title: "Navigation menu", href: "/ui/navigation-menu" },
    { title: "Pagination", href: "/ui/pagination" },
    { title: "Popover", href: "/ui/popover" },
    { title: "Progress", href: "/ui/progress" },
    { title: "Radio group", href: "/ui/radio-group" },
    { title: "Resizable", href: "/ui/resizable" },
    { title: "Scroll area", href: "/ui/scroll-area" },
    { title: "Select", href: "/ui/select" },
    { title: "Separator", href: "/ui/separator" },
    { title: "Sheet", href: "/ui/sheet" },
    { title: "Skeleton", href: "/ui/skeleton" },
    { title: "Slider", href: "/ui/slider" },
    { title: "Spinner", href: "/ui/spinner" },
    { title: "Switch", href: "/ui/switch" },
    { title: "Table", href: "/ui/table" },
    { title: "Tabs", href: "/ui/tabs" },
    { title: "Textarea", href: "/ui/textarea" },
    { title: "Toast", href: "/ui/toast" },
    { title: "Toggle", href: "/ui/toggle" },
    { title: "Toggle group", href: "/ui/toggle-group" },
    { title: "Tooltip", href: "/ui/tooltip" },
  ],
  m3: [
    { title: "Overview", href: "/m3" },
    { title: "Foundations", href: "/m3/foundations" },
    { title: "Color scheme", href: "/m3/color-scheme" },
    { title: "Button", href: "/m3/button" },
    { title: "Icon button", href: "/m3/icon-button" },
    { title: "FAB", href: "/m3/fab" },
    { title: "FAB menu", href: "/m3/fab-menu" },
    { title: "Button group", href: "/m3/button-group" },
    { title: "Segmented button", href: "/m3/segmented-button" },
    { title: "Split button", href: "/m3/split-button" },
    { title: "Checkbox", href: "/m3/checkbox" },
    { title: "Radio group", href: "/m3/radio-group" },
    { title: "Switch", href: "/m3/switch" },
    { title: "Slider", href: "/m3/slider" },
    { title: "Chips", href: "/m3/chip" },
    { title: "Text field", href: "/m3/text-field" },
    { title: "Search", href: "/m3/search" },
    { title: "Card", href: "/m3/card" },
    { title: "List", href: "/m3/list" },
    { title: "Divider", href: "/m3/divider" },
    { title: "Scroll area", href: "/m3/scroll-area" },
    { title: "Dialog", href: "/m3/dialog" },
    { title: "Bottom sheet", href: "/m3/bottom-sheet" },
    { title: "Side sheet", href: "/m3/side-sheet" },
    { title: "Menu", href: "/m3/menu" },
    { title: "Tooltip", href: "/m3/tooltip" },
    { title: "Snackbar", href: "/m3/snackbar" },
    { title: "Badge", href: "/m3/badge" },
    { title: "Progress", href: "/m3/progress" },
    { title: "Loading indicator", href: "/m3/loading-indicator" },
    { title: "App bar", href: "/m3/app-bar" },
    { title: "Toolbar", href: "/m3/toolbar" },
    { title: "Tabs", href: "/m3/tabs" },
    { title: "Navigation bar", href: "/m3/navigation-bar" },
    { title: "Navigation rail", href: "/m3/navigation-rail" },
    { title: "Navigation drawer", href: "/m3/navigation-drawer" },
  ],
  motion: [
    { title: "Overview", href: "/motion" },
    { title: "Animate", href: "/motion/animate" },
    { title: "Hover", href: "/motion/hover" },
    { title: "Drag", href: "/motion/drag" },
    { title: "Spring", href: "/motion/spring" },
    { title: "Presence", href: "/motion/presence" },
    { title: "List", href: "/motion/list" },
  ],
  xyflow: [
    { title: "Overview", href: "/xyflow" },
    { title: "Canvas", href: "/xyflow/canvas" },
    { title: "Custom nodes", href: "/xyflow/custom-nodes" },
    { title: "Connecting", href: "/xyflow/connecting" },
    { title: "Edge types", href: "/xyflow/edge-types" },
    { title: "Interaction", href: "/xyflow/interaction" },
  ],
  tiptap: [
    { title: "Overview", href: "/tiptap" },
    { title: "Basic", href: "/tiptap/basic" },
    { title: "Markdown", href: "/tiptap/markdown" },
    { title: "Menus", href: "/tiptap/menus" },
  ],
};

/** The package a path belongs to, or undefined outside the docs. */
export function packageAt(path: string): PackageId | undefined {
  const first = path.split("/")[1];
  return first in sidebars ? (first as PackageId) : undefined;
}

/** Every page of a list in reading order: each one, then its children. */
export function flattenNav(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => [item, ...flattenNav(item.children ?? [])]);
}

/** Whether a path is an item's page or a page below it. */
export function isUnder(path: string, item: NavItem): boolean {
  return path === item.href || path.startsWith(`${item.href}/`);
}

/** The pages before and after a path in its package's sidebar, children included. */
export function neighbours(path: string): { previous?: NavItem; next?: NavItem } {
  const id = packageAt(path);
  if (!id) return {};
  const pages = flattenNav(sidebars[id]);
  const index = pages.findIndex((item) => item.href === path.replace(/\/$/, ""));
  return index < 0 ? {} : { previous: pages[index - 1], next: pages[index + 1] };
}
