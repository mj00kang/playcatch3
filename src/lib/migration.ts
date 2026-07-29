import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, doc, setDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db, storage } from './firebase';
import { compressImage } from './imageCompressor';
import { dummyProducts } from '../data';

export interface MigrationState {
  total: number;
  completed: number;
  success: number;
  failed: number;
  skipped: number;
  currentProduct: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  compressionStatus: string;
  uploadProgress: number;
  errors: { id: string; title: string; reason: string }[];
}

const getImageBlob = async (url: string): Promise<Blob | null> => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.blob();
  } catch (err) {
    console.error('Failed to fetch image:', url, err);
    return null;
  }
};

const MAX_RETRIES = 3;
const uploadWithRetry = async (
  storageRef: any,
  blob: Blob,
  metadata: any,
  onProgress: (progress: number) => void
): Promise<string> => {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await new Promise((resolve, reject) => {
        const uploadTask = uploadBytesResumable(storageRef, blob, metadata);
        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            onProgress(progress);
          },
          (error) => reject(error),
          async () => {
            try {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              resolve(downloadURL);
            } catch (err) {
              reject(err);
            }
          }
        );
      });
    } catch (err) {
      if (attempt === MAX_RETRIES) throw err;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
  throw new Error('Upload failed after retries');
};

export const startMigration = async (
  onStateChange: (state: MigrationState) => void
) => {
  const products = [...dummyProducts]; // Use dummy products
  
  const state: MigrationState = {
    total: products.length,
    completed: 0,
    success: 0,
    failed: 0,
    skipped: 0,
    currentProduct: '',
    status: 'running',
    compressionStatus: '',
    uploadProgress: 0,
    errors: [],
  };
  
  onStateChange({ ...state });

  // Concurrency control
  const CONCURRENCY = 3;
  let index = 0;
  
  const processNext = async (): Promise<void> => {
    if (index >= products.length) return;
    const i = index++;
    const product = products[i];
    
    state.currentProduct = product.title;
    onStateChange({ ...state });

    // Check if already migrated (assuming dummyProducts might have it, but they don't natively)
    // We will save to Firestore. So we should check Firestore first if it's already migrated.
    // For simplicity, we assume we just write over or skip if it's already in dummy?
    // The requirement says: check if URL is already firebasestorage.googleapis.com
    
    try {
      const urlsToProcess = [];
      if (product.image) urlsToProcess.push({ url: product.image, type: 'image' });
      if (product.imageUrl) urlsToProcess.push({ url: product.imageUrl, type: 'imageUrl' });
      if (product.imageUrls) {
         product.imageUrls.forEach((u: string, idx: number) => urlsToProcess.push({ url: u, type: `imageUrls_${idx}` }));
      }
      
      const newUrls: Record<string, string> = {};
      let hasError = false;
      let alreadyMigratedCount = 0;

      for (const item of urlsToProcess) {
        if (item.url.includes('firebasestorage.googleapis.com')) {
          newUrls[item.type] = item.url;
          alreadyMigratedCount++;
          continue;
        }

        const blob = await getImageBlob(item.url);
        if (!blob) {
           throw new Error(`일부 기존 이미지는 현재 브라우저에서 접근할 수 없습니다. 사진이 등록된 기존 PC에서 다시 실행하거나 원본 사진을 다시 선택해 주세요. (URL: ${item.url})`);
        }

        state.compressionStatus = `압축 진행 중...`;
        onStateChange({ ...state });

        const compressed = await compressImage(blob);
        state.compressionStatus = `압축 완료: ${(compressed.blob.size / 1024).toFixed(0)}KB`;
        onStateChange({ ...state });

        const fileName = `${crypto.randomUUID()}.webp`;
        const sellerId = product.sellerId || 'admin_migration';
        const fileRef = ref(storage, `products/${sellerId}/${product.id}/${fileName}`);
        
        const metadata = {
          contentType: "image/webp",
          customMetadata: {
            originalUrl: item.url,
            migratedAt: new Date().toISOString(),
            source: "playcatch-existing-image"
          }
        };

        const downloadURL = await uploadWithRetry(fileRef, compressed.blob, metadata, (progress) => {
          state.uploadProgress = Math.round(progress);
          onStateChange({ ...state });
        });

        newUrls[item.type] = downloadURL;
      }
      
      if (alreadyMigratedCount === urlsToProcess.length && urlsToProcess.length > 0) {
         state.skipped++;
         state.completed++;
         onStateChange({ ...state });
         return processNext();
      }

      // Update Firestore
      const docRef = doc(collection(db, 'products'), product.id);
      
      const updatedProduct: any = {
        ...product,
        imageMigrationStatus: hasError ? 'partial-failure' : 'completed',
        imageMigratedAt: serverTimestamp()
      };
      
      if (newUrls['image']) updatedProduct.image = newUrls['image'];
      if (newUrls['imageUrl']) updatedProduct.imageUrl = newUrls['imageUrl'];
      
      const arrUrls = [];
      let maxIdx = -1;
      for (const key of Object.keys(newUrls)) {
        if (key.startsWith('imageUrls_')) {
          const idx = parseInt(key.split('_')[1], 10);
          arrUrls[idx] = newUrls[key];
          maxIdx = Math.max(maxIdx, idx);
        }
      }
      if (maxIdx >= 0) {
        updatedProduct.imageUrls = arrUrls.filter(u => !!u);
      }

      await setDoc(docRef, updatedProduct, { merge: true });

      state.success++;
    } catch (error: any) {
      console.error(error);
      state.failed++;
      state.errors.push({
        id: product.id,
        title: product.title,
        reason: error.message || 'Unknown error'
      });
      // Partial failure update
      try {
        const docRef = doc(collection(db, 'products'), product.id);
        await setDoc(docRef, { ...product, imageMigrationStatus: 'partial-failure' }, { merge: true });
      } catch(e) {}
    } finally {
      state.completed++;
      onStateChange({ ...state });
      await processNext();
    }
  };

  const workers = Array.from({ length: CONCURRENCY }).map(() => processNext());
  await Promise.all(workers);

  state.status = 'completed';
  onStateChange({ ...state });
};
