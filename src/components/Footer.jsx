import { SparkIcon } from './Icons';

export default function Footer({ onSelectCategory }) {
  const jumpTo = (category) => {
    onSelectCategory(category);
    const el = document.getElementById('events-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span className="brand-mark" style={{ width: 34, height: 34, borderRadius: 10 }}>
                <SparkIcon size={17} />
              </span>
              <strong style={{ color: '#fff', fontSize: '1.15rem', fontFamily: 'var(--font-display)' }}>
                Evently
              </strong>
            </div>
            <p style={{ margin: 0, maxWidth: '40ch', fontSize: '0.9rem', lineHeight: 1.6 }}>
              O‘zbekiston bo‘ylab konsertlar, texnologik seminarlar,
              hackathonlar va professional netvorking uchrashuvlarini topish
              hamda tezkor ro‘yxatdan o‘tish platformasi.
            </p>
          </div>

          <div>
            <h3 className="footer-title">Toifalar</h3>
            <div className="footer-links">
              <button type="button" className="footer-link" onClick={() => jumpTo('konsert')}>
                Konsertlar
              </button>
              <button type="button" className="footer-link" onClick={() => jumpTo('seminar')}>
                Seminarlar
              </button>
              <button type="button" className="footer-link" onClick={() => jumpTo('hackathon')}>
                Hackathonlar
              </button>
              <button type="button" className="footer-link" onClick={() => jumpTo('masterklass')}>
                Master-klasslar
              </button>
              <button type="button" className="footer-link" onClick={() => jumpTo('networking')}>
                Ko‘rgazma & Networking
              </button>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Platforma imkoniyatlari</h3>
            <div className="footer-links">
              <span style={{ fontSize: '0.9rem' }}>Jonli taymer (Countdown)</span>
              <span style={{ fontSize: '0.9rem' }}>Tezkor QR elektron chipta</span>
              <span style={{ fontSize: '0.9rem' }}>Offline va Online tadbirlar</span>
              <span style={{ fontSize: '0.9rem' }}>Toshkent • Samarqand • Online</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Evently — Tadbirlar platformasi</span>
          <span>Barcha tadbirlar real vaqt taymeri bilan sinxronlashtirilgan</span>
        </div>
      </div>
    </footer>
  );
}
