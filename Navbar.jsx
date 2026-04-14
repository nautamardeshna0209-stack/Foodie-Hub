import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="top-nav">
      <Link className="brand" to="/">
        <span>FoodieHub</span>
      </Link>
      <nav>
        <NavLink to="/">Menu</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        {user && <NavLink to="/orders">My Orders</NavLink>}
        <NavLink to="/cart">Cart ({items.reduce((sum, item) => sum + item.quantity, 0)})</NavLink>
        {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="nav-actions">
        {!user && (
          <>
            <Link className="btn soft" to="/login">
              Login
            </Link>
            <Link className="btn" to="/register">
              Register
            </Link>
          </>
        )}
        {user && (
          <button className="btn" onClick={handleLogout} type="button">
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
