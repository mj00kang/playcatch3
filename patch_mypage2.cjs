const fs = require('fs');
let code = fs.readFileSync('src/pages/MyPage.tsx', 'utf-8');

code = code.replace(
  `              onClick={() => {
                if (idx === 1) {
                  navigate('/sales-detail');
                }
              }}`,
  `              onClick={() => {
                if (idx === 0) {
                  navigate('/bid-history');
                } else if (idx === 1) {
                  navigate('/sales-detail');
                }
              }}`
);

fs.writeFileSync('src/pages/MyPage.tsx', code);
