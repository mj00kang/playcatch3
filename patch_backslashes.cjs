const fs = require('fs');
let code = fs.readFileSync('src/pages/BidHistory.tsx', 'utf-8');
code = code.replace("navigate(\\`/product/\\${bid.id}\\`)", "navigate(`/product/${bid.id}`)");
fs.writeFileSync('src/pages/BidHistory.tsx', code);
