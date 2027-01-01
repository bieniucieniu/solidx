import { DocsPage } from "~/components/preview";
import { NavigationRailDemo } from "~/demos/m3/navigation-rail";
import source from "~/demos/m3/navigation-rail.tsx?raw";

const snippet = `import { NavigationRail, NavigationRailHeader, NavigationRailIcon, NavigationRailItem, NavigationRailLabel } from "@/components/m3/navigation-rail";

<NavigationRail expanded={expanded()}>
  <NavigationRailHeader>
    <IconButton aria-label="Menu" onClick={toggle}><MenuIcon /></IconButton>
    <Fab aria-label="Compose"><EditIcon /></Fab>
  </NavigationRailHeader>
  <NavigationRailItem active>
    <NavigationRailIcon><HomeIcon /></NavigationRailIcon>
    <NavigationRailLabel>Home</NavigationRailLabel>
  </NavigationRailItem>
</NavigationRail>`;

export default function NavigationRailPage() {
  return (
    <DocsPage
      title="Navigation rail"
      description="Collapsed and expanded side navigation for medium and larger windows."
      snippet={snippet}
      source={source}
      sourceTitle="demos/m3/navigation-rail.tsx"
    >
      <NavigationRailDemo />
    </DocsPage>
  );
}
