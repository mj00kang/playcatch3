const fs = require('fs');
let code = fs.readFileSync('src/pages/BidHistory.tsx', 'utf-8');
code = code.replace(
  "bid.finalBid!",
  "((bid as any).finalBid || bid.currentBid)"
);
fs.writeFileSync('src/pages/BidHistory.tsx', code);
