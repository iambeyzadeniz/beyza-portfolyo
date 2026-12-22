import { Component, lazy, Suspense, useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { content, name, type Content, type IconName, type Lang, type RoomContent } from "./content";
import { Icon } from "./Icon";
import { reducedMotion } from "./motion";
import { heroAccent, roomColors } from "./theme";
import { useScrollPosition } from "./useScrollPosition";
import { useSettle } from "./useSettle";

const Scene = lazy(() => import("./house/Scene"));

/** WebGL açılamazsa 3D sahne düşer, yazılar okunmaya devam eder. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function goTo(section: number) {
  document
    .querySelectorAll("[data-section]")
    [section]?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}

function initialLang(): Lang {
  const saved = localStorage.getItem("lang");
  if (saved === "tr" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
}

const tint = (color: string) => ({ "--accent": color }) as CSSProperties;

function LanguageSwitch({ lang, label, onChange }: { lang: Lang; label: string; onChange: (lang: Lang) => void }) {
  return (
    <div className="lang glass" role="group" aria-label={label} data-lang={lang}>
      {(["tr", "en"] as const).map((code) => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code} aria-label={code === "tr" ? "Türkçe" : "English"} onClick={() => onChange(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Dock({ t, active }: { t: Content; active: number }) {
  const items: { icon: IconName; label: string; color: string }[] = [
    { icon: "home", label: t.home, color: "#8593a3" },
    ...t.rooms.map((room, i) => ({ icon: room.icon, label: room.heading, color: roomColors[i].side })),
  ];
  return (
    <nav className="dock glass" aria-label={t.a11y.rooms}>
      {items.map((item, i) => (
        <button key={i} type="button" className="dock__item" style={tint(item.color)} aria-label={item.label} aria-current={active === i ? "true" : undefined} onClick={() => goTo(i)}>
          <span className="dock__tile"><Icon name={item.icon} /></span>
          <span className="dock__tip" aria-hidden="true">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

function RoomSection({ room, index, active, back }: { room: RoomContent; index: number; active: boolean; back: string }) {
  return (
    <section id={room.id} data-section className="section" data-side={index % 2 ? "right" : "left"} data-active={active} onFocus={() => !active && goTo(index + 1)} aria-labelledby={`${room.id}-title`} style={tint(roomColors[index].accent)}>
      <div className="panel">
        <h2 id={`${room.id}-title`}>{room.heading}</h2>
        <p className="panel__place">{room.place}</p>
        <p className="panel__text">{room.text}</p>

        {room.facts && (
          <dl className="card facts">
            {room.facts.map((fact) => (
              <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
        )}

        {room.tags && (
          <div className="card tags">
            {room.tags.map((group) => (
              <div key={group.label}>
                <h3>{group.label}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        )}

        {room.entries && (
          <div className="card entries">
            {room.entries.map((entry, i) => {
              const head = (
                <>
                  <span className="entry__title">{entry.title}</span>
                  <span className="entry__meta">{entry.meta}</span>
                  <span className="entry__subtitle">{entry.subtitle}</span>
                </>
              );
              if (entry.points) {
                return (
                  <details key={entry.title} name={room.id} open={i === 0} className="entry">
                    <summary className="entry__head">{head}</summary>
                    <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  </details>
                );
              }
              const body = (
                <>
                  <span className="entry__head">{head}</span>
                  {entry.text && <span className="entry__text">{entry.text}</span>}
                </>
              );
              return entry.href
                ? <a key={entry.title} className="entry entry--link" href={entry.href} target="_blank" rel="noreferrer">{body}</a>
                : <div key={entry.title} className="entry">{body}</div>;
            })}
          </div>
        )}

        {room.links && (
          <>
            <div className="contacts">
              {room.links.map((link) => (
                <a key={link.icon} className="contact" href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  <span className="contact__tile"><Icon name={link.icon} /></span>
                  <span className="contact__label">{link.label}</span>
                  <span className="contact__value">{link.value}</span>
                </a>
              ))}
            </div>
            <button type="button" className="text-button" onClick={() => goTo(0)}>{back}</button>
          </>
        )}
      </div>
    </section>
  );
}

export function App() {
  const { active, visible } = useScrollPosition();
  useSettle(goTo);
  const [lang, setLang] = useState(initialLang);
  const select = useCallback((i: number) => goTo(i + 1), []);
  const t = content[lang];

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
  }, [lang, t]);

  return (
    <>
      <div className="scene" aria-hidden="true">
        <SceneBoundary>
          <Suspense fallback={null}><Scene onSelect={select} /></Suspense>
        </SceneBoundary>
      </div>
      <LanguageSwitch lang={lang} label={t.a11y.language} onChange={setLang} />
      <main>
        <section data-section className="section section--hero" data-active={visible === 0} onFocus={() => visible !== 0 && goTo(0)} style={tint(heroAccent)}>
          <div className="panel">
            <h1>{name}</h1>
            <p className="panel__place">{t.role}</p>
            {t.intro.map((paragraph) => <p key={paragraph} className="panel__text">{paragraph}</p>)}
            <button type="button" className="enter" onClick={() => goTo(1)}>
              <span className="enter__frame" aria-hidden="true"><span className="enter__door" /></span>
              {t.enter}
            </button>
          </div>
        </section>
        {t.rooms.map((room, i) => <RoomSection key={room.id} room={room} index={i} active={visible === i + 1} back={t.back} />)}
      </main>
      <Dock t={t} active={active} />
    </>
  );
}
