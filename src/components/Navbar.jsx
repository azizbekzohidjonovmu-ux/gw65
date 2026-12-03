import { SparkIcon, TicketIcon } from './Icons';

const QUICK_LINKS = [
  { id: 'all', label: 'Barcha tadbirlar' },
  { id: 'konsert', label: 'Konsertlar' },
  { id: 'seminar', label: 'Seminarlar' },
  { id: 'hackathon', label: 'Hackathonlar' },
];

export default function Navbar({
  selectedCategory,
  onSelectCategory,
  ticketCount,
  onOpenMyTickets,
}) {
  const handleJump = (catId) => {
    onSelectCategory(catId);
    const el = document.getElementById('events-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => {
            onSelectCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark">
            <SparkIcon size={20} />
          </span>
          <span className="brand-text">
            <span className="brand-name">Evently</span>
            <span className="brand-sub">Tadbirlar platformasi</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Tadbir toifalari">
          {QUICK_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${selectedCategory === item.id ? 'active' : ''}`}
              onClick={() => handleJump(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="tickets-btn"
            onClick={onOpenMyTickets}
          >
            <TicketIcon size={17} />
            <span>Mening chiptalarim</span>
            <span className="tickets-badge">{ticketCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
