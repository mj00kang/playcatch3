const fs = require('fs');
let code = fs.readFileSync('src/pages/Sell.tsx', 'utf-8');

const targetFunc = `  const onNextAuctionCondition = () => {
    if (!formData.startPrice) return alert("시작가를 입력해주세요.");
    const startP = parseInt(formData.startPrice.replace(/,/g, ''), 10);
    if (isNaN(startP) || startP <= 0) return alert("올바른 시작가를 입력해주세요.");
    
    if (formData.buyNowPrice) {
      const buyNowP = parseInt(formData.buyNowPrice.replace(/,/g, ''), 10);
      if (buyNowP <= startP) return alert("즉시 구매가는 시작가보다 높아야 합니다.");
    }
    setStep('listingComplete');
  };`;

const replaceFunc = `  const onNextAuctionCondition = async () => {
    if (!formData.startPrice) return alert("시작가를 입력해주세요.");
    const startP = parseInt(formData.startPrice.replace(/,/g, ''), 10);
    if (isNaN(startP) || startP <= 0) return alert("올바른 시작가를 입력해주세요.");
    
    if (formData.buyNowPrice) {
      const buyNowP = parseInt(formData.buyNowPrice.replace(/,/g, ''), 10);
      if (buyNowP <= startP) return alert("즉시 구매가는 시작가보다 높아야 합니다.");
    }
    
    setIsSubmitting(true);
    try {
      setUploadStatus('이미지 압축 중...');
      const uploadedUrls: string[] = [];
      const sellerId = 'current_user_123'; // Example seller ID
      const productId = crypto.randomUUID();

      for (let i = 0; i < formData.images.length; i++) {
        const file = formData.images[i].file;
        const compressed = await compressImage(file);
        
        setUploadStatus(\`Firebase 업로드 중... (\${i + 1}/\${formData.images.length})\`);
        
        const fileName = \`\${crypto.randomUUID()}.webp\`;
        const fileRef = ref(storage, \`products/\${sellerId}/\${productId}/\${fileName}\`);
        
        const metadata = {
          contentType: "image/webp",
          customMetadata: {
            originalFileName: file.name,
            migratedAt: new Date().toISOString(),
            source: "playcatch-new-upload"
          }
        };

        const uploadTask = uploadBytesResumable(fileRef, compressed.blob, metadata);
        
        const downloadURL = await new Promise<string>((resolve, reject) => {
          uploadTask.on(
            'state_changed',
            (snapshot) => {
              const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
              setUploadStatus(\`Firebase 업로드 중... (\${i + 1}/\${formData.images.length}) \${progress}%\`);
            },
            reject,
            async () => resolve(await getDownloadURL(uploadTask.snapshot.ref))
          );
        });
        
        uploadedUrls.push(downloadURL);
      }

      setUploadStatus('상품 등록 중...');
      const docRef = doc(collection(db, 'products'), productId);
      await setDoc(docRef, {
        id: productId,
        title: formData.productName,
        category: formData.category,
        description: formData.description,
        startPrice: startP,
        buyNowPrice: formData.buyNowPrice ? parseInt(formData.buyNowPrice.replace(/,/g, ''), 10) : null,
        currentPrice: startP,
        sellerId,
        imageUrls: uploadedUrls,
        status: 'active',
        createdAt: serverTimestamp(),
        imageMigrationStatus: 'completed',
        imageMigratedAt: serverTimestamp()
      });
      
      setStep('listingComplete');
    } catch (err: any) {
      console.error(err);
      alert('등록 중 오류가 발생했습니다: ' + err.message);
    } finally {
      setIsSubmitting(false);
      setUploadStatus('');
    }
  };`;

code = code.replace(targetFunc, replaceFunc);

const nextButtonTarget = `            <button
              onClick={onNextAuctionCondition}
              className="w-full py-4 rounded-xl font-bold bg-[#5E42C5] text-white hover:bg-[#4A32A4] transition"
            >
              출품 완료하기
            </button>`;

const nextButtonReplace = `            <button
              onClick={onNextAuctionCondition}
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl font-bold bg-[#5E42C5] text-white hover:bg-[#4A32A4] transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? uploadStatus || '등록 중...' : '출품 완료하기'}
            </button>`;

code = code.replace(nextButtonTarget, nextButtonReplace);

fs.writeFileSync('src/pages/Sell.tsx', code);
