import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox, CheckboxLabel } from "@/components/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxControl,
  ComboboxInput,
  ComboboxItem,
  ComboboxListbox,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerOverlay,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input, InputControl, InputLabel } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Kbd } from "@/components/ui/kbd";
import { Pagination, PaginationItems } from "@/components/ui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem, RadioGroupItemLabel } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetOverlay,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Switch, SwitchLabel } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToastRegion, toast } from "@/components/ui/toast";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { JSX } from "@solidjs/web";

function Section(props: { title: string; children: JSX.Element }) {
  return (
    <section class="flex flex-col gap-3" data-testid={`section-${props.title.toLowerCase()}`}>
      <h2 class="text-sm font-semibold">{props.title}</h2>
      <div class="flex flex-wrap items-start gap-3">{props.children}</div>
    </section>
  );
}

export default function UiPage() {
  return (
    <div class="grid gap-8 md:grid-cols-2">
      <Section title="Buttons">
        <Button>Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
        <Badge>Badge</Badge>
        <Kbd>⌘K</Kbd>
        <Spinner />
      </Section>

      <Section title="Overlays">
        <Dialog>
          <DialogTrigger class={buttonVariants({ variant: "outline" })}>Dialog</DialogTrigger>
          <DialogOverlay />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>Make changes to your profile.</DialogDescription>
            </DialogHeader>
            <Input>
              <InputLabel>Name</InputLabel>
              <InputControl defaultValue="Ada" />
            </Input>
            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
              <DialogClose variant="default">Save</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger class={buttonVariants({ variant: "destructive" })}>
            Delete
          </AlertDialogTrigger>
          <AlertDialogOverlay />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete the project?</AlertDialogTitle>
              <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogClose>Cancel</AlertDialogClose>
              <AlertDialogClose value="confirm" variant="destructive">
                Delete
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Popover>
          <PopoverTrigger class={buttonVariants({ variant: "outline" })}>Popover</PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the layer size.</PopoverDescription>
          </PopoverContent>
        </Popover>
        <Tooltip>
          <TooltipTrigger class={buttonVariants({ variant: "outline" })}>Tooltip</TooltipTrigger>
          <TooltipContent>Add to library</TooltipContent>
        </Tooltip>
        <HoverCard>
          <HoverCardTrigger href="/ui" class="text-xs underline">
            @solidx
          </HoverCardTrigger>
          <HoverCardContent>Solid components on ui-sdk.</HoverCardContent>
        </HoverCard>
        <Sheet>
          <SheetTrigger class={buttonVariants({ variant: "outline" })}>Sheet</SheetTrigger>
          <SheetOverlay />
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Settings</SheetTitle>
              <SheetDescription>Swipe or press Escape to close.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Drawer>
          <DrawerTrigger class={buttonVariants({ variant: "outline" })}>Drawer</DrawerTrigger>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move goal</DrawerTitle>
              <DrawerDescription>Drag down to dismiss.</DrawerDescription>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>
        <Button
          variant="outline"
          onClick={() => toast("Event created", { description: "Friday at 10:00" })}
        >
          Toast
        </Button>
      </Section>

      <Section title="Menus">
        <DropdownMenu>
          <DropdownMenuTrigger class={buttonVariants({ variant: "outline" })}>
            Open menu
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem value="profile">
              Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem value="settings">Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem value="logout" variant="destructive">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Select placeholder="Pick a fruit">
          <SelectTrigger class="w-40" aria-label="Fruit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
        <Combobox>
          <ComboboxControl class="w-48">
            <ComboboxInput placeholder="Framework" aria-label="Framework" />
            <ComboboxTrigger />
          </ComboboxControl>
          <ComboboxContent>
            <ComboboxListbox>
              <ComboboxItem value="solid">Solid</ComboboxItem>
              <ComboboxItem value="svelte">Svelte</ComboboxItem>
              <ComboboxItem value="vue">Vue</ComboboxItem>
            </ComboboxListbox>
          </ComboboxContent>
        </Combobox>
      </Section>

      <Section title="Forms">
        <CheckboxLabel>
          <Checkbox defaultChecked />
          Accept terms
        </CheckboxLabel>
        <SwitchLabel>
          <Switch />
          Airplane mode
        </SwitchLabel>
        <RadioGroup aria-label="Plan" defaultValue="pro" class="w-auto">
          <RadioGroupItemLabel>
            <RadioGroupItem value="free" /> Free
          </RadioGroupItemLabel>
          <RadioGroupItemLabel>
            <RadioGroupItem value="pro" /> Pro
          </RadioGroupItemLabel>
        </RadioGroup>
        <Slider defaultValue={40} class="w-48">
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
              <SliderThumb aria-label="Volume" />
            </SliderTrack>
          </SliderControl>
        </Slider>
        <Progress value={60} class="w-48" aria-label="Upload">
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
        <Toggle aria-label="Bold">B</Toggle>
        <ToggleGroup variant="outline" spacing={0} aria-label="Align">
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      </Section>

      <Section title="Disclosure">
        <Tabs defaultValue="account" class="w-72">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Manage your account.</TabsContent>
          <TabsContent value="password">Change your password.</TabsContent>
        </Tabs>
        <Accordion class="w-72">
          <AccordionItem value="a">
            <AccordionHeader>
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
            </AccordionHeader>
            <AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionHeader>
              <AccordionTrigger>Is it animated?</AccordionTrigger>
            </AccordionHeader>
            <AccordionContent>Yes, with CSS transitions on the panel height.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Section title="Display">
        <Card class="w-64">
          <CardHeader>
            <CardTitle>Card</CardTitle>
            <CardDescription>Plain elements, no primitive.</CardDescription>
          </CardHeader>
          <CardContent>
            <Avatar>
              <AvatarFallback>SK</AvatarFallback>
            </Avatar>
          </CardContent>
        </Card>
        <Alert class="w-64">
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>Solid 2.0 and ui-sdk.</AlertDescription>
        </Alert>
        <Skeleton class="h-10 w-40" />
        <Separator />
        <Pagination pageCount={10}>
          <PaginationItems />
        </Pagination>
        <Calendar defaultValue="2026-11-20" />
      </Section>
      <ToastRegion />
    </div>
  );
}
