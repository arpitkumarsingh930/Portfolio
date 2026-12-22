import { useEffect, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PERSONAL_INFO, RESUME_PREVIEW_PATH } from '@/constants';
import { AVAILABILITY, PROCESS, ROOM_ITEMS, SECTIONS, SERVICES, TOOLKIT, pad2 } from '@/constants/portfolio';
import { usePortfolioUI } from '@/context/portfolio-ui';
import { Badge, Headline, Proof, SUBLINE } from '@/components/xp/Shared';

const LINKS = [
  { label: 'LinkedIn', url: PERSONAL_INFO.linkedin },
  { label: 'GitHub', url: PERSONAL_INFO.github },
  { label: 'LeetCode', url: PERSONAL_INFO.leetcode },
];

/** The "fast lane": everything a client needs on one scrollable page. */
export function WorkPage() {
  const { openCase, openContact } = usePortfolioUI();
  const location = useLocation();
  const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
  const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

  useEffect(() => {
    if (scrollTo) document.getElementById(scrollTo)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [scrollTo]);

  return (
    <main className="work" id="main">
      <header className="top">
        <Link className="logo" to="/" aria-label="Back to intro">
          AKS
        </Link>
        <nav aria-label="Sections">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: smooth() })}>
              {s.label}
            </button>
          ))}
        </nav>
        <div className="acts">
          <Link className="btn gho" to="/room" aria-label="Enter the room">
            ↺ <span className="txt">Enter the room</span>
          </Link>
          <button className="btn pri" onClick={() => openContact()}>
            Book a call
          </button>
        </div>
      </header>

      <section className="lhero">
        <div className="copy">
          <Badge>{AVAILABILITY.badge}</Badge>
          <p className="kicker">{PERSONAL_INFO.name} — full-stack &amp; AI engineer</p>
          <Headline />
          <p className="sub">{SUBLINE}</p>
          <div className="ctas">
            <button className="btn pri" onClick={() => openContact()}>
              Book a free 20-min call
            </button>
            <a className="btn gho" href={RESUME_PREVIEW_PATH} target="_blank" rel="noopener noreferrer">
              Résumé ↗
            </a>
          </div>
        </div>
        <figure className="portrait">
          <img src={PERSONAL_INFO.avatarUrl} alt={`${PERSONAL_INFO.name} in a black suit, adjusting his tie`} width={900} height={1042} />
          <figcaption>{AVAILABILITY.hours}</figcaption>
        </figure>
      </section>

      <Proof />

      <section className="band" id="services" aria-labelledby="svc-h">
        <div className="wrap">
          <p className="label">What I can build for you</p>
          <h2 className="h2" id="svc-h">
            Three ways I usually help.
          </h2>
          <div className="svc">
            {SERVICES.map((s) => (
              <article key={s.title} style={{ '--c': s.tint } as CSSProperties}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <small>
                  <b>{s.time}</b>
                  {s.proof}
                </small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="work-list" aria-labelledby="work-h">
        <div className="wrap">
          <p className="label">Selected work</p>
          <h2 className="h2" id="work-h">
            Built, shipped, measured.
          </h2>
          <div className="wgrid">
            {ROOM_ITEMS.map((it, i) =>
              it.photo ? null : (
                <button
                  className="wcard"
                  key={it.id}
                  style={{ '--c': it.c1 } as CSSProperties}
                  onClick={() => openCase(i)}
                  aria-label={`${it.title}: ${it.out}. Open case study`}
                >
                  <i />
                  <div>
                    <small>
                      {it.cat.toUpperCase()} · {it.when.toUpperCase()}
                    </small>
                    <h3>{it.title}</h3>
                    <em>● {it.out}</em>
                    <span>
                      {it.tags.join(' · ')}
                      <b>Case study →</b>
                    </span>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      <section className="band" id="process" aria-labelledby="proc-h">
        <div className="wrap">
          <p className="label">How working with me looks</p>
          <h2 className="h2" id="proc-h">
            No surprises. You see progress every week.
          </h2>
          <div className="proc">
            {PROCESS.map((p, k) => (
              <div key={p.title}>
                <p className="label">{pad2(k + 1)}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="about" aria-labelledby="about-h">
        <div className="wrap">
          <p className="label">About</p>
          <div className="about">
            <div>
              <h3 id="about-h">Engineer first. Student of two degrees. Builder always.</h3>
              <p className="para">
                I’m pursuing a B.Tech at NSUT and a BS in Data Science at IIT Madras at the same time — so I’m used to
                shipping on deadlines. I care about the unglamorous parts that make software last: data consistency,
                edge cases, and code your next developer can read.
              </p>
            </div>
            <div className="tools">
              {TOOLKIT.map((t) => (
                <div key={t.group}>
                  <b>{t.group.toUpperCase()}</b>
                  <span>{t.list}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band final" id="contact" aria-labelledby="final-h">
        <Badge>{AVAILABILITY.short}</Badge>
        <h2 id="final-h">Have a project in mind?</h2>
        <p className="it">Tell me what you’re building. {AVAILABILITY.reply}</p>
        <div className="row">
          <button className="btn pri" onClick={() => openContact()}>
            Book a free 20-min call
          </button>
          <a className="btn gho" href={`mailto:${PERSONAL_INFO.email}`}>
            {PERSONAL_INFO.email}
          </a>
        </div>
        <div className="links">
          {LINKS.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">
              {l.label.toUpperCase()} ↗
            </a>
          ))}
          <a href={RESUME_PREVIEW_PATH} target="_blank" rel="noopener noreferrer">
            RÉSUMÉ ↗
          </a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}</span>
        <Link to="/room">Prefer the experience? Enter the room ↺</Link>
      </footer>
    </main>
  );
}
