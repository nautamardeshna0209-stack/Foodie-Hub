import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { apiFetch, currency } from '../../utils';

export default function CartPage() {
  const { items, total, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customer_name: '', phone: '', address: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (!form.customer_name && user?.name) {
      setForm((prev) => ({ ...prev, customer_name: user.name }));
    }
  }, [user, form.customer_name]);

  const submitOrder = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!user) {
      navigate('/login');
      return;
    }

    if (!form.customer_name || !form.phone || !form.address) {
      setError('All delivery fields are required');
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      setError('Phone number must be exactly 10 digits');
      return;
    }

    if (items.length === 0) {
      setError('Cart is empty');
      return;
    }

    try {
      setPlacing(true);
      const payload = {
        ...form,
        items: items.map((item) => ({
          food_item_id: item.id,
          quantity: item.quantity
        }))
      };
      const data = await apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      setMessage(`Order #${data.order_id} placed successfully.`);
      clearCart();
      setForm({ customer_name: '', phone: '', address: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <section className="split-layout">
      <div className="panel">
        <h2>Cart Items</h2>
        {items.length === 0 && <p>Your cart is empty.</p>}

        {items.map((item) => (
          <div key={item.id} className="cart-row">
            <div>
              <h4>{item.name}</h4>
              <p>{currency(item.price)}</p>
            </div>
            <div className="quantity-control">
              <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
            </div>
          </div>
        ))}

        <h3>Total: {currency(total)}</h3>
      </div>

      <div className="panel">
        <h2>Delivery Details</h2>
        <form className="stack-form" onSubmit={submitOrder}>
          <input
            placeholder="Full Name"
            value={form.customer_name}
            onChange={(e) => setForm((prev) => ({ ...prev, customer_name: e.target.value }))}
          />
          <input
            placeholder="Phone Number"
            inputMode="numeric"
            pattern="[0-9]{10}"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          />
          <textarea
            placeholder="Delivery Address"
            rows={4}
            value={form.address}
            onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
          />
          <button className="btn" type="submit" disabled={placing}>
            {placing ? 'Placing...' : 'Place Order'}
          </button>
        </form>
        {error && <p className="error-text">{error}</p>}
        {message && <p className="success-text">{message}</p>}
      </div>
    </section>
  );
}
