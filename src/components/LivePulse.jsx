import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/i18n/Locale";

const dateLabel = (value, locale) => new Intl.DateTimeFormat(locale, { day:"numeric", month:"short", timeZone:"Europe/Ljubljana" }).format(new Date(value));
const timeLabel = (value, locale) => new Intl.DateTimeFormat(locale, { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Ljubljana" }).format(new Date(value));
const dayKey = value => new Intl.DateTimeFormat("en-CA", { year:"numeric", month:"2-digit", day:"2-digit", timeZone:"Europe/Ljubljana" }).format(new Date(value));
const safeLink = value => { try { const u = new URL(value); return u.protocol === "https:" || u.protocol === "http:" ? u.href : null; } catch { return null; } };

export default function LivePulse() {
  const { language, locale, tr, href, category } = useLocale();
  const [feed, setFeed] = useState({ items:[], status:"loading" });
  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL || "/"}events-feed.json`, { cache:"no-cache" })
      .then(response => { if (!response.ok) throw new Error("Events unavailable"); return response.json(); })
      .then(data => { if (active) setFeed({ ...data, status:data.status || "ok" }); })
      .catch(() => { if (active) setFeed({ items:[], status:"unavailable" }); });
    return () => { active = false; };
  }, []);
  const items = useMemo(() => {
    const now = Date.now();
    return (Array.isArray(feed.items) ? feed.items : [])
      .filter(e => e?.title && safeLink(e.url) && e.status !== "cancelled" && e.status !== "canceled" && Number.isFinite(Date.parse(e.startAt)) && Date.parse(e.endAt || e.startAt) >= now)
      .sort((a,b) => Math.max(now, Date.parse(a.startAt)) - Math.max(now, Date.parse(b.startAt)));
  }, [feed.items]);
  const upcoming = items.filter(e => Date.parse(e.startAt) >= Date.now());
  const selected = [...upcoming, ...items.filter(e => Date.parse(e.startAt) < Date.now())].slice(0,3);
  const calendarUrl = href(`${import.meta.env.BASE_URL || "/"}?view=dogodki`);
  const days = Array.from({length:7}, (_,i) => { const d = new Date(); d.setDate(d.getDate()+i); return d; });
  return (
    <section className="bl-events-preview" id="events-today" aria-labelledby="bl-events-heading">
      <div className="bl-events-top">
        <div><p className="bl-events-kicker">{tr("KOLEDAR DOGODKOV", "EVENTS CALENDAR")}</p><h2 id="bl-events-heading">{tr("Prihajajoči dogodki", "Upcoming events")}</h2></div>
        <a className="bl-calendar-link" href={calendarUrl}>{tr("Odpri koledar", "Open calendar")} <span aria-hidden="true">→</span></a>
      </div>
      <div className="bl-week-strip" aria-label={tr("Naslednjih sedem dni", "The next seven days")}>
        {days.map(d => {
          const key = dayKey(d);
          const count = items.filter(e => dayKey(e.startAt) === key).length;
          return <a key={key} href={calendarUrl + "&date=" + encodeURIComponent(key)} aria-label={dateLabel(d, locale) + ", " + count + " " + tr("začetkov dogodkov", "event starts")} className={count ? "has-events" : ""}><span>{d.toLocaleDateString(locale,{weekday:"short",timeZone:"Europe/Ljubljana"})}</span><strong>{new Intl.DateTimeFormat(locale,{day:"numeric",timeZone:"Europe/Ljubljana"}).format(d)}</strong><small>{count ? count + " " + tr("dogod.", "events") : "–"}</small></a>;
        })}
      </div>
      <div className="bl-event-preview-grid">
        {selected.map(e => <article key={e.id || e.url} className="bl-event-preview-card"><div className="bl-event-date">{Date.parse(e.startAt) < Date.now() ? tr("V teku · do ", "Ongoing · until ") + dateLabel(e.endAt || e.startAt, locale) : dateLabel(e.startAt, locale) + " · " + timeLabel(e.startAt, locale)}</div><h3><a href={safeLink(e.url)} target="_blank" rel="noopener noreferrer">{e.title}</a></h3><p>{e.place || e.source || tr("Slovenija", "Slovenia")}</p></article>)}
        {!selected.length && <p role="status">{feed.status === "loading" ? tr("Nalaganje dogodkov …", "Loading events…") : feed.status === "unavailable" ? tr("Dogodki trenutno niso dosegljivi.", "Events are temporarily unavailable.") : tr("Trenutno ni prihajajočih dogodkov v zbirki.", "No upcoming events in the calendar.")}</p>}
      </div>
      {feed.status === "partial" && <p className="bl-events-note">{tr("Koledar je delno osvežen. Pred obiskom preverite program pri organizatorju.", "The calendar is only partially up to date. Check with the organiser before attending.")}</p>}
    </section>
  );
}
