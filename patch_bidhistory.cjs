const fs = require('fs');
let code = fs.readFileSync('src/pages/BidHistory.tsx', 'utf-8');
code = code.replace(
  "import { ChevronLeft, Home, Clock, CheckCircle2, XCircle } from 'lucide-react';",
  "import { ChevronLeft, Home, Clock, CheckCircle2, XCircle, ListOrdered } from 'lucide-react';"
);
fs.writeFileSync('src/pages/BidHistory.tsx', code);
