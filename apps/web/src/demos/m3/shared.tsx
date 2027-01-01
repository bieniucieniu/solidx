import { cn } from "@solidx/kit/m3";
import { type JSX } from "@solidjs/web";

/** Demo helpers. */
export function DemoRow(props: { label: string; children: JSX.Element; class?: string }) {
  return (
    <div class="flex flex-col gap-2">
      <span class="typescale-label-medium text-on-surface-variant">{props.label}</span>
      <div class={cn("flex flex-wrap items-center gap-3", props.class)}>{props.children}</div>
    </div>
  );
}

export function DemoStack(props: { children: JSX.Element; class?: string }) {
  return <div class={cn("flex w-full flex-col gap-8", props.class)}>{props.children}</div>;
}

export { default as AddIcon } from "@lucide/solid/icons/plus";
export { default as EditIcon } from "@lucide/solid/icons/pencil";
export { default as FavoriteIcon } from "@lucide/solid/icons/heart";
export { default as StarIcon } from "@lucide/solid/icons/star";
export { default as MenuIcon } from "@lucide/solid/icons/menu";
export { default as MoreVertIcon } from "@lucide/solid/icons/ellipsis-vertical";
export { default as SearchIcon } from "@lucide/solid/icons/search";
export { default as ArrowBackIcon } from "@lucide/solid/icons/arrow-left";
export { default as HomeIcon } from "@lucide/solid/icons/house";
export { default as MailIcon } from "@lucide/solid/icons/mail";
export { default as PersonIcon } from "@lucide/solid/icons/user";
export { default as DeleteIcon } from "@lucide/solid/icons/trash";
export { default as InfoIcon } from "@lucide/solid/icons/info";
export { default as SendIcon } from "@lucide/solid/icons/send";
export { default as ShareIcon } from "@lucide/solid/icons/share-2";
export { default as SettingsIcon } from "@lucide/solid/icons/settings";
export { default as CloseIcon } from "@lucide/solid/icons/x";
