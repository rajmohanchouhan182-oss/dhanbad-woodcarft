import { useEffect, useState } from 'react';
import { ASSETS } from '../data/brand';
import { Product } from '../data/products';

interface ProductVisualProps {
  product: Pick<
    Product,
    'name' | 'category' | 'imageUrl' | 'fallbackImageUrl' | 'woodType' | 'defaultPolish'
  >;
  className?: string;
  imgClassName?: string;
}

export function ProductVisual({
  product,
  className = '',
  imgClassName = 'object-cover w-full h-60 transition-transform duration-300 ease-out group-hover:scale-[1.03]',
}: ProductVisualProps) {
  const [src, setSrc] = useState(product.imageUrl);
  const [usedCategoryFallback, setUsedCategoryFallback] = useState(false);

  useEffect(() => {
    setSrc(product.imageUrl);
    setUsedCategoryFallback(false);
  }, [product.imageUrl]);

  const handleError = () => {
    if (!usedCategoryFallback && product.fallbackImageUrl && src !== product.fallbackImageUrl) {
      setUsedCategoryFallback(true);
      setSrc(product.fallbackImageUrl);
    } else if (src !== ASSETS.heroLiving) {
      setSrc(ASSETS.heroLiving);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-cream-surface ${className}`}>
      <img
        src={src}
        alt={`${product.name} — handcrafted ${product.category.toLowerCase()} in ${product.woodType} (${product.defaultPolish} finish)`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={handleError}
        className={imgClassName}
      />
    </div>
  );
}
