import EventArtwork from './EventArtwork';
import {
  CalendarIcon,
  CategoryIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  UsersIcon,
} from './Icons';
import {
  formatCompactCountdown,
  formatEventDate,
  formatPrice,
} from '../utils/time';

export default function EventCard({
  event,
  now,
  registration,
  onRegister,
  onInspect,
}) {
  const extraSeats = registration ? registration.guests : 0;
  const occupied = Math.min(event.capacity, event.registeredCount + extraSeats);
  const remaining = Math.max(0, event.capacity - occupied);
  const fillPercent = Math.min(100, Math.round((occupied / event.capacity) * 100));
  const isLowSeats = remaining > 0 && remaining <= Math.max(15, event.capacity * 0.15);

  return (
    <article className="event-card">
      <div className="event-cover">
        <EventArtwork theme={event.theme} seed={event.id} />

        <div className="event-cover-badges">
          <span className="badge-glass">
            <CategoryIcon category={event.category} size={13} />
            <span>{event.categoryLabel}</span>
          </span>
          <span className={`badge-price ${event.price === 0 ? 'free' : ''}`}>
            {formatPrice(event.price)}
          </span>
        </div>

        <div className="event-countdown-strip" aria-label="Tadbirgacha qolgan vaqt">
          <span className="countdown-strip-label">
            <ClockIcon size={14} />
            <span>Qolgan vaqt</span>
          </span>
          <span className="countdown-strip-timer">
            {formatCompactCountdown(event.startTime, now)}
          </span>
        </div>
      </div>

      <div className="event-body">
        <div className="event-top-meta">
          <span>{event.organizer}</span>
          <span className={`event-format-tag ${event.format === 'Online' ? 'online' : ''}`}>
            {event.format}
          </span>
        </div>

        <h3 className="event-title">{event.title}</h3>
        <p className="event-desc">{event.description}</p>

        <div className="event-details">
          <div className="event-detail-item">
            <CalendarIcon size={15} />
            <span>{formatEventDate(event.startTime)}</span>
          </div>
          <div className="event-detail-item">
            <MapPinIcon size={15} />
            <span>
              {event.venue} ({event.city})
            </span>
          </div>
          <div className="event-detail-item">
            <UsersIcon size={15} />
            <span>{event.speaker}</span>
          </div>
        </div>

        <div className="capacity-wrap">
          <div className="capacity-head">
            <span>
              {occupied} / {event.capacity} ishtirokchi
            </span>
            <span className={isLowSeats ? 'capacity-low' : ''}>
              {remaining > 0 ? `${remaining} ta joy qoldi` : 'Joylar tugagan'}
            </span>
          </div>
          <div className="capacity-bar" role="progressbar" aria-valuenow={fillPercent} aria-valuemin="0" aria-valuemax="100">
            <div
              className={`capacity-fill ${isLowSeats ? 'low' : ''}`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        <div className="event-actions">
          <button
            type="button"
            className={`btn-register ${registration ? 'registered' : ''}`}
            onClick={() => onRegister(event)}
          >
            {registration ? (
              <>
                <CheckIcon size={16} />
                <span>Ro‘yxatdan o‘tgan</span>
              </>
            ) : (
              <span>Ro‘yxatdan o‘tish</span>
            )}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onInspect(event)}
          >
            Batafsil
          </button>
        </div>
      </div>
    </article>
  );
}
