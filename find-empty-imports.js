const fs = require('fs');
const path = require('path');

function findEmptyImports(dirPath) {
  const files = fs.readdirSync(dirPath);
  const emptyImports = [];

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      emptyImports.push(...findEmptyImports(filePath));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      const content = fs.readFileSync(filePath, 'utf8');
      const lines = content.split('\n');

      lines.forEach((line, index) => {
        if (line.includes("from '';")) {
          emptyImports.push({
            file: filePath,
            line: index + 1,
            import: line.trim()
          });
        }
      });
    }
  }

  return emptyImports;
}

const emptyImports = findEmptyImports('./apps/admin/src/components/ui');
console.log('Found empty imports:');
emptyImports.forEach(imp => {
  console.log(`${imp.file}:${imp.line} - ${imp.import}`);
});
console.log(`Total: ${emptyImports.length} empty imports found`);
