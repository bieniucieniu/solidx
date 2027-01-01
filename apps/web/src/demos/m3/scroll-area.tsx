import { List, ListItem, ListItemContent, ListItemHeadline } from "@/components/m3/list";
import { ScrollArea } from "@/components/m3/scroll-area";
import { For } from "solid-js";

const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

export function ScrollAreaDemo() {
  return (
    <ScrollArea class="h-72 w-full max-w-xs rounded-medium bg-surface-container-low">
      <List>
        <For each={items} keyed={false}>
          {(item) => (
            <ListItem>
              <ListItemContent>
                <ListItemHeadline>{item()}</ListItemHeadline>
              </ListItemContent>
            </ListItem>
          )}
        </For>
      </List>
    </ScrollArea>
  );
}
