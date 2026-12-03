import { useEffect, useMemo, useState } from 'react';
import CategoryFilter from './components/CategoryFilter';
import EventDetailModal from './components/EventDetailModal';
import EventGrid from './components/EventGrid';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MyTicketsModal from './components/MyTicketsModal';
import Navbar from './components/Navbar';
import RegistrationModal from './components/RegistrationModal';
import { CATEGORIES, EVENTS } from './data/events';

const STORAGE_KEY = 'evently_registrations_v1';

function loadSavedRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function matchesSearchAndFormat(event, searchQuery, formatFilter) {
  const q = searchQuery.trim().toLowerCase();
  const matchesSearch =
    !q ||
    event.title.toLowerCase().includes(q) ||
    event.description.toLowerCase().includes(q) ||
    event.venue.toLowerCase().includes(q) ||
    event.city.toLowerCase().includes(q) ||
    event.speaker.toLowerCase().includes(q) ||
    event.categoryLabel.toLowerCase().includes(q);

  const matchesFormat =
    formatFilter === 'all' ||
    (formatFilter === 'free' && event.price === 0) ||
    event.format === formatFilter;

  return matchesSearch && matchesFormat;
}

export default function App() {
  const [now, setNow] = useState(() => Date.now());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState('all');
  const [sortBy, setSortBy] = useState('soonest');
  const [registrations, setRegistrations] = useState(loadSavedRegistrations);

  const [registerModalEvent, setRegisterModalEvent] = useState(null);
  const [detailModalEvent, setDetailModalEvent] = useState(null);
  const [showMyTickets, setShowMyTickets] = useState(false);

  // Live 1-second clock for all countdowns
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Persist registrations
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
    } catch {
      // Ignore storage quota errors
    }
  }, [registrations]);

  // Close active modal on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setRegisterModalEvent(null);
        setDetailModalEvent(null);
        setShowMyTickets(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const eventsById = useMemo(() => {
    return Object.fromEntries(EVENTS.map((ev) => [ev.id, ev]));
  }, []);

  const registrationsByEventId = useMemo(() => {
    return Object.fromEntries(registrations.map((reg) => [reg.eventId, reg]));
  }, [registrations]);

  const featuredEvent = useMemo(() => {
    return EVENTS.find((ev) => ev.featured) || EVENTS[0];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: 0 };
    for (const cat of CATEGORIES) {
      if (cat.id !== 'all') counts[cat.id] = 0;
    }
    for (const ev of EVENTS) {
      if (matchesSearchAndFormat(ev, searchQuery, formatFilter)) {
        counts.all += 1;
        counts[ev.category] = (counts[ev.category] || 0) + 1;
      }
    }
    return counts;
  }, [searchQuery, formatFilter]);

  const filteredEvents = useMemo(() => {
    const base = EVENTS.filter((ev) => {
      const matchesCat = selectedCategory === 'all' || ev.category === selectedCategory;
      return matchesCat && matchesSearchAndFormat(ev, searchQuery, formatFilter);
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'popular') {
        return b.registeredCount - a.registeredCount;
      }
      if (sortBy === 'free-first') {
        if (a.price !== b.price) return a.price - b.price;
      }
      return a.startTime - b.startTime;
    });
  }, [selectedCategory, searchQuery, formatFilter, sortBy]);

  const selectedCategoryLabel =
    CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Barchasi';

  const handleConfirmRegistration = (ticket) => {
    setRegistrations((prev) => {
      const filtered = prev.filter((item) => item.eventId !== ticket.eventId);
      return [ticket, ...filtered];
    });
  };

  const handleCancelRegistration = (eventId) => {
    setRegistrations((prev) => prev.filter((item) => item.eventId !== eventId));
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setFormatFilter('all');
    setSortBy('soonest');
  };

  return (
    <div className="app-shell">
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        ticketCount={registrations.length}
        onOpenMyTickets={() => setShowMyTickets(true)}
      />

      <main>
        <Hero
          featuredEvent={featuredEvent}
          now={now}
          totalEvents={EVENTS.length}
          isRegistered={Boolean(registrationsByEventId[featuredEvent.id])}
          onRegister={(ev) => setRegisterModalEvent(ev)}
          onInspect={(ev) => setDetailModalEvent(ev)}
        />

        <CategoryFilter
          categories={CATEGORIES}
          categoryCounts={categoryCounts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          formatFilter={formatFilter}
          onFormatChange={setFormatFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <EventGrid
          events={filteredEvents}
          now={now}
          registrationsByEventId={registrationsByEventId}
          selectedCategoryLabel={selectedCategoryLabel}
          onRegister={(ev) => setRegisterModalEvent(ev)}
          onInspect={(ev) => setDetailModalEvent(ev)}
          onResetFilters={handleResetFilters}
        />
      </main>

      <Footer onSelectCategory={setSelectedCategory} />

      {registerModalEvent && (
        <RegistrationModal
          event={registerModalEvent}
          now={now}
          existingRegistration={registrationsByEventId[registerModalEvent.id] || null}
          onClose={() => setRegisterModalEvent(null)}
          onConfirmRegistration={handleConfirmRegistration}
          onCancelRegistration={handleCancelRegistration}
        />
      )}

      {detailModalEvent && (
        <EventDetailModal
          event={detailModalEvent}
          now={now}
          isRegistered={Boolean(registrationsByEventId[detailModalEvent.id])}
          onClose={() => setDetailModalEvent(null)}
          onOpenRegistration={(ev) => setRegisterModalEvent(ev)}
        />
      )}

      {showMyTickets && (
        <MyTicketsModal
          registrations={registrations}
          eventsById={eventsById}
          now={now}
          onClose={() => setShowMyTickets(false)}
          onCancelRegistration={handleCancelRegistration}
        />
      )}
    </div>
  );
}
