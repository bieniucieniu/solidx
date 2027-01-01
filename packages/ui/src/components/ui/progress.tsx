import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/solid/progress";
import { type ComponentProps } from "solid-js";
import { pcn } from "@/lib/utils";

export function Progress(props: ComponentProps<typeof ProgressPrimitive>) {
  return <ProgressPrimitive {...props} class={pcn("flex w-full flex-col gap-2", props.class)} />;
}

export function ProgressLabel(props: ComponentProps<typeof ProgressLabelPrimitive>) {
  return (
    <ProgressLabelPrimitive
      {...props}
      class={pcn("text-xs/relaxed font-medium text-foreground", props.class)}
    />
  );
}

export function ProgressValue(props: ComponentProps<typeof ProgressValuePrimitive>) {
  return (
    <ProgressValuePrimitive
      {...props}
      class={pcn("text-xs/relaxed text-muted-foreground tabular-nums", props.class)}
    />
  );
}

export function ProgressTrack(props: ComponentProps<typeof ProgressTrackPrimitive>) {
  return (
    <ProgressTrackPrimitive
      {...props}
      class={pcn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-md bg-muted",
        props.class,
      )}
    />
  );
}

/** Fills the track. ui-sdk sets its width from the value. */
export function ProgressIndicator(props: ComponentProps<typeof ProgressIndicatorPrimitive>) {
  return (
    <ProgressIndicatorPrimitive
      {...props}
      class={pcn(
        "h-full bg-primary transition-all data-indeterminate:w-full data-indeterminate:animate-pulse",
        props.class,
      )}
    />
  );
}
