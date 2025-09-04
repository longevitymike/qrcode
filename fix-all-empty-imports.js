const fs = require('fs');
const path = require('path');

// Mapping of component names to their correct Radix UI imports
const importMappings = {
  'AccordionPrimitive': '@radix-ui/react-accordion',
  'AlertDialogPrimitive': '@radix-ui/react-alert-dialog',
  'AspectRatioPrimitive': '@radix-ui/react-aspect-ratio',
  'AvatarPrimitive': '@radix-ui/react-avatar',
  'CheckboxPrimitive': '@radix-ui/react-checkbox',
  'CollapsiblePrimitive': '@radix-ui/react-collapsible',
  'ContextMenuPrimitive': '@radix-ui/react-context-menu',
  'DialogPrimitive': '@radix-ui/react-dialog',
  'DropdownMenuPrimitive': '@radix-ui/react-dropdown-menu',
  'HoverCardPrimitive': '@radix-ui/react-hover-card',
  'LabelPrimitive': '@radix-ui/react-label',
  'MenubarPrimitive': '@radix-ui/react-menubar',
  'NavigationMenuPrimitive': '@radix-ui/react-navigation-menu',
  'PopoverPrimitive': '@radix-ui/react-popover',
  'ProgressPrimitive': '@radix-ui/react-progress',
  'RadioGroupPrimitive': '@radix-ui/react-radio-group',
  'ScrollAreaPrimitive': '@radix-ui/react-scroll-area',
  'SelectPrimitive': '@radix-ui/react-select',
  'SeparatorPrimitive': '@radix-ui/react-separator',
  'SheetPrimitive': '@radix-ui/react-dialog',
  'SliderPrimitive': '@radix-ui/react-slider',
  'SwitchPrimitive': '@radix-ui/react-switch',
  'TabsPrimitive': '@radix-ui/react-tabs',
  'ToastPrimitive': '@radix-ui/react-toast',
  'TogglePrimitive': '@radix-ui/react-toggle',
  'ToggleGroupPrimitive': '@radix-ui/react-toggle-group',
  'TooltipPrimitive': '@radix-ui/react-tooltip',
  'Slot': '@radix-ui/react-slot',
  'cva': 'class-variance-authority'
};

function fixAllEmptyImports(dirPath) {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixAllEmptyImports(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8');
      let modified = false;

      // Fix empty imports by finding the correct package
      content = content.replace(/import\s+(.+?)\s+from\s+'';/g, (match, importPart) => {
        // Extract the component name from the import
        const componentMatch = importPart.match(/(\w+)Primitive|(\w+)\s*,\s*\{|(\w+)$/);
        if (componentMatch) {
          const componentName = componentMatch[1] || componentMatch[2] || componentMatch[3];
          if (importMappings[componentName]) {
            modified = true;
            console.log(`Fixed ${componentName} in ${file}: ${importMappings[componentName]}`);
            return `import ${importPart} from '${importMappings[componentName]}';`;
          }
        }

        // Handle special cases like cva
        if (importPart.includes('cva')) {
          modified = true;
          console.log(`Fixed cva in ${file}: class-variance-authority`);
          return `import ${importPart} from 'class-variance-authority';`;
        }

        return match;
      });

      if (modified) {
        fs.writeFileSync(filePath, content);
      }
    }
  }
}

fixAllEmptyImports('./apps/admin/src/components/ui');
console.log('All empty import fixes completed!');
