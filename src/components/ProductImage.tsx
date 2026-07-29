import React, { useState, useEffect } from 'react';
import { get } from 'idb-keyval';

interface ProductImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  productId: string;
  defaultImage: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({ productId, defaultImage, ...props }) => {
  const [imageSrc, setImageSrc] = useState<string>(defaultImage);

  useEffect(() => {
    // Reset to default image when productId changes while we fetch
    setImageSrc(defaultImage);

    get(`product_image_${productId}`)
      .then((customImage) => {
        if (customImage) {
          setImageSrc(customImage as string);
        }
      })
      .catch((err) => {
        console.error("Failed to load product image from DB:", err);
      });
  }, [productId, defaultImage]);

  return (
    <img 
      src={imageSrc} 
      {...props} 
    />
  );
};
