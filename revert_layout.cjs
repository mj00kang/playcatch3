const fs = require('fs');

let layoutCode = fs.readFileSync('src/components/Layout.tsx', 'utf-8');
layoutCode = layoutCode.replace("import { BottomNav } from './BottomNav';\nimport { Header } from './Header';", "import { BottomNav } from './BottomNav';");
layoutCode = layoutCode.replace("<Header />\n        <Outlet />", "<Outlet />");
fs.writeFileSync('src/components/Layout.tsx', layoutCode);

let homeCode = fs.readFileSync('src/pages/Home.tsx', 'utf-8');
homeCode = homeCode.replace(
  '<div className="pb-10">',
  `<div className="pb-10">\n      <Header onLogoClick={() => { setActiveTab('메인'); globalActiveTab = '메인'; navigate('/'); window.scrollTo(0,0); }} />`
);
fs.writeFileSync('src/pages/Home.tsx', homeCode);
