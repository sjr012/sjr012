const fs = require('fs');
const content = fs.readFileSync('src/pages/Dashboard.js', 'utf8');

let parens = 0, brackets = 0, braces = 0;
let inString = false, inTemplate = false, inSingle = false, inDouble = false;

for (let i = 0; i < content.length; i++) {
  const c = content[i];
  const prev = content[i-1];
  
  if (c === '\\' && i+1 < content.length) { i++; continue; }
  
  if (c === '\u0060') {
    if (!inSingle && !inDouble) inTemplate = !inTemplate;
  } else if (c === '"' && !inSingle && !inTemplate) {
    inDouble = !inDouble;
  } else if (c === "'" && !inDouble && !inTemplate) {
    inSingle = !inSingle;
  }
  
  if (!inSingle && !inDouble && !inTemplate) {
    if (c === '(') parens++;
    else if (c === ')') parens--;
    else if (c === '[') brackets++;
    else if (c === ']') brackets--;
    else if (c === '{') braces++;
    else if (c === '}') braces--;
  }
  
  if (parens < 0) { console.log('Negative parens at', i); break; }
  if (brackets < 0) { console.log('Negative brackets at', i); break; }
  if (braces < 0) { console.log('Negative braces at', i); break; }
}

console.log('Parens:', parens, 'Brackets:', brackets, 'Braces:', braces);