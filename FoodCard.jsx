import { useState } from 'react';
import { currency } from '../utils';

const CATEGORY_FALLBACKS = {
  Snacks:
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80'
};

const GENERIC_FALLBACK =
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80';

export default function FoodCard({ item, onAdd }) {
  const [imgSrc, setImgSrc] = useState(item.image_url || CATEGORY_FALLBACKS[item.category] || GENERIC_FALLBACK);

  const handleImageError = () => {
    if (imgSrc !== CATEGORY_FALLBACKS[item.category] && CATEGORY_FALLBACKS[item.category]) {
      setImgSrc(CATEGORY_FALLBACKS[item.category]);
      return;
    }
    if (imgSrc !== GENERIC_FALLBACK) {
      setImgSrc(GENERIC_FALLBACK);
    }
  };

  return (
    <article className="food-card">
      <img src={imgSrc} alt={item.name} loading="lazy" onError={handleImageError} />
      <div className="food-content">
        <p className="tag">{item.category}</p>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="card-row">
          <strong>{currency(item.price)}</strong>
          <button className="btn" onClick={() => onAdd(item)} type="button">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
