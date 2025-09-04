const fs = require('fs');

// All the remaining empty imports that need to be fixed
const fixes = [
  {
    file: 'apps/admin/src/components/ui/dialog.tsx',
    oldImport: 'import * as DialogPrimitive from \'\';',
    newImport: 'import * as DialogPrimitive from "@radix-ui/react-dialog";'
  },
  {
    file: 'apps/admin/src/components/ui/form.tsx',
    oldImport: 'import * as LabelPrimitive from \'\';',
    newImport: 'import * as LabelPrimitive from "@radix-ui/react-label";'
  },
  {
    file: 'apps/admin/src/components/ui/form.tsx',
    oldImport: 'import { Slot } from \'\';',
    newImport: 'import { Slot } from "@radix-ui/react-slot";'
  },
  {
    file: 'apps/admin/src/components/ui/hover-card.tsx',
    oldImport: 'import * as HoverCardPrimitive from \'\';',
    newImport: 'import * as HoverCardPrimitive from "@radix-ui/react-hover-card";'
  },
  {
    file: 'apps/admin/src/components/ui/menubar.tsx',
    oldImport: 'import * as MenubarPrimitive from \'\';',
    newImport: 'import * as MenubarPrimitive from "@radix-ui/react-menubar";'
  },
  {
    file: 'apps/admin/src/components/ui/navigation-menu.tsx',
    oldImport: 'import * as NavigationMenuPrimitive from \'\';',
    newImport: 'import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";'
  },
  {
    file: 'apps/admin/src/components/ui/popover.tsx',
    oldImport: 'import * as PopoverPrimitive from \'\';',
    newImport: 'import * as PopoverPrimitive from "@radix-ui/react-popover";'
  },
  {
    file: 'apps/admin/src/components/ui/progress.tsx',
    oldImport: 'import * as ProgressPrimitive from \'\';',
    newImport: 'import * as ProgressPrimitive from "@radix-ui/react-progress";'
  },
  {
    file: 'apps/admin/src/components/ui/radio-group.tsx',
    oldImport: 'import * as RadioGroupPrimitive from \'\';',
    newImport: 'import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";'
  },
  {
    file: 'apps/admin/src/components/ui/scroll-area.tsx',
    oldImport: 'import * as ScrollAreaPrimitive from \'\';',
    newImport: 'import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";'
  },
  {
    file: 'apps/admin/src/components/ui/separator.tsx',
    oldImport: 'import * as SeparatorPrimitive from \'\';',
    newImport: 'import * as SeparatorPrimitive from "@radix-ui/react-separator";'
  },
  {
    file: 'apps/admin/src/components/ui/sidebar.tsx',
    oldImport: 'import { Slot } from \'\';',
    newImport: 'import { Slot } from "@radix-ui/react-slot";'
  },
  {
    file: 'apps/admin/src/components/ui/toggle-group.tsx',
    oldImport: 'import * as ToggleGroupPrimitive from \'\';',
    newImport: 'import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";'
  },
  {
    file: 'apps/admin/src/components/ui/toggle.tsx',
    oldImport: 'import * as TogglePrimitive from \'\';',
    newImport: 'import * as TogglePrimitive from "@radix-ui/react-toggle";'
  },
  {
    file: 'apps/admin/src/components/ui/tooltip.tsx',
    oldImport: 'import * as TooltipPrimitive from \'\';',
    newImport: 'import * as TooltipPrimitive from "@radix-ui/react-tooltip";'
  }
];

fixes.forEach(({ file, oldImport, newImport }) => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes(oldImport)) {
      content = content.replace(oldImport, newImport);
      fs.writeFileSync(file, content);
      console.log(`Fixed: ${file} - ${oldImport} -> ${newImport}`);
    }
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log('All remaining import fixes completed!');
