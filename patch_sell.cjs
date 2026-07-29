const fs = require('fs');
let code = fs.readFileSync('src/pages/Sell.tsx', 'utf-8');

const targetImport = `import { motion, AnimatePresence } from 'motion/react';`;
const replacementImport = `import { motion, AnimatePresence } from 'motion/react';
import { db, storage } from '../lib/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { compressImage } from '../lib/imageCompressor';`;
code = code.replace(targetImport, replacementImport);

const stateTarget = `    images: [] as string[],`;
const stateReplacement = `    images: [] as { url: string, file: File }[],`;
code = code.replace(stateTarget, stateReplacement);

const handleImageUploadTarget = `  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileList = Array.from(files).slice(0, 10 - formData.images.length) as File[];
      const newImages = fileList.map(file => URL.createObjectURL(file));
      setFormData(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
    }
  };`;
const handleImageUploadReplacement = `  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileList = Array.from(files).slice(0, 10 - formData.images.length) as File[];
      const newImages = fileList.map(file => ({ url: URL.createObjectURL(file), file }));
      setFormData(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
    }
  };`;
code = code.replace(handleImageUploadTarget, handleImageUploadReplacement);

const imagesMapTarget = `formData.images.map((img, idx) => (`;
const imagesMapReplacement = `formData.images.map((imgObj, idx) => (`;
code = code.replace(imagesMapTarget, imagesMapReplacement);

const imagesSrcTarget = `src={img}`;
const imagesSrcReplacement = `src={imgObj.url}`;
code = code.replace(imagesSrcTarget, imagesSrcReplacement);

const isSubmittingTarget = `const [step, setStep] = useState<Step>('productInfo');`;
const isSubmittingReplacement = `const [step, setStep] = useState<Step>('productInfo');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');`;
code = code.replace(isSubmittingTarget, isSubmittingReplacement);

// We need to find the submit function.
// Let's first search for where step is set to 'listingComplete'.
// Actually, it might be easier to replace the entire step 2 next button logic.
fs.writeFileSync('src/pages/Sell.tsx', code);
