"use client";

import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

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

export default function EventCalendar() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [view, setView] = useState('week'); // 'week', 'month', 'list'
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch('/events-feed.json', { cache: 'no-store' });
        if (!response.ok) throw new Error('Failed to load events');
        const data = await response.json();
        setEvents(data.items || []);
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

    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + (view === 'month' ? 28 : 6));
    endOfWeek.setHours(23, 59, 59, 999);

    return events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate >= startOfWeek && eventDate <= endOfWeek;
    }).sort((a, b) => new Date(a.start) - new Date(b.start));
  }, [events, view, currentDate]);

  const groupedByDay = useMemo(() => {
    const groups = {};
    filteredEvents.forEach(event => {
      const date = new Date(event.start).toDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(event);
    });
    return groups;
  }, [filteredEvents]);

  const formatDay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('sl-SI', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) return (
    <div className="event-calendar space-y-4" role="status" aria-label="Loading events">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-20 bg-brand-muted dark:bg-brand-charcoalLight rounded-xl animate-pulse" />
      ))}
    </div>
  );

  if (error) return (
    <div className="text-center py-12">
      <p className="text-brand-muted mb-4">Events currently unavailable.</p>
      <button className="btn btn-secondary" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );

  if (!events.length) return (
    <p className="text-center text-brand-muted py-12">No events found.</p>
  );

  return (
    <div className="event-calendar">
      {/* View Toggle */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2" role="tablist" aria-label="Calendar view">
          {['week', 'month', 'list'].map((v) => (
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
              {v === 'week' && 'Teden'}
              {v === 'month' && 'Mesec'}
              {v === 'list' && 'Seznam'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentDate(d => new Date(d.setDate(d.getDate() - (view === 'month' ? 28 : 7))))}
            className="p-2 rounded-lg bg-brand-muted/50 dark:bg-brand-mutedDark/50 text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper transition-colors"
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <span className="text-sm font-medium text-brand-charcoal dark:text-brand-paper min-w-[150px] text-center">
            {view === 'list' ? 'Vsi dogodki' : currentDate.toLocaleDateString('sl-SI', { month: 'long', year: 'numeric' })}
          </span>
          <button
            onClick={() => setCurrentDate(d => new Date(d.setDate(d.getDate() + (view === 'month' ? 28 : 7))))}
            className="p-2 rounded-lg bg-brand-muted/50 dark:bg-brand-mutedDark/50 text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper transition-colors"
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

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
            {new Date(event.start).toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' })}
          </time>
          {event.venue && (
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {event.venue}
            </span>
          )}
        </div>
      </div>
      {event.url && !compact && (
        <a href={event.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-3 py-1.5 text-xs">Podrobnosti</a>
      )}
    </article>
  );
}