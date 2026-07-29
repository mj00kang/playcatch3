const fs = require('fs');
const glob = require('glob'); // Need to find all tsx files
const { execSync } = require('child_process');

const files = [
  'src/pages/Search.tsx',
  'src/pages/Admin.tsx',
  'src/pages/Notifications.tsx',
  'src/pages/Category.tsx',
  'src/pages/ProductDetail.tsx',
  'src/pages/SalesDetail.tsx',
  'src/pages/Favorites.tsx',
  'src/pages/ShippingRequest.tsx',
  'src/pages/AuctionList.tsx',
  'src/pages/BidHistory.tsx'
];

files.forEach(file => {
  let code = fs.readFileSync(file, 'utf-8');
  
  // Replace the complex back logic
  code = code.replace(
    /onClick=\{\(\) \=\> window\.history\.state\?\.idx \> 0 \? navigate\(\-1\) \: navigate\('\/', \{ replace\: true \}\)\}/g,
    "onClick={() => navigate('/')}"
  );
  
  // Replace simple navigate(-1) inside headers
  if (file === 'src/pages/SalesDetail.tsx' || file === 'src/pages/ShippingRequest.tsx') {
    code = code.replace(
      /onClick=\{\(\) \=\> navigate\(\-1\)\}/g,
      "onClick={() => navigate('/')}"
    );
  }
  
  fs.writeFileSync(file, code);
});
