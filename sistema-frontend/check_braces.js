const fs = require('fs');
const content = fs.readFileSync('src/pages/Dashboard.js', 'utf8');

const funcStart = content.indexOf('function Dashboard()');
if (funcStart === -1) {
  console.log('Function not found');
  process.exit(1);
}

let braceCount = 0;
let inString = false;
let inTemplate = false;
let inSingle = false;
let inDouble = false;

for (let i = 0; i < content.length; i++) {
  const c = content[i];
  
  if (c === '\\' && i+1 < content.length) {
    i++; // skip escaped char
    continue;
  }
  
  if (c === '\u0060') {
    if (!inSingle && !inDouble) inTemplate = !inTemplate;
  } else if (c === '"' && !inSingle && !inTemplate) {
    inDouble = !inDouble;
  } else if (c === "'" && !inDouble && !inTemplate) {
    inSingle = !inSingle;
  }
  
  if (!inSingle && !inDouble && !inTemplate) {
    if (c === '{') {
      braceCount++;
      if (braceCount === 1 && i > 1000) {
        // Show context
        const start = Math.max(0, i - 50);
        const end = Math.min(content.length, i + 50);
        console.log('Unclosed brace at position', i);
        console.log('Context:', content.slice(start, end).replace(/\n/g, '\\n'));
      }
    }
    if (c === '}') {
      console.log('Closing brace at', i, 'count before:', braceCount);
      braceCount--;
    }
  }
  
  if (i > 100000 && braceCount > 0) {
    console.log('Unclosed brace found at position', i);
    break;
  }
}

console.log('Final brace count:', braceCount);