import { useEffect, useState } from 'react';
import FoodCard from '../../components/FoodCard';
import { useCart } from '../../context/CartContext';
import { apiFetch } from '../../utils';

export default function HomePage() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const { addToCart } = useCart();

  useEffect(() => {
    apiFetch('/foods')
      .then((data) => setFoods(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(foods.map((item) => item.category))];
  const normalizedQuery = query.trim().toLowerCase();
  const filteredFoods = foods.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">Fresh & Fast</p>
        <h1>Order your favorite food in minutes</h1>
        <p>
          Mini online food order app with smooth browsing, quick cart actions, and easy order placement.
        </p>
      </div>

      {loading && <p>Loading menu...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="menu-toolbar panel">
          <input
            type="search"
            placeholder="Search by food name or description"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="food-grid">
        {filteredFoods.map((item) => (
          <FoodCard key={item.id} item={item} onAdd={addToCart} />
        ))}
      </div>
      {!loading && !error && filteredFoods.length === 0 && (
        <p className="muted-text">No menu items match your current filter.</p>
      )}
    </section>
  );
}
