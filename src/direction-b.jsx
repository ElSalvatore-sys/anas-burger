// Direction B — "Late-Night Poster"
(function () {
  const _B = window.BRAND;
  // Local override: darker, more burnt-orange amber for this direction only.
  const B = { ..._B, amber: '#B45309', amberDeep: '#92400E' };
  const P = window.PHOTOS;
  const M = window.MENU;
  const L = window.LOCATION;
  const PR = window.PRESS;
  const Photo = window.Photo;
  const Icon = window.Icon;

  const bStyles = {
    page: { width: '100%', minHeight: '100%', background: B.night, color: B.cream, fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, lineHeight: 1.5 },
    grotesk: { fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif" },
    display: { fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif", fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 0.9 },
    mono: { fontFamily: "'JetBrains Mono', ui-monospace, monospace", letterSpacing: 0 },
    tag: { display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 10px', border: `1px solid ${B.amber}`, color: B.amber, borderRadius: 100 },
  };

  function Ticker({ items, bg = B.amber, fg = B.night }) {
    const content = items.join('   /   ');
    return (
      <div style={{ background: bg, color: fg, overflow: 'hidden', borderTop: `1px solid ${B.night}`, borderBottom: `1px solid ${B.night}` }}>
        <div className="ticker-strip" style={{ padding: '14px 0', ...bStyles.grotesk, fontSize: 14, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} style={{ paddingRight: 40 }}>{content}</span>
          ))}
        </div>
      </div>
    );
  }

  function Nav() {
    // Map labels to anchor IDs of the sections below. Smooth-scrolled by animations.js.
    const navItems = [
      { label: 'Karte',     id: 'karte' },
      { label: 'Der Laden', id: 'laden' },
      { label: 'Stunden',   id: 'stunden' },
      { label: 'Kontakt',   id: 'kontakt' },
    ];
    return (
      <nav className="site-nav" style={{ position: 'relative', padding: '20px 56px', display: 'flex', alignItems: 'center', borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <a href="#top" className="nav-link" style={{ ...bStyles.display, fontSize: 22, letterSpacing: '-0.03em', color: B.cream, textDecoration: 'none' }}>
          ANA<span style={{ color: B.amber }}>.</span>
        </a>
        <div style={{ marginLeft: 48, display: 'flex', gap: 28, fontSize: 13, ...bStyles.grotesk, fontWeight: 500 }}>
          {navItems.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="nav-link" style={{ color: B.cream, textDecoration: 'none', opacity: 0.8 }}>{t.label}</a>
          ))}
        </div>
        {/* "Bestellen →" CTA intentionally removed — no live ordering yet. */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={bStyles.tag}>
            <span className="pulse-dot" style={{ width: 6, height: 6, background: B.amber, borderRadius: '50%', color: B.amber }}/>
            jetzt offen
          </span>
        </div>
      </nav>
    );
  }

  function Hero() {
    return (
      <section id="laden" style={{ position: 'relative', padding: '48px 56px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'center' }}>
          <div className="hero-stage">
            <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, marginBottom: 32, display: 'flex', gap: 18 }}>
              <span>EST. 2026</span><span>·</span><span>DARMSTADT-MITTE</span><span>·</span><span>HEINRICHSTR. 44</span>
            </div>
            <h1 style={{ ...bStyles.display, fontSize: 188, margin: 0, color: B.cream }}>
              SMASH<br/>
              <span style={{ color: B.amber }}>NIGHT.</span>
            </h1>
            <p style={{ marginTop: 32, maxWidth: 480, fontSize: 17, lineHeight: 1.55, color: 'rgba(245,230,211,0.75)' }}>
              260 Grad. 80 Gramm. 18 Sekunden Kontakt. Wir pressen dünn, wir rösten schwarz, wir reichen schnell. Halal, handgemacht, hoffentlich bevor's aus ist.
            </p>
            <div style={{ marginTop: 36, display: 'flex', gap: 12, alignItems: 'center' }}>
              <a
                href="https://www.lieferando.de/menu/anas-burger"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber"
                style={{ background: B.amber, color: B.night, padding: '18px 28px', ...bStyles.grotesk, fontSize: 15, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.02em', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                LIEFERANDO ÖFFNEN <Icon name="arrow" size={18}/>
              </a>
              <a href="#karte" className="nav-link" style={{ color: B.cream, padding: '18px 0', ...bStyles.grotesk, fontSize: 14, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 4 }}>
                oder runter scrollen zur Karte
              </a>
            </div>
          </div>
          <div style={{ position: 'relative' }} className="hero-photo">
            <Photo src={P.heroB} alt="Smash Burger Nahaufnahme" style={{ width: '100%', aspectRatio: '4/5', filter: 'contrast(1.05) saturate(0.95)' }} />
            <div style={{ position: 'absolute', bottom: -28, left: -28, background: B.amber, color: B.night, padding: '20px 24px', minWidth: 240 }}>
              <div style={{ ...bStyles.mono, fontSize: 10, letterSpacing: '0.12em' }}>NO. 001 · SIGNATURE</div>
              <div style={{ ...bStyles.display, fontSize: 32, marginTop: 6 }}>THE ANA</div>
              <div style={{ ...bStyles.mono, fontSize: 11, marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
                <span>2×80g · Cheddar</span><span>9,90 €</span>
              </div>
            </div>
            <div className="halal-chip" style={{ position: 'absolute', top: 20, right: -20, background: B.night, border: `1px solid ${B.amber}`, color: B.amber, padding: '10px 14px', ...bStyles.mono, fontSize: 11, letterSpacing: '0.1em' }}>
              HALAL · 100%
            </div>
          </div>
        </div>
      </section>
    );
  }

  function MetricsStrip() {
    // Each item has a numeric `n` for the count-up animation, a prefix/suffix
    // for unit characters, and a `static` flag for entries that don't animate
    // (the "35–50" range and the "4,5★" rating both contain non-numeric chars
    // that don't make sense to count).
    const items = [
      { n: 260, prefix: '',  suffix: '°',   v: 'Platten-Temp.' },
      { n: 80,  prefix: '',  suffix: ' g',  v: 'Kugel-Gewicht' },
      { n: 15,  prefix: '',  suffix: ' Min',v: 'Abholung' },
      { static: '35–50',                    v: 'Lieferung (Min.)' },
      { static: '4,5★',                     v: 'Lieferando (17 Bew.)' },
    ];
    return (
      <section className="reveal" style={{ padding: '32px 56px', borderTop: `1px solid rgba(245,230,211,0.12)`, borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {items.map((it, i) => (
          <div key={i} style={{ padding: '0 24px', borderLeft: i === 0 ? 'none' : `1px solid rgba(245,230,211,0.12)` }}>
            {it.static ? (
              <div style={{ ...bStyles.display, fontSize: 44, color: B.amber }}>{it.static}</div>
            ) : (
              <div
                style={{ ...bStyles.display, fontSize: 44, color: B.amber }}
                data-count-to={it.n}
                data-count-prefix={it.prefix}
                data-count-suffix={it.suffix}
              >
                {it.prefix}0{it.suffix}
              </div>
            )}
            <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{it.v}</div>
          </div>
        ))}
      </section>
    );
  }

  function SmashPoster() {
    return (
      <section id="karte" className="reveal" style={{ padding: '96px 56px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, letterSpacing: '0.12em' }}>DIE DREI</div>
            <h2 style={{ ...bStyles.display, fontSize: 104, margin: '8px 0 0' }}>
              DIE KERN<span style={{ color: B.amber }}>-</span>KARTE.
            </h2>
          </div>
          <div style={{ maxWidth: 340, fontSize: 14, color: 'rgba(245,230,211,0.7)' }}>
            Drei Burger. Das ist die Bühne. Alles andere ist Nebenrolle. Classic, Bacon-Avocado, oder mit Jalapeño & Pepper Jack.
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          {M.smash.items.map((it, i) => (
            <article key={it.name} className="burger-card" style={{ background: 'rgba(245,230,211,0.04)', border: `1px solid rgba(245,230,211,0.12)`, padding: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ overflow: 'hidden' }}>
                <Photo src={P[it.photo]} alt={it.name} className="card-photo" style={{ width: '100%', aspectRatio: '1/1', filter: 'contrast(1.08) saturate(0.9)' }}>
                  <div style={{ position: 'absolute', top: 16, left: 16, ...bStyles.mono, fontSize: 10, letterSpacing: '0.1em', color: B.amber }}>№ 00{i + 1}</div>
                  <div style={{ position: 'absolute', top: 16, right: 16, ...bStyles.tag, borderColor: it.tag === 'Veggie' ? B.cream : B.amber, color: it.tag === 'Veggie' ? B.cream : B.amber, background: 'rgba(14,11,8,0.5)' }}>
                    <Icon name={it.tag === 'Veggie' ? 'leaf' : it.tag === 'Hot' ? 'flame' : 'star'} size={12} />{it.tag}
                  </div>
                </Photo>
              </div>
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                <h3 style={{ ...bStyles.display, fontSize: 40, margin: 0 }}>{it.name.toUpperCase()}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(245,230,211,0.7)', lineHeight: 1.5 }}>{it.de}</p>
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingTop: 14, borderTop: `1px dashed rgba(245,230,211,0.2)` }}>
                  <span style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.1em' }}>PREIS</span>
                  <span style={{ ...bStyles.display, fontSize: 32, color: B.amber }}>{it.price}€</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function SideMenu() {
    const groups = [M.classics, M.beilagen, M.andere];
    return (
      <section className="reveal" style={{ padding: '72px 56px', background: 'rgba(245,230,211,0.03)', borderTop: `1px solid rgba(245,230,211,0.12)`, borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
          {groups.map((g) => (
            <div key={g.title}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>—— {g.title.toUpperCase()}</div>
              <h3 style={{ ...bStyles.display, fontSize: 28, margin: 0, marginBottom: 14 }}>{g.subtitle}</h3>
              <div style={{ marginTop: 16 }}>
                {g.items.map((it) => (
                  <div key={it.name} style={{ padding: '14px 0', borderTop: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '1fr auto', gap: 12 }}>
                    <div>
                      <div style={{ ...bStyles.grotesk, fontSize: 16, fontWeight: 600 }}>{it.name}</div>
                      <div style={{ fontSize: 12, color: 'rgba(245,230,211,0.55)', marginTop: 3 }}>{it.de}</div>
                    </div>
                    <div style={{ ...bStyles.mono, fontSize: 14, color: B.amber, alignSelf: 'start' }}>{it.price}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 56 }}>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>—— {M.drinks.title.toUpperCase()}</div>
          <h3 style={{ ...bStyles.display, fontSize: 28, margin: '0 0 20px' }}>{M.drinks.items.length} alkoholfreie Optionen.</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px 24px' }}>
            {M.drinks.items.map((it) => (
              <div key={it.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px dotted rgba(245,230,211,0.2)`, fontSize: 13 }}>
                <span>{it.name}</span>
                <span style={{ ...bStyles.mono, color: B.amber }}>{it.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function LocationHours() {
    // Real Google Maps embed (no API key needed via maps.google.com search embed).
    const mapsQuery = encodeURIComponent('Ana\'s Burger, Heinrichstra\u00dfe 44, 64283 Darmstadt');
    const mapsEmbed = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    const mapsLink  = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

    return (
      <section id="stunden" className="reveal" style={{ padding: '96px 56px', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 48, alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, letterSpacing: '0.12em' }}>BESUCH UNS</div>
          <h2 style={{ ...bStyles.display, fontSize: 64, margin: '8px 0 40px' }}>
            ANA<span style={{ color: B.amber }}>'S</span> BURGER.
          </h2>

          {/* contact rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderTop: `1px solid rgba(245,230,211,0.15)` }}>
            <div style={{ padding: '20px 0', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '120px 1fr', alignItems: 'baseline', gap: 16 }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.12em' }}>ADRESSE</div>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" style={{ ...bStyles.grotesk, fontSize: 22, fontWeight: 500, lineHeight: 1.3, color: B.cream, textDecoration: 'none' }}>
                {L.street}<br/>{L.city}
              </a>
            </div>
            <div style={{ padding: '20px 0', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '120px 1fr', alignItems: 'baseline', gap: 16 }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.12em' }}>TELEFON</div>
              <a href="tel:+4961511234567" style={{ ...bStyles.grotesk, fontSize: 22, fontWeight: 500, color: B.cream, textDecoration: 'none' }}>
                +49 6151 123 45 67
              </a>
            </div>

            {/* hours */}
            <div style={{ padding: '24px 0 4px' }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.12em', marginBottom: 14 }}>OEFFNUNGSZEITEN</div>
              {L.hours.map((h, i) => (
                <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i === 0 ? 'none' : `1px solid rgba(245,230,211,0.08)`, ...bStyles.grotesk, fontSize: 15, fontWeight: 500 }}>
                  <span>{h.day}</span>
                  <span style={{ ...bStyles.mono, color: B.amber }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Real Google Maps iframe — no API key required */}
        <div style={{ position: 'relative', minHeight: 580, background: '#e8e3da', overflow: 'hidden', border: `1px solid rgba(245,230,211,0.12)` }}>
          <iframe
            title="Ana's Burger — Heinrichstrasse 44, Darmstadt"
            src={mapsEmbed}
            width="100%"
            height="100%"
            style={{ position: 'absolute', inset: 0, border: 0, filter: 'grayscale(0.15) contrast(1.05)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          {/* Small amber chip in the corner, branded, opens directions in a new tab */}
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber"
            style={{
              position: 'absolute', top: 14, left: 14,
              background: B.amber, color: B.night,
              padding: '10px 14px',
              ...bStyles.grotesk, fontSize: 13, fontWeight: 700,
              textDecoration: 'none', letterSpacing: '0.02em',
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
            }}>
            ROUTE PLANEN →
          </a>
        </div>
      </section>
    );
  }

  function Footer() {
    return (
      <footer id="kontakt" className="reveal" style={{ padding: '48px 56px 32px', borderTop: `1px solid rgba(245,230,211,0.12)` }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 32 }}>
          <div>
            <div style={{ ...bStyles.display, fontSize: 56 }}>ANA<span style={{ color: B.amber }}>.</span></div>
            <div style={{ fontSize: 13, color: 'rgba(245,230,211,0.5)', marginTop: 12, maxWidth: 280 }}>Halal Smash Burger. Darmstadt-Mitte. Seit 2026.</div>
          </div>
          <div>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.1em', marginBottom: 10 }}>BESUCH</div>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>{L.street}<br/>{L.city}</div>
          </div>
          <div>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.1em', marginBottom: 10 }}>FOLGEN</div>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>@anadarmstadt<br/>Lieferando<br/>Google</div>
          </div>
          <div>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.1em', marginBottom: 10 }}>LEGAL</div>
            <div style={{ fontSize: 12, lineHeight: 1.8, color: 'rgba(245,230,211,0.55)' }}>Impressum<br/>Datenschutz<br/>AGB</div>
          </div>
        </div>
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid rgba(245,230,211,0.1)`, display: 'flex', justifyContent: 'space-between', ...bStyles.mono, fontSize: 10, color: 'rgba(245,230,211,0.4)', letterSpacing: '0.1em' }}>
          <span>© 2026 FA. ANA</span>
          <span>{L.ownerLine.toUpperCase()}</span>
        </div>
      </footer>
    );
  }

  window.DirectionB = function DirectionB() {
    return (
      <div id="top" style={bStyles.page}>
        <Nav />
        <Hero />
        <Ticker items={['smash night ★', 'halal 100%', 'neu in Darmstadt', 'abholung 15 min', '15 burger pro stunde', 'wir rösten schwarz']} />
        <MetricsStrip />
        <SmashPoster />
        <SideMenu />
        <LocationHours />
        <Ticker items={['heinrichstr. 44', 'darmstadt-mitte', '11:30 — 22:00', 'lieferando ★ 4,5', '@anadarmstadt']} bg={B.cream} fg={B.night} />
        <Footer />
      </div>
    );
  };
})();

