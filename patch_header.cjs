const fs = require('fs');
let code = fs.readFileSync('src/components/Header.tsx', 'utf-8');

code = code.replace(
  'export const Header = () => {',
  'export const Header = ({ onLogoClick }: { onLogoClick?: () => void }) => {'
);

code = code.replace(
  '<div className="relative group cursor-pointer" onClick={() => navigate(\'/\')}>',
  '<div className="relative group cursor-pointer" onClick={() => onLogoClick ? onLogoClick() : navigate(\'/\')}>'
);

code = code.replace(
  '<h1 className="text-[26px] font-black tracking-tighter">',
  '<button className="text-[26px] font-black tracking-tighter outline-none focus:outline-none">'
);

code = code.replace(
  '</h1>',
  '</button>'
);

fs.writeFileSync('src/components/Header.tsx', code);
