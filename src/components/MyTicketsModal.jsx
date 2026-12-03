import {
  CalendarIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  QrCodeGraphic,
  TicketIcon,
} from './Icons';
import {
  formatCompactCountdown,
  formatShortDate,
  formatPrice,
} from '../utils/time';

export default function MyTicketsModal({
  registrations,
  eventsById,
  now,
  onClose,
  onCancelRegistration,
}) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tickets-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel wide">
        <div className="modal-header">
          <div>
            <h2 className="modal-title" id="tickets-modal-title">
              Mening chiptalarim ({registrations.length})
            </h2>
            <p className="modal-subtitle">
              Ro‘yxatdan o‘tilgan tadbirlar va elektron kirish chiptalari
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Yopish">
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="modal-body">
          {registrations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '16px',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  display: 'inline-grid',
                  placeItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <TicketIcon size={24} />
              </div>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)' }}>
                Hozircha chiptalar yo‘q
              </h3>
              <p style={{ margin: '0 0 18px', color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                Yoqqan tadbiringizni tanlang va “Ro‘yxatdan o‘tish” tugmasini bosing.
              </p>
              <button type="button" className="btn-primary" onClick={onClose}>
                Tadbirlarga qaytish
              </button>
            </div>
          ) : (
            <div className="tickets-list">
              {registrations.map((reg) => {
                const event = eventsById[reg.eventId];
                if (!event) return null;
                return (
                  <div className="ticket-list-item" key={reg.ticketCode}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                      }}
                    >
                      <div style={{ flex: '1 1 280px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <span className="event-format-tag">{event.categoryLabel}</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                            {reg.ticketCode}
                          </span>
                        </div>
                        <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: '1.12rem' }}>
                          {event.title}
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                          <span className="meta-row">
                            <CalendarIcon size={14} />
                            <span>{formatShortDate(event.startTime)}</span>
                          </span>
                          <span className="meta-row">
                            <MapPinIcon size={14} />
                            <span>{event.venue}</span>
                          </span>
                          <span className="meta-row" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                            <ClockIcon size={14} />
                            <span>{formatCompactCountdown(event.startTime, now)}</span>
                          </span>
                        </div>
                      </div>

                      <div className="qr-box" style={{ border: '1px solid var(--border)' }}>
                        <QrCodeGraphic seed={reg.ticketCode} />
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        paddingTop: '10px',
                        borderTop: '1px solid var(--border)',
                        fontSize: '0.84rem',
                      }}
                    >
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>{reg.fullName}</strong> • {reg.guests} ta joy •{' '}
                        {formatPrice(event.price * reg.guests)}
                      </span>
                      <button
                        type="button"
                        className="btn-danger-outline"
                        onClick={() => onCancelRegistration(event.id)}
                      >
                        Bekor qilish
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
