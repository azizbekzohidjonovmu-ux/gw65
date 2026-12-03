import EventArtwork from './EventArtwork';
import {
  CalendarIcon,
  CheckIcon,
  CloseIcon,
  MapPinIcon,
  UsersIcon,
} from './Icons';
import {
  formatEventDate,
  formatPrice,
  getTimeRemaining,
  padTwo,
} from '../utils/time';

export default function EventDetailModal({
  event,
  now,
  isRegistered,
  onClose,
  onOpenRegistration,
}) {
  const countdown = getTimeRemaining(event.startTime, now);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel wide">
        <div style={{ position: 'relative', height: '190px', overflow: 'hidden', borderRadius: '28px 28px 0 0' }}>
          <EventArtwork theme={event.theme} seed={event.id} />
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              padding: '22px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: 'linear-gradient(180deg, rgba(14,16,24,0.28) 0%, rgba(14,16,24,0.82) 100%)',
              color: '#fff',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge-glass">
                {event.categoryLabel} • {event.format}
              </span>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Yopish">
                <CloseIcon size={16} />
              </button>
            </div>

            <div>
              <h2
                id="detail-modal-title"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.55rem',
                  lineHeight: 1.2,
                }}
              >
                {event.title}
              </h2>
              <div style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.78)', marginTop: '6px' }}>
                Tashkilotchi: {event.organizer} • {event.durationText}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px',
              marginBottom: '20px',
            }}
          >
            {[
              { label: 'Kun', value: padTwo(countdown.days) },
              { label: 'Soat', value: padTwo(countdown.hours) },
              { label: 'Daqiqa', value: padTwo(countdown.minutes) },
              { label: 'Soniya', value: padTwo(countdown.seconds) },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: '14px',
                  padding: '10px 8px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                  }}
                >
                  {item.value}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <p style={{ margin: '0 0 18px', color: 'var(--ink-secondary)', fontSize: '0.96rem', lineHeight: 1.65 }}>
            {event.description}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '10px',
              padding: '14px 16px',
              background: 'var(--bg)',
              borderRadius: '14px',
              border: '1px solid var(--border)',
              marginBottom: '20px',
              fontSize: '0.86rem',
            }}
          >
            <div className="meta-row">
              <CalendarIcon size={15} />
              <span>{formatEventDate(event.startTime)}</span>
            </div>
            <div className="meta-row">
              <MapPinIcon size={15} />
              <span>
                {event.venue}, {event.city}
              </span>
            </div>
            <div className="meta-row" style={{ gridColumn: '1 / -1' }}>
              <UsersIcon size={15} />
              <span>{event.speaker}</span>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
              Nimalar kutmoqda?
            </h3>
            <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--ink-secondary)', fontSize: '0.9rem', display: 'grid', gap: '6px' }}>
              {event.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
              Tadbir dasturi
            </h3>
            <div className="agenda-list">
              {event.agenda.map((slot) => (
                <div className="agenda-item" key={`${slot.time}-${slot.title}`}>
                  <span className="agenda-time">{slot.time}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{slot.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border)',
            }}
          >
            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Ishtirok narxi</div>
              <div style={{ fontSize: '1.12rem', fontWeight: 800 }}>{formatPrice(event.price)}</div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onOpenRegistration(event);
              }}
            >
              {isRegistered ? (
                <>
                  <CheckIcon size={16} />
                  <span>Chiptani ko‘rish</span>
                </>
              ) : (
                <span>Ro‘yxatdan o‘tish</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
