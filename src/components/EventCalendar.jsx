import { useState, useEffect, useMemo } from "react";
const isLongRunning = e => Number.isFinite(Date.parse(e?.startAt || "")) &&
  Number.isFinite(Date.parse(e?.endAt || "")) &&
  Date.parse(e.endAt) - Date.parse(e.startAt) > 48 * 60 * 60 * 1000;
const startDay = e => String(e?.startAt || "").slice(0, 10);

const CATEGORY_COLORS = {
  'Koncert': 'bg-purple-100 text-purple-800 border-purple-300',
  'Izložba': 'bg-blue-100 text-blue-800 border-blue-300',
  'Festival': 'bg-pink-100 text-pink-800 border-pink-300',
  'Club': 'bg-indigo-100 text-indigo-800 border-indigo-300',
  'Ostalo': 'bg-gray-100 text-gray-800 border-gray-300',
};

const LOCATION_ICONS = {
  'K4': '🎧',
  'Metelkova': '🏛️',
  'Gala Hala': '🎭',
  'Publika': '🎪',
  'Cankarjev dom': '🏛️',
  'Ljubljanski grad': '🏰',
};

function getEventColor(type) {
    const colors = {
      'Koncert': '#8b5cf6',
      'Izložba': '#3b82f6',
      'Festival': '#ec4899',
      'Club': '#6366f1',
      'Ostalo': '#6b7280',
    };
    return colors[type] || colors['Ostalo'];
  }

export default function EventCalendar({ events, limit = 100 }) {
  const requestedDate = new URLSearchParams(window.location.search).get("date") || "";
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(requestedDate) && Number.isFinite(Date.parse(requestedDate));
  const [view, setView] = useState(validDate ? 'day' : 'month');
  const [currentDate, setCurrentDate] = useState(() => validDate ? new Date(requestedDate + "T12:00:00") : new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    location: 'all',
    dateFrom: null,
    dateTo: null,
  });
  const [loading, setLoading] = useState(!Array.isArray(events));
  const [remoteEvents, setRemoteEvents] = useState([]);
  const [loadError, setLoadError] = useState(false);

  // Load events from JSON
  useEffect(() => {
    if (Array.isArray(events)) return;
    let active = true;
    fetch(`${import.meta.env.BASE_URL || "/"}events-feed.json`, { cache: "no-cache" })
      .then(response => { if (!response.ok) throw new Error("Events unavailable"); return response.json(); })
      .then(data => { if (!Array.isArray(data.items)) throw new Error("Invalid event feed"); if (active) setRemoteEvents(data.items); })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [events]);

  const filteredEvents = useMemo(() => {
    let result = [...(Array.isArray(events) ? events : remoteEvents)];

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    // Filter past events unless viewing archive
    result = result.filter(e => {
      const eventDate = new Date(e.endAt || e.startAt);
      eventDate.setHours(0, 0, 0, 0);
      return eventDate >= now;
    });

    // Apply filters
    if (filters.category !== 'all') {
      result = result.filter(e => String(e.type || '').toLowerCase().includes(filters.category.toLowerCase()));
    }
    if (filters.location !== 'all') {
      result = result.filter(e => e.place?.includes(filters.location) || e.source === filters.location);
    }
    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      result = result.filter(e => new Date(e.startAt) >= from);
    }
    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      result = result.filter(e => new Date(e.startAt) <= to);
    }

    // Sort by date
    result.sort((a, b) => new Date(a.startAt) - new Date(b.startAt));

    return result.slice(0, limit);
  }, [events, remoteEvents, filters, limit]);

  const getCategoryStyle = (type) => {
    return CATEGORY_COLORS[type] || CATEGORY_COLORS['Ostalo'];
  };

  const formatDate = (dateStr, options = {}) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('sl-SI', {
        day: 'numeric',
        month: 'short',
        weekday: 'short',
        ...options,
      });
    } catch {
      return dateStr;
    }
  };

  const formatTime = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleTimeString('sl-SI', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const closeEventDetail = () => {
    setSelectedEvent(null);
  };

  // Month view
  const renderMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Monday = 0
    const daysInMonth = lastDay.getDate();

    const prevMonth = new Date(year, month, 0);
    const prevDays = prevMonth.getDate();

    const monthStart = new Date(year, month, 1).getTime();
    const monthEnd = new Date(year, month + 1, 1).getTime();
    const ongoingProgrammes = filteredEvents.filter(e => isLongRunning(e) && Date.parse(e.startAt) < monthEnd && Date.parse(e.endAt) >= monthStart);
    const weeks = [];
    let day = 1;

    for (let w = 0; w < 6; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        if (w === 0 && d < startDay) {
          week.push({ day: prevDays - startDay + d + 1, isCurrentMonth: false, events: [] });
        } else if (day > daysInMonth) {
          week.push({ day: day - daysInMonth, isCurrentMonth: false, events: [] });
          day++;
        } else {
          const date = new Date(year, month, day);
          const dateStr = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
          const dayEvents = filteredEvents.filter(e => startDay(e) === dateStr);
          week.push({ day, isCurrentMonth: true, events: dayEvents, dateStr });
          day++;
        }
      }
      weeks.push(week);
      if (day > daysInMonth) break;
    }

    return (
      <div className="calendar-month">
        <div className="calendar-header">
          <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="nav-btn" aria-label="Prejšnji mesec">
            <svg className="icon" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <h3>{firstDay.toLocaleDateString('sl-SI', { month: 'long', year: 'numeric' })}</h3>
          <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="nav-btn" aria-label="Naslednji mesec">
            <svg className="icon" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
        {ongoingProgrammes.length > 0 && (
          <section className="bl-ongoing-programmes" aria-label="Razstave in daljši programi">
            <div className="bl-ongoing-head"><strong>Razstave in daljši programi</strong><span>Prikazani enkrat, ne vsak dan posebej</span></div>
            <div className="bl-ongoing-list">
              {ongoingProgrammes.map(e => <button key={e.id || e.title} type="button" className="bl-ongoing-item" onClick={() => handleEventClick(e)}>
                <span>{e.title}</span><small>Do {formatDate(e.endAt, {year:"numeric"})}</small>
              </button>)}
            </div>
          </section>
        )}
        <div className="calendar-weekdays">
          {['Pon', 'Tor', 'Sre', 'Čet', 'Pet', 'Sob', 'Ned'].map(d => (
            <div key={d} className="weekday">{d}</div>
          ))}
        </div>
        <div className="calendar-grid">
          {weeks.map((week, wi) => (
            <div key={wi} className="calendar-week">
              {week.map((day, di) => (
                <div key={di} className={`calendar-day ${!day.isCurrentMonth ? 'other-month' : ''} ${day.events.length > 0 ? 'has-events' : ''} ${day.day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear() ? 'today' : ''}`}>
                  {day.isCurrentMonth ? <button className="day-number" onClick={() => { setCurrentDate(new Date(day.dateStr + "T12:00:00")); setView("day"); }} aria-label={"Prikaži dogodke za " + day.dateStr}>{day.day}</button> : <span className="day-number">{day.day}</span>}
                  {day.events.slice(0, 2).map((event, ei) => (
                    <button type="button" key={ei} className="day-event" onClick={() => handleEventClick(event)} title={event.title}>
                      {formatTime(event.startAt)} {event.title}
                    </button>
                  ))}
                  {day.events.length > 2 && (
                    <button className="day-more" onClick={() => { setCurrentDate(new Date(day.dateStr + "T12:00:00")); setView("day"); }}>+{day.events.length - 2} več</button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPeriod = (days) => {
    const start = new Date(currentDate);
    start.setHours(0, 0, 0, 0);
    if (days === 7) start.setDate(start.getDate() - (start.getDay() + 6) % 7);
    const end = new Date(start);
    end.setDate(end.getDate() + days);
    const items = filteredEvents.filter(e => new Date(e.startAt) < end && new Date(e.endAt || e.startAt) >= start)
      .sort((a,b) => Number(isLongRunning(a)) - Number(isLongRunning(b)) || Date.parse(a.startAt) - Date.parse(b.startAt));
    const shift = direction => setCurrentDate(d => { const next = new Date(d); next.setDate(next.getDate() + direction * days); return next; });
    return <div className="calendar-period">
      <div className="calendar-header"><button className="secondary small" onClick={() => shift(-1)} aria-label="Prejšnje obdobje">←</button><h3>{formatDate(start)}{days === 7 ? " – " + formatDate(new Date(end.getTime() - 1)) : ""}</h3><button className="secondary small" onClick={() => shift(1)} aria-label="Naslednje obdobje">→</button></div>
      {items.length ? items.map(event => <EventCard key={event.id} event={event} onClick={handleEventClick} />) : <p className="bl-feed-status">Za to obdobje ni dogodkov v koledarju.</p>}
    </div>;
  };

  // List view
  const renderListView = () => (
    <div className="event-list">
      {[...filteredEvents].sort((a,b) => Number(isLongRunning(a)) - Number(isLongRunning(b)) || Date.parse(a.startAt) - Date.parse(b.startAt)).map((event, index) => (
        <EventCard key={event.id || index} event={event} onClick={handleEventClick} />
      ))}
    </div>
  );

  return (
    <div className="event-calendar">
      <div className="calendar-toolbar">
        <div className="view-selector">
          {['month', 'week', 'day', 'list'].map(v => (
            <button
              key={v}
              className={`view-btn ${view === v ? 'active' : ''}`} aria-pressed={view === v}
              onClick={() => setView(v)}
            >
              {v === 'month' && 'Mesec'}
              {v === 'week' && 'Teden'}
              {v === 'day' && 'Dan'}
              {v === 'list' && 'Seznam'}
            </button>
          ))}
        </div>

        <div className="filters">
          <select
            value={filters.category}
            onChange={e => setFilters({...filters, category: e.target.value})}
            className="filter-select"
          >
            <option value="all">Vse kategorije</option>
            <option value="Koncert">Koncerti</option>
            <option value="Exhibition">Razstave</option>
            <option value="Festival">Festivali</option>
            <option value="Club">Klubski dogodki</option>
          </select>
          <select
            value={filters.location}
            onChange={e => setFilters({...filters, location: e.target.value})}
            className="filter-select"
          >
            <option value="all">Vse lokacije</option>
            <option value="K4">K4</option>
            <option value="Metelkova">Metelkova</option>
            <option value="Gala Hala">Gala Hala</option>
            <option value="Publika">Publika</option>
            <option value="Cankarjev dom">Cankarjev dom</option>
          </select>
        </div>
      </div>

      <div className="calendar-content">
        {loading && <p role="status">Nalaganje dogodkov …</p>}
        {loadError && <p role="status">Koledar trenutno ni dosegljiv.</p>}
        {view === 'month' && renderMonthView()}
        {view === 'list' && renderListView()}
        {view === 'week' && renderPeriod(7)}
        {view === 'day' && renderPeriod(1)}
      </div>

      {selectedEvent && (
        <EventDetailModal event={selectedEvent} onClose={closeEventDetail} />
      )}
    </div>
  );
}

function EventCard({ event, onClick }) {
  const categoryStyle = CATEGORY_COLORS[event.type] || CATEGORY_COLORS['Ostalo'];
  const locationIcon = LOCATION_ICONS[event.source] || '📍';

  return (
    <article className="event-card">
      <div className="event-card-header">
        <span className={`event-category ${categoryStyle}`}>{event.type}</span>
        <time className="event-date" dateTime={event.startAt}>
          {new Date(event.startAt).toLocaleDateString('sl-SI', { weekday: 'short', day: 'numeric', month: 'short' })}
        </time>
      </div>
      <h3 className="event-title"><button onClick={() => onClick(event)}>{event.title}</button></h3>
      <div className="event-meta">
        <span className="event-time">{isLongRunning(event) ? "Razstava v teku" : new Date(event.startAt).toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' })}</span>
        <span className="event-location">{locationIcon} {event.place || event.source}</span>
      </div>
      {event.price && <div className="event-price">Cena: {event.price}</div>}
    </article>
  );
}

function EventDetailModal({ event, onClose }) {
  const categoryStyle = CATEGORY_COLORS[event.type] || CATEGORY_COLORS['Ostalo'];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="event-modal" role="dialog" aria-modal="true" aria-label={event.title} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Zapri podrobnosti">
          <svg className="icon" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>

        <div className="modal-header">
          <span className={`event-category ${categoryStyle}`}>{event.type}</span>
          <time dateTime={event.startAt}>
            {new Date(event.startAt).toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            ob {new Date(event.startAt).toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' })}
          </time>
        </div>

        <h2 className="modal-title">{event.title}</h2>

        <div className="modal-meta">
          <div className="meta-item">
            <span className="meta-label">📍 Lokacija</span>
            <span className="meta-value">{event.place || event.source}</span>
          </div>
          {event.price && (
            <div className="meta-item">
              <span className="meta-label">💰 Cena</span>
              <span className="meta-value">{event.price}</span>
            </div>
          )}
          {event.ticketUrl && (
            <div className="meta-item">
              <span className="meta-label">🎫 Vstopnice</span>
              <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer" className="meta-value primary">
                Kupi vstopnico
              </a>
            </div>
          )}
        </div>

        {event.description && (
          <div className="modal-description">
            <h3>Opis</h3>
            <p>{event.description}</p>
          </div>
        )}

        <div className="modal-footer">
          <button onClick={onClose} className="secondary">Zapri</button>
          {event.url && (
            <a href={event.url} target="_blank" rel="noopener noreferrer" className="primary">
              Uradna stran dogodka
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export { EventCalendar, EventCard };