const fs = require('fs');
let code = fs.readFileSync('src/pages/MyPage.tsx', 'utf-8');

code = code.replace(
  "import React from 'react';",
  "import React, { useState, useEffect } from 'react';"
);

code = code.replace(
  "export const MyPage = () => {",
  "export const MyPage = () => {\n  const [myBidsCount, setMyBidsCount] = useState(0);\n\n  useEffect(() => {\n    try {\n      const saved = localStorage.getItem('collectra_my_bids');\n      if (saved) {\n        const myBids = JSON.parse(saved);\n        setMyBidsCount(myBids.length);\n      }\n    } catch (e) {\n      console.error(e);\n    }\n  }, []);\n"
);

code = code.replace(
  "{ icon: ListOrdered, label: '내 입찰 내역', count: 3 },",
  "{ icon: ListOrdered, label: '내 입찰 내역', count: myBidsCount },"
);

fs.writeFileSync('src/pages/MyPage.tsx', code);
