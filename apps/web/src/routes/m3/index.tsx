import { PackageIndex } from "~/components/package-index";
import { sidebars } from "~/nav";

const pages = sidebars.m3.slice(1);

export default function M3Index() {
  return (
    <PackageIndex
      title="Material 3"
      description="Material 3 Expressive components on the same API as UI."
      snippet={`import { Button } from "@/components/m3/button";
import { Dialog } from "@/components/m3/dialog";
import { NavigationBar } from "@/components/m3/navigation-bar";
import { TextField } from "@/components/m3/text-field";`}
      pages={pages}
    />
  );
}
