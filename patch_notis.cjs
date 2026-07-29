const fs = require('fs');
let code = fs.readFileSync('src/pages/Notifications.tsx', 'utf-8');

code = code.replace(
  "    { id: 1, icon: Gavel, title: '최고 입찰가 갱신', desc: '입찰 중인 [Rolex Daytona]의 최고 입찰가가 갱신되었습니다. 방어 입찰을 진행하시겠어요?', time: '10분 전', isNew: true },",
  "    { id: 1, icon: Gavel, title: '최고 입찰가 갱신', desc: '입찰 중인 [Rolex Daytona]의 최고 입찰가가 갱신되었습니다. 방어 입찰을 진행하시겠어요?', time: '10분 전', isNew: true, path: '/bid-history' },"
);
code = code.replace(
  "    { id: 2, icon: Bell, title: '마감 임박', desc: '관심 등록하신 [포켓몬 카드 PSA 10] 경매가 1시간 후 마감됩니다.', time: '1시간 전', isNew: true },",
  "    { id: 2, icon: Bell, title: '마감 임박', desc: '관심 등록하신 [포켓몬 카드 PSA 10] 경매가 1시간 후 마감됩니다.', time: '1시간 전', isNew: true, path: '/product/1' },"
);
code = code.replace(
  "    { id: 3, icon: CreditCard, title: '결제 대기', desc: '축하합니다! [Air Jordan 1] 경매에 낙찰되었습니다. 24시간 내에 결제를 완료해주세요.', time: '2시간 전', isNew: false },",
  "    { id: 3, icon: CreditCard, title: '결제 대기', desc: '축하합니다! [Air Jordan 1] 경매에 낙찰되었습니다. 24시간 내에 결제를 완료해주세요.', time: '2시간 전', isNew: false, path: '/sales-detail' },"
);
code = code.replace(
  "    { id: 4, icon: ShieldCheck, title: '검수 완료', desc: '판매 중인 [BE@RBRICK 1000%] 상품의 정품 검수가 완료되었습니다.', time: '1일 전', isNew: false },",
  "    { id: 4, icon: ShieldCheck, title: '검수 완료', desc: '판매 중인 [BE@RBRICK 1000%] 상품의 정품 검수가 완료되었습니다.', time: '1일 전', isNew: false, path: '/seller-center' },"
);

code = code.replace(
  "return (\\n            <div key={noti.id}",
  "return (\\n            <motion.div key={noti.id} onClick={() => navigate(noti.path)} whileTap={{ backgroundColor: 'rgba(0,0,0,0.02)' }} className={`cursor-pointer p-5 border-b border-gray-50 flex gap-4 ${noti.isNew ? 'bg-[#5E42C5]/5' : ''}`}"
);

code = code.replace(
  "          return (\n            <div key={noti.id} className={`p-5 border-b border-gray-50 flex gap-4 ${noti.isNew ? 'bg-[#5E42C5]/5' : ''}`}>",
  "          return (\n            <motion.div key={noti.id} onClick={() => navigate(noti.path)} whileTap={{ backgroundColor: 'rgba(0,0,0,0.02)' }} className={`cursor-pointer p-5 border-b border-gray-50 flex gap-4 ${noti.isNew ? 'bg-[#5E42C5]/5' : ''}`}>"
);

code = code.replace(
  "            </div>\n          );",
  "            </motion.div>\n          );"
);

fs.writeFileSync('src/pages/Notifications.tsx', code);
