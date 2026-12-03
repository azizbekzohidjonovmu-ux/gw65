import { CategoryIcon, CloseIcon, SearchIcon } from './Icons';

const FORMAT_OPTIONS = [
  { id: 'all', label: 'Barchasi' },
  { id: 'free', label: 'Bepul' },
  { id: 'Offline', label: 'Offline' },
  { id: 'Online', label: 'Online' },
];

export default function CategoryFilter({
  categories,
  categoryCounts,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  formatFilter,
  onFormatChange,
  sortBy,
  onSortChange,
}) {
  return (
    <section className="filter-section" id="events-catalog">
      <div className="container">
        <div className="filter-shell">
          <div className="filter-top-row">
            <div className="search-box">
              <span className="search-icon">
                <SearchIcon size={17} />
              </span>
              <input
                type="search"
                className="search-input"
                placeholder="Tadbir nomi, shahar, spiker yoki joy bo‘yicha qidirish..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Tadbirlarni qidirish"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Qidiruvni tozalash"
                >
                  <CloseIcon size={13} />
                </button>
              )}
            </div>

            <div className="filter-controls">
              <div className="segmented" role="group" aria-label="Format va narx filtri">
                {FORMAT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`segment-btn ${formatFilter === opt.id ? 'active' : ''}`}
                    onClick={() => onFormatChange(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                aria-label="Saralash turi"
              >
                <option value="soonest">Eng yaqin sana</option>
                <option value="popular">Eng mashhurlari</option>
                <option value="free-first">Avval bepullari</option>
              </select>
            </div>
          </div>

          <div className="category-pills" role="tablist" aria-label="Toifa bo‘yicha filtr">
            {categories.map((cat) => {
              const count = categoryCounts[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => onSelectCategory(cat.id)}
                >
                  <CategoryIcon category={cat.id} size={15} />
                  <span>{cat.label}</span>
                  <span className="cat-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
