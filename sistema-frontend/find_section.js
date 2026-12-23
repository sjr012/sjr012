const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src', 'pages', 'Ordens.js');
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

// Find the action buttons section
let start = -1;
for (let i = 1027; i < lines.length; i++) {
  if (lines[i].includes('<td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>')) {
    console.log('Found start at line', i+1);
    start = i;
    break;
  }
}

if (start >= 0) {
  let divCount = 0;
  let foundActionButtons = false;
  for (let i = start; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('styles.actionButtons')) {
      console.log('Found actionButtons at line', i+1);
    }
    if (line.includes('<div') && !line.includes('</div>')) {
      divCount++;
    }
    if (line.includes('</div>')) {
      divCount--;
      if (divCount === 0 && i > 1028) {
        console.log('Found end at line', i+1);
        break;
      }
    }
    if (i > start + 80) {
      // Safety break
      console.log('Breaking at line', i+1);
      break;
    }
  }
  
  // Print the lines around the action buttons
  console.log('\n--- Lines around action buttons ---');
  for (let i = Math.max(0, start - 2); i < Math.min(lines.length, start + 60); i++) {
    console.log(i+1 + ': ' + lines[i]);
  }
}