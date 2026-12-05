import { useEffect, useMemo, useState } from "react";

const dateLabel = value => new Intl.DateTimeFormat("sl-SI", { day:"numeric", month:"short", timeZone:"Europe/Ljubljana" }).format(new Date(value));
const timeLabel = value => new Intl.DateTimeFormat("sl-SI", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Ljubljana" }).format(new Date(value));
const dayKey = value => new Intl.DateTimeFormat("en-CA", { year:"numeric", month:"2-digit", day:"2-digit", timeZone:"Europe/Ljubljana" }).format(new Date(value));
const isLongRunning = e => Number.isFinite(Date.parse(e?.startAt || "")) && Number.isFinite(Date.parse(e?.endAt || "")) && Date.parse(e.endAt) - Date.parse(e.startAt) > 48 * 60 * 60 * 1000;
const safeLink = value => { try { const u = new URL(value); return u.protocol === "https:" || u.protocol === "http:" ? u.href : null; } catch { return null; } };

export default function LivePulse() {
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
  const upcoming = items.filter(e => !isLongRunning(e) && Date.parse(e.startAt) >= Date.now());
  const selected = [...upcoming, ...items.filter(e => isLongRunning(e) && Date.parse(e.endAt) >= Date.now())].slice(0,3);
  const calendarUrl = `${import.meta.env.BASE_URL || "/"}?view=dogodki`;
  const days = Array.from({length:7}, (_,i) => { const d = new Date(); d.setDate(d.getDate()+i); return d; });
  return (
    <section className="bl-events-preview" id="events-today" aria-labelledby="bl-events-heading">
      <div className="bl-events-top">
        <div><p className="bl-events-kicker">KULTURA / GLASBA / NOČNO ŽIVLJENJE</p><h2 id="bl-events-heading">Kam ta teden?</h2></div>
        <a className="bl-calendar-link" href={calendarUrl}>Odpri koledar <span aria-hidden="true">→</span></a>
      </div>
      <div className="bl-week-strip" aria-label="Naslednjih sedem dni">
        {days.map(d => {
          const key = dayKey(d);
          const count = items.filter(e => dayKey(e.startAt) === key).length;
          return <a key={key} href={calendarUrl + "&date=" + encodeURIComponent(key)} aria-label={dateLabel(d) + ", " + count + " začetkov dogodkov"} className={count ? "has-events" : ""}><span>{d.toLocaleDateString("sl-SI",{weekday:"short",timeZone:"Europe/Ljubljana"})}</span><strong>{new Intl.DateTimeFormat("sl-SI",{day:"numeric",timeZone:"Europe/Ljubljana"}).format(d)}</strong><small>{count ? count + " dogod." : "–"}</small></a>;
        })}
      </div>
      <div className="bl-event-preview-grid">
        {selected.map(e => <article key={e.id || e.url} className="bl-event-preview-card"><div className="bl-event-date">{Date.parse(e.startAt) < Date.now() ? "V teku · do " + dateLabel(e.endAt || e.startAt) : dateLabel(e.startAt) + " · " + timeLabel(e.startAt)}</div><h3><a href={safeLink(e.url)} target="_blank" rel="noopener noreferrer">{e.title}</a></h3><p>{e.place || e.source || "Slovenija"}</p><a className="bl-event-source" href={safeLink(e.url)} target="_blank" rel="noopener noreferrer">Organizator ↗</a></article>)}
        {!selected.length && <p role="status">{feed.status === "loading" ? "Nalaganje dogodkov …" : feed.status === "unavailable" ? "Dogodki trenutno niso dosegljivi." : "Trenutno ni prihajajočih dogodkov v zbirki."}</p>}
      </div>
      {feed.status === "partial" && <p className="bl-events-note">Koledar je delno osvežen. Pred obiskom preverite program pri organizatorju.</p>}
    </section>
  );
}
