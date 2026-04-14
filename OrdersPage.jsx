import { useEffect, useState } from 'react';
import { apiFetch, currency } from '../../utils';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/orders/me')
      .then((data) => setOrders(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading your orders...</p>;

  return (
    <section>
      <h2>My Orders</h2>
      {error && <p className="error-text">{error}</p>}
      {orders.length === 0 && <p>No orders found.</p>}

      <div className="order-grid">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <h3>Order #{order.id}</h3>
            <p>Status: {order.status}</p>
            <p>Total: {currency(order.total_amount)}</p>
            <p>{new Date(order.created_at).toLocaleString()}</p>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name_snapshot} x {item.quantity}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
