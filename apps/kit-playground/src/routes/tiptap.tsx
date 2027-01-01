import { Tiptap, TiptapContent, useEditor, useTiptapState } from "@/components/tiptap";
import StarterKit from "@tiptap/starter-kit";

function WordCount() {
  const words = useTiptapState({
    selector: ({ editor }) => editor?.getText().split(/\s+/).filter(Boolean).length ?? 0,
  });
  return <p class="px-4 pb-2 text-xs text-muted-foreground">{words()} words</p>;
}

export default function TiptapPage() {
  const editor = useEditor(() => ({
    extensions: [StarterKit],
    content: "<h2>Tiptap on Solid 2</h2><p>Type here to see the word count follow.</p>",
  }));
  return (
    <div class="rounded-lg border">
      <Tiptap editor={editor}>
        <TiptapContent />
        <WordCount />
      </Tiptap>
    </div>
  );
}
