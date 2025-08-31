import React from 'react';
import { motion } from 'framer-motion';
import { useLazyImage } from '../hooks/useLazyImage';

const LazyImage = ({ 
  src, 
  alt, 
  className = "", 
  placeholder = null,
  onLoad = null,
  onError = null,
  ...props 
}) => {
  const [imageSrc, setImageRef] = useLazyImage(src, placeholder);

  const handleLoad = (e) => {
    if (onLoad) onLoad(e);
  };

  const handleError = (e) => {
    if (onError) onError(e);
  };

  return (
    <motion.img
      ref={setImageRef}
      src={imageSrc}
      alt={alt}
      className={className}
      onLoad={handleLoad}
      onError={handleError}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      loading="lazy"
      {...props}
    />
  );
};

export default LazyImage; 