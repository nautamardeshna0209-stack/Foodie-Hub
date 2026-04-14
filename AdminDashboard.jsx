import { useEffect, useState } from 'react';
import { apiFetch, currency } from '../../utils';

const initialForm = {
  name: '',
  description: '',
  price: '',
  category: '',
  image_url: ''
};

export default function AdminDashboard() {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [editingForm, setEditingForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [foodData, orderData] = await Promise.all([
        apiFetch('/foods/admin/all'),
        apiFetch('/orders/admin/all')
      ]);
      setFoods(foodData);
      setOrders(orderData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createFood = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.description || !form.price || !form.category) {
      setError('Name, description, price and category are required');
      return;
    }

    try {
      await apiFetch('/foods', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      setForm(initialForm);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleFood = async (food) => {
    try {
      setError('');
      await apiFetch(`/foods/${food.id}`, {
        method: 'PUT',
        body: JSON.stringify({ ...food, is_active: !food.is_active })
      });
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEditFood = (food) => {
    setEditingId(food.id);
    setEditingForm({
      name: food.name,
      description: food.description,
      price: food.price,
      category: food.category,
      image_url: food.image_url || ''
    });
  };

  const saveEditFood = async (id) => {
    if (!editingForm.name || !editingForm.description || !editingForm.price || !editingForm.category) {
      setError('Name, description, price and category are required');
      return;
    }

    try {
      setError('');
      const current = foods.find((food) => food.id === id);
      await apiFetch(`/foods/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          ...editingForm,
          is_active: current?.is_active ?? true
        })
      });
      setEditingId(null);
      setEditingForm(initialForm);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteFood = async (id) => {
    const ok = window.confirm('Delete this food item permanently?');
    if (!ok) {
      return;
    }

    try {
      setError('');
      await apiFetch(`/foods/${id}`, { method: 'DELETE' });
      if (editingId === id) {
        setEditingId(null);
        setEditingForm(initialForm);
      }
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      setError('');
      await apiFetch(`/orders/admin/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h2>Admin Dashboard</h2>
      {error && <p className="error-text">{error}</p>}
      {loading && <p>Loading dashboard...</p>}

      <div className="split-layout">
        <div className="panel">
          <h3>Add Food Item</h3>
          <form className="stack-form" onSubmit={createFood}>
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
            <textarea
              placeholder="Description"
              rows={3}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            />
            <input
              type="number"
              min="1"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
            />
            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            />
            <input
              placeholder="Image URL"
              value={form.image_url}
              onChange={(e) => setForm((prev) => ({ ...prev, image_url: e.target.value }))}
            />
            <button className="btn" type="submit">
              Save Item
            </button>
          </form>
        </div>

        <div className="panel">
          <h3>Food Inventory</h3>
          {foods.map((food) => (
            <div key={food.id} className="admin-item">
              {editingId === food.id ? (
                <div className="stack-form">
                  <input
                    value={editingForm.name}
                    onChange={(e) => setEditingForm((prev) => ({ ...prev, name: e.target.value }))}
                  />
                  <textarea
                    rows={2}
                    value={editingForm.description}
                    onChange={(e) =>
                      setEditingForm((prev) => ({ ...prev, description: e.target.value }))
                    }
                  />
                  <input
                    type="number"
                    min="1"
                    value={editingForm.price}
                    onChange={(e) =>
                      setEditingForm((prev) => ({ ...prev, price: Number(e.target.value) }))
                    }
                  />
                  <input
                    value={editingForm.category}
                    onChange={(e) =>
                      setEditingForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                  />
                  <input
                    value={editingForm.image_url}
                    onChange={(e) =>
                      setEditingForm((prev) => ({ ...prev, image_url: e.target.value }))
                    }
                  />
                  <div className="inline-actions">
                    <button className="btn" type="button" onClick={() => saveEditFood(food.id)}>
                      Save
                    </button>
                    <button
                      className="btn soft"
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setEditingForm(initialForm);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <strong>{food.name}</strong>
                    <p>
                      {currency(food.price)} | {food.category} | {food.is_active ? 'Active' : 'Disabled'}
                    </p>
                  </div>
                  <div className="inline-actions">
                    <button className="btn soft" type="button" onClick={() => toggleFood(food)}>
                      {food.is_active ? 'Disable' : 'Enable'}
                    </button>
                    <button className="btn soft" type="button" onClick={() => startEditFood(food)}>
                      Edit
                    </button>
                    <button className="btn danger" type="button" onClick={() => deleteFood(food.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>Recent Orders</h3>
        <div className="order-grid">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <h4>
                Order #{order.id}
              </h4>
              <p>
                <strong>User:</strong> {order.user_name || 'Customer'} ({order.email || 'No email'})
              </p>
              <p>
                {order.customer_name} | {order.phone}
              </p>
              <p>{order.address}</p>
              <p>Total: {currency(order.total_amount)}</p>
              <ul className="order-items-list">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name_snapshot} x {item.quantity} ({currency(item.price_snapshot)})
                  </li>
                ))}
              </ul>
              <select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}>
                <option value="PLACED">PLACED</option>
                <option value="PREPARING">PREPARING</option>
                <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
