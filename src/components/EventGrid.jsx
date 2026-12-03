import EventCard from './EventCard';

export default function EventGrid({
  events,
  now,
  registrationsByEventId,
  selectedCategoryLabel,
  onRegister,
  onInspect,
  onResetFilters,
}) {
  return (
    <section className="events-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            {selectedCategoryLabel === 'Barchasi'
              ? 'Yaqinlashayotgan barcha tadbirlar'
              : `${selectedCategoryLabel} tadbirlari`}
          </h2>
          <span className="section-meta">{events.length} ta tadbir topildi</span>
        </div>

        {events.length === 0 ? (
          <div className="empty-state">
            <h3>Mos tadbirlar topilmadi</h3>
            <p>
              Tanlangan toifa yoki qidiruv so‘rovi bo‘yicha hozircha tadbirlar
              mavjud emas. Filtrlarni tozalab qayta urinib ko‘ring.
            </p>
            <button type="button" className="btn-primary" onClick={onResetFilters}>
              Filtrlarni tiklash
            </button>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                now={now}
                registration={registrationsByEventId[event.id] || null}
                onRegister={onRegister}
                onInspect={onInspect}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
