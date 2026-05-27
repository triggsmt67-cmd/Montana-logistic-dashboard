const fs = require('fs');
const { execSync } = require('child_process');
const files = execSync('find src -name "*.tsx"').toString().trim().split('\\n');
for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  let newContent = content.replace(/\\\\\`/g, '\`').replace(/\\\\\$/g, '$');
  if (content !== newContent) {
    fs.writeFileSync(f, newContent);
    console.log("Fixed " + f);
  }
}
