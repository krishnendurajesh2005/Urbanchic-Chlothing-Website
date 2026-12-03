import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const all = JSON.parse(localStorage.getItem('uc_messages') || '[]');
    localStorage.setItem('uc_messages', JSON.stringify([{ ...form, date: new Date().toISOString() }, ...all]));
    setForm({ name: '', email: '', message: '' });
    setSent(true);
  };

  return (
    <div className="section contact">
      <div>
        <h1 className="page-title">Talk to us</h1>
        <p>Questions about an order, a size or a return? We reply within one working day.</p>
        <p><strong>Email</strong><br />support@urbanchic.com</p>
        <p><strong>Phone</strong><br />+91 78978 90567</p>
        <p><strong>Hours</strong><br />Mon–Sat, 10am to 7pm</p>
      </div>
      <form className="auth-card" onSubmit={submit}>
        {sent && <p className="success">Thanks! We've got your message and will get back to you soon.</p>}
        <div className="field">
          <label htmlFor="cname">Your name</label>
          <input id="cname" value={form.name} onChange={set('name')} required />
        </div>
        <div className="field">
          <label htmlFor="cemail">Email</label>
          <input id="cemail" type="email" value={form.email} onChange={set('email')} required />
        </div>
        <div className="field">
          <label htmlFor="cmsg">Message</label>
          <textarea id="cmsg" rows="5" value={form.message} onChange={set('message')} required />
        </div>
        <button className="btn btn-block">Send message</button>
      </form>
    </div>
  );
}
