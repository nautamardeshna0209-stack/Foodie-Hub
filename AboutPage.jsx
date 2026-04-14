export default function AboutPage() {
  return (
    <section className="info-page">
      <div className="panel">
        <h2>About FoodieHub</h2>
        <p>
          FoodieHub is a quick online food ordering website for daily cravings. You can browse menu
          items, add them to cart, place orders, and track your order history from one place.
        </p>
        <p>
          This project includes customer and admin workflows with secure login, role-based access,
          and order management.
        </p>
      </div>

      <div className="panel">
        <h3>Why choose us?</h3>
        <ul>
          <li>Fresh food options with clear categories and pricing</li>
          <li>Simple and fast checkout experience</li>
          <li>Admin dashboard for menu and order status management</li>
        </ul>
      </div>
    </section>
  );
}
