const fs = require('fs');
let code = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

code = code.replace(
  '<Header onLogoClick={() => { handleTabChange(\'메인\'); navigate(\'/\'); window.scrollTo(0,0); }} />',
  '<Header onLogoClick={() => { setActiveTab(\'메인\'); globalActiveTab = \'메인\'; navigate(\'/\'); window.scrollTo(0,0); }} />'
);

fs.writeFileSync('src/pages/Home.tsx', code);
