import { PackageIndex } from "~/components/package-index";
import { sidebars } from "~/nav";

const pages = sidebars.ui.slice(1);

export default function UIIndex() {
  return (
    <PackageIndex
      title="UI"
      description="Buttons, form controls, overlays, and layout."
      snippet={`import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs } from "@/components/ui/tabs";`}
      pages={pages}
    />
  );
}
