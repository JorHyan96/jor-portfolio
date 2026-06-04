import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/ТВОЙ_КОД', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bv-contact bv-fade-section" id="contact">
      <div className="bv-container bv-section-grid">
        <div className="bv-contact-label-col">
          <div className="bv-section-tag">contact</div>
          <div className="bv-section-num">04</div>
        </div>
        <div className="bv-contact-content">
          <div className="bv-contact-info">
            <div className="bv-citem">
              <div className="bv-clbl">email</div>
              <div className="bv-cval">j430431@mail.ru</div>
            </div>
            {/* ... остальные контактные данные без изменений ... */}
          </div>
          <form className="bv-form" onSubmit={handleSubmit}>
            <input
              type="text" name="name" placeholder="Как к вам обращаться?"
              value={formData.name} onChange={handleChange} required
            />
            <input
              type="email" name="email" placeholder="Ваш email"
              value={formData.email} onChange={handleChange} required
            />
            <textarea
              name="message" placeholder="Расскажите о возможной коллаборации..."
              value={formData.message} onChange={handleChange} required
            ></textarea>
            <button className="bv-btn-fill" type="submit" disabled={status === 'sending'}>
              <i className="ti ti-send"></i>
              {status === 'sending' ? 'Отправка...' : 'Отправить ↗'}
            </button>
            {status === 'success' && (
              <p style={{ color: 'green', fontSize: 12 }}>Сообщение отправлено!</p>
            )}
            {status === 'error' && (
              <p style={{ color: 'red', fontSize: 12 }}>Ошибка. Попробуйте ещё раз.</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}