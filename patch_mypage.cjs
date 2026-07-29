const fs = require('fs');
let code = fs.readFileSync('src/pages/MyPage.tsx', 'utf-8');

const target1 = `  const menuItems = [
    { icon: ListOrdered, label: '내 입찰 내역', count: myBidsCount },
    { icon: ShieldCheck, label: '낙찰 완료 상품', count: 1 },
    { icon: Box, label: '판매 중 상품', count: 2 },
    { icon: Heart, label: '관심 상품', count: 12 },
    { icon: MessageSquare, label: '거래 후기', count: 0 },
  ];`;

const replacement1 = `  const menuItems = [
    { icon: ListOrdered, label: '내 입찰 내역', count: myBidsCount, path: '/bid-history' },
    { icon: ShieldCheck, label: '낙찰 완료 상품', count: 1, path: '/sales-detail' },
    { icon: Box, label: '판매 중 상품', count: 2, path: '/seller-center' },
    { icon: Heart, label: '관심 상품', count: 12, path: '/favorites' },
    { icon: MessageSquare, label: '거래 후기', count: 0, path: '/reviews' },
  ];`;

code = code.replace(target1, replacement1);

const target2 = `              onClick={() => {
                if (idx === 0) {
                  navigate('/bid-history');
                } else if (idx === 1) {
                  navigate('/sales-detail');
                }
              }}`;

const replacement2 = `              onClick={() => {
                if (item.path) {
                  navigate(item.path);
                }
              }}`;

code = code.replace(target2, replacement2);

fs.writeFileSync('src/pages/MyPage.tsx', code);
