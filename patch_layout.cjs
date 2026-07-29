const fs = require('fs');
let code = fs.readFileSync('src/components/Layout.tsx', 'utf-8');

code = code.replace(
  "import { BottomNav } from './BottomNav';",
  "import { BottomNav } from './BottomNav';\nimport { Header } from './Header';"
);

code = code.replace(
  "<Outlet />",
  "<Header />\n        <Outlet />"
);

fs.writeFileSync('src/components/Layout.tsx', code);

let homeCode = fs.readFileSync('src/pages/Home.tsx', 'utf-8');
homeCode = homeCode.replace(
  "      <Header onLogoClick={() => { setActiveTab('메인'); globalActiveTab = '메인'; navigate('/'); window.scrollTo(0,0); }} />",
  ""
);
fs.writeFileSync('src/pages/Home.tsx', homeCode);
