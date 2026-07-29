const fs = require('fs');
let code = fs.readFileSync('src/pages/BidHistory.tsx', 'utf-8');

code = code.replace(
  "import React, { useState } from 'react';",
  "import React, { useState, useEffect } from 'react';"
);

const newLogic = `
  const [inProgressBids, setInProgressBids] = useState<any[]>([]);
  const [endedBids, setEndedBids] = useState<any[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('collectra_my_bids');
      if (saved) {
        const myBids = JSON.parse(saved);
        const inProgress: any[] = [];
        const ended: any[] = [];
        
        const now = new Date().getTime();
        
        myBids.forEach((bid: any) => {
          const product = dummyProducts.find(p => p.id === bid.productId);
          if (product) {
            const isEnded = new Date(product.endTime).getTime() <= now;
            const enhancedBid = {
              ...product,
              myBid: bid.myBid,
              status: isEnded 
                ? (bid.myBid >= product.currentBid ? 'won' : 'lost') 
                : bid.status
            };
            if (isEnded) {
              ended.push({ ...enhancedBid, finalBid: Math.max(product.currentBid, bid.myBid) });
            } else {
              inProgress.push(enhancedBid);
            }
          }
        });
        
        // Sort by most recent
        inProgress.sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime());
        ended.sort((a, b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime());
        
        setInProgressBids(inProgress);
        setEndedBids(ended);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);
`;

const replaceTarget = `  // Mock Data mapped from dummyProducts
  const inProgressBids = [
    {
      ...dummyProducts[1], // 조던
      myBid: 1400000,
      status: 'winning' // 최고 입찰
    },
    {
      ...dummyProducts[2], // 플스
      myBid: 420000,
      status: 'outbid' // 상위 입찰 있음
    }
  ];

  const endedBids = [
    {
      ...dummyProducts[0], // 롤렉스
      myBid: 14500000,
      finalBid: 15200000,
      status: 'lost' // 패찰
    },
    {
      ...dummyProducts[3], // 샤넬
      myBid: 3450000,
      finalBid: 3450000,
      status: 'won' // 낙찰
    }
  ];`;

code = code.replace(replaceTarget, newLogic);
fs.writeFileSync('src/pages/BidHistory.tsx', code);
