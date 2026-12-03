import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  MapPinIcon,
} from './Icons';
import {
  formatEventDate,
  formatPrice,
  getTimeRemaining,
  padTwo,
} from '../utils/time';

export default function Hero({
  featuredEvent,
  now,
  totalEvents,
  isRegistered,
  onRegister,
  onInspect,
}) {
  const countdown = getTimeRemaining(featuredEvent.startTime, now);

  const scrollToCatalog = () => {
    const el = document.getElementById('events-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-card">
          <div>
            <div className="hero-pill">
              <span className="live-dot" />
              <span>O‘zbekistondagi eng sara tadbirlar bir joyda</span>
            </div>

            <h1 className="hero-title">
              Konsert, seminar va hackathonlarni kashf eting
            </h1>
            <p className="hero-subtitle">
              O‘zingizga mos tadbirlarni toifa va format bo‘yicha saralang,
              boshlanishigacha qolgan jonli vaqtni kuzating va bir necha soniya
              ichida elektron chiptangizni band qiling.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary btn-coral"
                onClick={scrollToCatalog}
              >
                <span>Tadbirlarni ko‘rish</span>
                <ArrowRightIcon size={16} />
              </button>
              <button
                type="button"
                className="btn-ghost-light"
                onClick={() => onInspect(featuredEvent)}
              >
                <span>Asosiy tadbir dasturi</span>
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">{totalEvents} ta</div>
                <div className="hero-stat-label">Faol tadbirlar</div>
              </div>
              <div>
                <div className="hero-stat-value">5 ta toifa</div>
                <div className="hero-stat-label">Konsert, IT & Biznes</div>
              </div>
              <div>
                <div className="hero-stat-value">QR Chipta</div>
                <div className="hero-stat-label">Darhol tasdiqlash</div>
              </div>
            </div>
          </div>

          <aside className="spotlight-panel" aria-label="Asosiy tadbir taymeri">
            <div className="spotlight-header">
              <span className="spotlight-badge">Tanlangan tadbir</span>
              <span className="spotlight-date">
                {featuredEvent.categoryLabel} • {featuredEvent.format}
              </span>
            </div>

            <h2 className="spotlight-title">{featuredEvent.title}</h2>

            <div className="spotlight-meta">
              <span className="meta-row">
                <CalendarIcon size={15} />
                <span>{formatEventDate(featuredEvent.startTime)}</span>
              </span>
              <span className="meta-row">
                <MapPinIcon size={15} />
                <span>{featuredEvent.venue}</span>
              </span>
            </div>

            <div className="countdown-grid" role="timer" aria-live="polite">
              <div className="countdown-box">
                <div className="countdown-num">{padTwo(countdown.days)}</div>
                <div className="countdown-label">Kun</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{padTwo(countdown.hours)}</div>
                <div className="countdown-label">Soat</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{padTwo(countdown.minutes)}</div>
                <div className="countdown-label">Daqiqa</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{padTwo(countdown.seconds)}</div>
                <div className="countdown-label">Soniya</div>
              </div>
            </div>

            <div className="spotlight-footer">
              <span className="spotlight-price">
                {formatPrice(featuredEvent.price)}
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onRegister(featuredEvent)}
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
          </aside>
        </div>
      </div>
    </section>
  );
}
