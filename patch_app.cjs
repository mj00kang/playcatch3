const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  "import { ShippingRequest } from './pages/ShippingRequest';",
  "import { ShippingRequest } from './pages/ShippingRequest';\nimport { BidHistory } from './pages/BidHistory';"
);

code = code.replace(
  '<Route path="sales-detail" element={<SalesDetail />} />',
  '<Route path="sales-detail" element={<SalesDetail />} />\n          <Route path="bid-history" element={<BidHistory />} />'
);

fs.writeFileSync('src/App.tsx', code);
