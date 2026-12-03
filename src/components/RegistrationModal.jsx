import { useState } from 'react';
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  QrCodeGraphic,
} from './Icons';
import {
  formatCompactCountdown,
  formatEventDate,
  formatPrice,
} from '../utils/time';

function generateTicketCode(eventId) {
  const num = Math.floor(100000 + Math.random() * 900000);
  const prefix = eventId.slice(4, 7).toUpperCase();
  return `EVT-${prefix}-${num}`;
}

export default function RegistrationModal({
  event,
  now,
  existingRegistration,
  onClose,
  onConfirmRegistration,
  onCancelRegistration,
}) {
  const [fullName, setFullName] = useState(existingRegistration?.fullName || '');
  const [phone, setPhone] = useState(existingRegistration?.phone || '+998 ');
  const [email, setEmail] = useState(existingRegistration?.email || '');
  const [guests, setGuests] = useState(existingRegistration?.guests || 1);
  const [teamName, setTeamName] = useState(existingRegistration?.teamName || '');
  const [remind, setRemind] = useState(true);
  const [errors, setErrors] = useState({});

  const remainingSeats = Math.max(1, event.capacity - event.registeredCount);
  const maxSelectable = Math.min(4, remainingSeats);

  const validate = () => {
    const nextErrors = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Iltimos, to‘liq ismingizni kiriting';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.phone = 'Telefon raqamini to‘g‘ri kiriting (masalan: +998 90 123 45 67)';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Amaldagi elektron pochta manzilini kiriting';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const ticket = {
      eventId: event.id,
      ticketCode: generateTicketCode(event.id),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      guests: Number(guests),
      teamName: teamName.trim(),
      remind,
      createdAt: Date.now(),
    };
    onConfirmRegistration(ticket);
  };

  const totalCost = event.price * (existingRegistration ? existingRegistration.guests : Number(guests));

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 className="modal-title" id="reg-modal-title">
              {existingRegistration ? 'Sizning elektron chiptangiz' : 'Tadbirga ro‘yxatdan o‘tish'}
            </h2>
            <p className="modal-subtitle">{event.title}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Yopish">
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="summary-banner">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem' }}>
              <span className="meta-row">
                <CalendarIcon size={14} />
                <strong>{formatEventDate(event.startTime)}</strong>
              </span>
              <span className="meta-row" style={{ color: 'var(--ink-secondary)' }}>
                <MapPinIcon size={14} />
                <span>{event.venue}</span>
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>Boshlanishigacha</div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  fontSize: '0.92rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <ClockIcon size={14} />
                <span>{formatCompactCountdown(event.startTime, now)}</span>
              </div>
            </div>
          </div>

          {existingRegistration ? (
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'var(--emerald-soft)',
                  color: '#065f46',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  marginBottom: '18px',
                }}
              >
                <CheckIcon size={17} />
                <span>Ro‘yxatdan o‘tish muvaffaqiyatli tasdiqlandi! Kirishda QR kodni ko‘rsating.</span>
              </div>

              <div className="ticket-card">
                <div className="ticket-top">
                  <div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.65, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Evently Pass • {event.categoryLabel}
                    </div>
                    <h3 style={{ margin: '4px 0 6px', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                      {event.title}
                    </h3>
                    <div className="ticket-code">{existingRegistration.ticketCode}</div>
                  </div>
                </div>

                <div className="ticket-bottom">
                  <div className="ticket-meta-grid">
                    <div>
                      <div className="ticket-meta-label">Ishtirokchi</div>
                      <div>{existingRegistration.fullName}</div>
                    </div>
                    <div>
                      <div className="ticket-meta-label">Joylar soni</div>
                      <div>{existingRegistration.guests} ta chipta</div>
                    </div>
                    <div>
                      <div className="ticket-meta-label">Telefon</div>
                      <div>{existingRegistration.phone}</div>
                    </div>
                    <div>
                      <div className="ticket-meta-label">To‘lov</div>
                      <div>{formatPrice(totalCost)}</div>
                    </div>
                    {existingRegistration.teamName && (
                      <div style={{ gridColumn: '1 / -1' }}>
                        <div className="ticket-meta-label">Jamoa nomi</div>
                        <div>{existingRegistration.teamName}</div>
                      </div>
                    )}
                  </div>

                  <div className="qr-box">
                    <QrCodeGraphic seed={existingRegistration.ticketCode} />
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginTop: '20px',
                }}
              >
                <button
                  type="button"
                  className="btn-danger-outline"
                  onClick={() => onCancelRegistration(event.id)}
                >
                  Ro‘yxatni bekor qilish
                </button>
                <button type="button" className="btn-primary" onClick={onClose}>
                  Tayyor
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field full">
                  <label className="form-label" htmlFor="reg-fullname">
                    To‘liq ism-sharifingiz
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Jasur Abdullayev"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="reg-phone">
                    Telefon raqam
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="reg-email">
                    Elektron pochta
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    className="form-input"
                    placeholder="ism@mail.uz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="reg-guests">
                    Chipta / Joylar soni
                  </label>
                  <select
                    id="reg-guests"
                    className="form-select"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {Array.from({ length: maxSelectable }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num} ta joy
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label">Umumiy qiymat</label>
                  <div
                    className="form-input"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      fontWeight: 700,
                      background: 'var(--bg)',
                      color: event.price === 0 ? 'var(--emerald)' : 'var(--ink)',
                    }}
                  >
                    {formatPrice(totalCost)}
                  </div>
                </div>

                {event.category === 'hackathon' && (
                  <div className="form-field full">
                    <label className="form-label" htmlFor="reg-team">
                      Jamoa nomi (ixtiyoriy)
                    </label>
                    <input
                      id="reg-team"
                      type="text"
                      className="form-input"
                      placeholder="Masalan: Tashkent Devs"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                    />
                  </div>
                )}
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={remind}
                  onChange={(e) => setRemind(e.target.checked)}
                />
                <span>Tadbir boshlanishidan 1 soat oldin SMS va email eslatma yuborilsin</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" className="btn-secondary" onClick={onClose}>
                  Bekor qilish
                </button>
                <button type="submit" className="btn-primary">
                  Joyni band qilish
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
