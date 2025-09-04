const fs = require('fs');
const path = require('path');

// Critical imports that need to be fixed for the build to work
const criticalFixes = {
  'avatar.tsx': {
    'import * as AvatarPrimitive from \'\';': 'import * as AvatarPrimitive from "@radix-ui/react-avatar";'
  },
  'badge.tsx': {
    'import { Slot } from \'\';': 'import { Slot } from "@radix-ui/react-slot";',
    'import { cva } from \'\';': 'import { cva } from "class-variance-authority";'
  },
  'button.tsx': {
    'import { Slot } from \'\';': 'import { Slot } from "@radix-ui/react-slot";',
    'import { cva } from \'\';': 'import { cva } from "class-variance-authority";'
  },
  'dropdown-menu.tsx': {
    'import * as DropdownMenuPrimitive from \'\';': 'import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";'
  },
  'label.tsx': {
    'import * as LabelPrimitive from \'\';': 'import * as LabelPrimitive from "@radix-ui/react-label";'
  },
  'select.tsx': {
    'import * as SelectPrimitive from \'\';': 'import * as SelectPrimitive from "@radix-ui/react-select";'
  },
  'sheet.tsx': {
    'import * as SheetPrimitive from \'\';': 'import * as SheetPrimitive from "@radix-ui/react-dialog";'
  },
  'slider.tsx': {
    'import * as SliderPrimitive from \'\';': 'import * as SliderPrimitive from "@radix-ui/react-slider";'
  },
  'switch.tsx': {
    'import * as SwitchPrimitive from \'\';': 'import * as SwitchPrimitive from "@radix-ui/react-switch";'
  },
  'tabs.tsx': {
    'import * as TabsPrimitive from \'\';': 'import * as TabsPrimitive from "@radix-ui/react-tabs";'
  },
  'alert-dialog.tsx': {
    'import * as AlertDialogPrimitive from \'\';': 'import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";'
  },
  'aspect-ratio.tsx': {
    'import * as AspectRatioPrimitive from \'\';': 'import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";'
  },
  'breadcrumb.tsx': {
    'import { Slot } from \'\';': 'import { Slot } from "@radix-ui/react-slot";'
  },
  'checkbox.tsx': {
    'import * as CheckboxPrimitive from \'\';': 'import * as CheckboxPrimitive from "@radix-ui/react-checkbox";'
  }
};

function fixCriticalImports(dirPath) {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixCriticalImports(filePath);
    } else if (file.endsWith('.tsx') && criticalFixes[file]) {
      let content = fs.readFileSync(filePath, 'utf8');
      let modified = false;

      // Apply fixes for this specific file
      for (const [oldImport, newImport] of Object.entries(criticalFixes[file])) {
        if (content.includes(oldImport)) {
          content = content.replace(oldImport, newImport);
          modified = true;
          console.log(`Fixed ${oldImport} -> ${newImport} in ${file}`);
        }
      }

      if (modified) {
        fs.writeFileSync(filePath, content);
      }
    }
  }
}

fixCriticalImports('./apps/admin/src/components/ui');
console.log('Critical import fixes completed!');
