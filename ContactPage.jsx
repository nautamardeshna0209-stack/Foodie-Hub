import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');
    setNote('');

    if (!form.name || !form.email || !form.message) {
      setError('Please fill all fields');
      return;
    }

    setNote('Thanks! Your message has been received.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="info-page">
      <div className="panel">
        <h2>Contact Us</h2>
        <p>Email: support@foodiehub.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: 12 Food Street, Ahmedabad, India</p>
      </div>

      <div className="panel">
        <h3>Send Message</h3>
        <form className="stack-form" onSubmit={submit}>
          <input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />
          <textarea
            rows={4}
            placeholder="Your Message"
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          />
          <button className="btn" type="submit">
            Submit
          </button>
        </form>
        {error && <p className="error-text">{error}</p>}
        {note && <p className="success-text">{note}</p>}
      </div>
    </section>
  );
}
