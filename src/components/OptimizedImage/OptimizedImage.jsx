import { useState } from 'react';

/**
 * OptimizedImage component that uses WebP format with fallback to original format
 * @param {string} src - Original image path (jpg/png)
 * @param {string} alt - Alt text for the image
 * @param {string} className - CSS class name
 * @param {string} loading - Loading strategy ('lazy' or 'eager')
 * @param {string} fetchPriority - Fetch priority ('high', 'low', or 'auto')
 * @param {string} decoding - Decoding strategy ('async', 'sync', or 'auto')
 * @param {number} width - Image width (optional)
 * @param {number} height - Image height (optional)
 */
const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
  width,
  height,
  ...props 
}) => {
  const [useFallback, setUseFallback] = useState(false);
  
  // Convert original path to WebP
  const getWebpPath = (originalPath) => {
    if (!originalPath) return '';
    const ext = originalPath.match(/\.(jpg|jpeg|png)$/i);
    if (ext) {
      return originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    return originalPath;
  };

  const webpSrc = getWebpPath(src);
  const imageSrc = useFallback ? src : webpSrc;

  const handleError = () => {
    // If WebP fails to load, fallback to original format
    if (!useFallback && webpSrc !== src) {
      setUseFallback(true);
    }
  };

  return (
    <picture>
      {!useFallback && webpSrc !== src && (
        <source srcSet={webpSrc} type="image/webp" />
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        width={width}
        height={height}
        onError={handleError}
        {...props}
      />
    </picture>
  );
};

export default OptimizedImage;

