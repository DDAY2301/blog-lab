"use client";

import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useLocale } from "@/i18n/Locale";

const EVENT_COLORS = {
  concert: '#8b5cf6',
  exhibition: '#3b82f6',
  festival: '#ec4899',
  club: '#6366f1',
  other: '#6b7280',
};

const EVENT_ICONS = {
  concert: '🎵',
  exhibition: '🖼️',
  festival: '🎪',
  club: '🎧',
  other: '📍',
};

const dayKey = date => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Ljubljana", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(date));

export default function EventCalendar() {
  const { language, locale, tr, href, category } = useLocale();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const requested = new URLSearchParams(location.search).get("date");
  const validDay = /^\d{4}-\d{2}-\d{2}$/.test(requested) && Number.isFinite(Date.parse(requested));
  const [view, setView] = useState(validDay ? "day" : "week");
  const [currentDate, setCurrentDate] = useState(() => new Date((validDay ? requested : dayKey(new Date())) + "T12:00:00Z"));

  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch('/events-feed.json', { cache: 'no-store' });
        if (!response.ok) throw new Error('Failed to load events');
        const data = await response.json();
        setEvents(data.items.filter(e => Number.isFinite(Date.parse(e.startAt || e.start)) && !["cancelled","canceled"].includes(e.status))
          .map(e => ({ ...e, start: e.startAt || e.start, venue: e.place || e.venue }))
          .sort((a,b) => Date.parse(a.start) - Date.parse(b.start)));
      } catch (err) {
        console.error('Failed to load events:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    if (view === 'list') return events;

    const first = new Date(currentDate);
    if (view === "week") first.setUTCDate(first.getUTCDate() - (first.getUTCDay() + 6) % 7);
    if (view === "month") first.setUTCDate(1);
    const last = new Date(first);
    if (view === "month") last.setUTCMonth(last.getUTCMonth() + 1, 0);
    if (view === "week") last.setUTCDate(last.getUTCDate() + 6);
    return events.filter(e => dayKey(e.start) <= dayKey(last) && dayKey(e.endAt || e.start) >= dayKey(first));

  }, [events, view, currentDate]);

  const groupedByDay = useMemo(() => {
    const groups = {};
    filteredEvents.forEach(event => {
      const date = dayKey(event.start);
      if (!groups[date]) groups[date] = [];
      groups[date].push(event);
    });
    return groups;
  }, [filteredEvents]);

  const formatDay = (dateStr) => {
    const date = new Date(dateStr + 'T12:00:00Z');
    return date.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Ljubljana' });
  };

  if (loading) return (
    <div className="event-calendar space-y-4" role="status" aria-label={tr("Nalaganje dogodkov", "Loading events")}>
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-20 bg-brand-muted dark:bg-brand-charcoalLight rounded-xl animate-pulse" />
      ))}
    </div>
  );

  if (error) return (
    <div className="text-center py-12">
      <p className="text-brand-muted mb-4">{tr("Trenutno ni mogoče naložiti dogodkov.", "Events currently unavailable.")}</p>
      <button className="btn btn-secondary" onClick={() => window.location.reload()}>{tr("Poskusi znova", "Retry")}</button>
    </div>
  );

  if (!events.length) return (
    <p className="text-center text-brand-muted py-12">{tr("V koledarju še ni dogodkov.", "No events have been added to the calendar yet.")}</p>
  );

  return (
    <div className="event-calendar">
      {/* View Toggle */}
      <div className="flex flex-wrap gap-3 items-center justify-between mb-6">
        <div className="flex gap-2" role="tablist" aria-label={tr("Pogled koledarja", "Calendar view")}>
          {['day', 'week', 'month', 'list'].map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-fast ${
                view === v
                  ? 'bg-brand-accent text-brand-charcoal shadow-soft'
                  : 'bg-brand-muted/50 dark:bg-brand-mutedDark/50 text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper'
              }`}
            >
              {v === 'day' && tr("Dan", "Day")}{v === 'week' && tr("Teden", "Week")}
              {v === 'month' && tr("Mesec", "Month")}
              {v === 'list' && tr("Seznam", "List")}
            </button>
          ))}
        </div>
        <div hidden={view === "list"} className={view === "list" ? "hidden" : "flex items-center gap-2"}>
          <button
            onClick={() => setCurrentDate(d => { const n = new Date(d); if (view === "month") n.setUTCMonth(n.getUTCMonth() - 1, 1); else n.setUTCDate(n.getUTCDate() - (view === "week" ? 7 : 1)); return n; })}
            className="p-2 rounded-lg bg-brand-muted/50 dark:bg-brand-mutedDark/50 text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper transition-colors"
            aria-label={tr("Nazaj", "Previous")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <span className="text-sm font-medium text-brand-charcoal dark:text-brand-paper min-w-[150px] text-center">
            {view === 'list' ? tr("Vsi dogodki", "All events") : currentDate.toLocaleDateString(locale, { day: view === 'month' ? undefined : 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Ljubljana' })}
          </span>
          <button
            onClick={() => setCurrentDate(d => { const n = new Date(d); if (view === "month") n.setUTCMonth(n.getUTCMonth() + 1, 1); else n.setUTCDate(n.getUTCDate() + (view === "week" ? 7 : 1)); return n; })}
            className="p-2 rounded-lg bg-brand-muted/50 dark:bg-brand-mutedDark/50 text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper transition-colors"
            aria-label={tr("Naprej", "Next")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      {!filteredEvents.length && <p>{tr("Za izbrano obdobje ni dogodkov.", "No events for this period.")}</p>}
      {view === 'list' ? (
        <div className="space-y-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedByDay).map(([dateStr, dayEvents]) => (
            <div key={dateStr} className="animate-slide-up">
              <div className="flex items-center gap-3 mb-3 pb-2 border-b border-brand-border dark:border-brand-borderDark">
                <span className="text-lg font-semibold text-brand-charcoal dark:text-brand-paper">
                  {formatDay(dateStr)}
                </span>
                <span className="text-sm text-brand-muted">({dayEvents.length} dogodkov)</span>
              </div>
              <div className="space-y-2">
                {dayEvents.map((event) => (
                  <EventCard key={event.id} event={event} compact />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EventCard({ event, compact = false }) {
  const { locale, tr } = useLocale();
  const color = EVENT_COLORS[event.type] || EVENT_COLORS.other;
  const icon = EVENT_ICONS[event.type] || EVENT_ICONS.other;

  return (
    <article className={`event-card flex items-center gap-3 p-3 rounded-lg bg-brand-paper dark:bg-brand-charcoalLight border border-brand-border dark:border-brand-borderDark hover:border-brand-accent/30 hover:shadow-soft transition-all duration-fast ${compact ? 'py-2' : ''}`}>
      <span className={`event-icon w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0`} style={{ backgroundColor: `${color}15`, color }}>
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-brand-charcoal dark:text-brand-paper truncate">{event.title}</h4>
        <div className="flex items-center gap-3 mt-1 text-sm text-brand-muted">
          <time dateTime={event.start} className="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            {new Date(event.start).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Ljubljana' })}
          </time>
          {event.venue && (
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {event.venue}
            </span>
          )}
        </div>
      </div>
      {event.url && (
        <a href={event.url} target="_blank" rel="noopener noreferrer" className="underline px-2 py-2 text-sm">{tr("Podrobnosti", "Details")}</a>
      )}
    </article>
  );
}