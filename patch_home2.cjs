const fs = require('fs');
let code = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

code = code.replace(
  'onClick={() => setActiveTab(tab)}',
  'onClick={() => { setActiveTab(tab); globalActiveTab = tab; }}'
);

fs.writeFileSync('src/pages/Home.tsx', code);
