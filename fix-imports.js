const fs = require('fs');
const path = require('path');

function fixImports(dirPath) {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixImports(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8');

      // Fix all imports with version numbers in them
      content = content.replace(/from ["']([^"']*)@[^"']*["']/g, function(match, packageName) {
        // Extract just the package name without the version
        const cleanPackageName = packageName.split('@')[0];
        return `from '${cleanPackageName}'`;
      });

      fs.writeFileSync(filePath, content);
      console.log(`Fixed: ${filePath}`);
    }
  }
}

fixImports('./apps/admin/src/components/ui');
console.log('Import fixes completed!');
