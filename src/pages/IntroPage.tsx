import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PERSONAL_INFO, RESUME_PREVIEW_PATH } from '@/constants';
import { AVAILABILITY, SECTIONS } from '@/constants/portfolio';
import { usePortfolioUI } from '@/context/portfolio-ui';
import { Badge, Headline, Proof, SUBLINE } from '@/components/xp/Shared';

const FRAGMENTS = [
  { text: 'RAG pipelines', style: { left: '9%', top: '22%', opacity: 0.55 } },
  { text: 'Neo4j × ChromaDB', style: { right: '8%', top: '20%', opacity: 0.4, animationDuration: '9s' } },
  { text: 'Next.js · Node', style: { left: '10%', top: '62%', opacity: 0.4, animationDuration: '8s' } },
  { text: 'NSUT × IIT Madras', style: { right: '9%', top: '60%', opacity: 0.55, animationDuration: '10s' } },
];

/** Landing screen: what I do, availability, a call to action, and the door into the room. */
export function IntroPage() {
  const navigate = useNavigate();
  const { openContact } = usePortfolioUI();
  const [going, setGoing] = useState(false);
  const timer = useRef<number>();

  useEffect(() => {
    document.title = `${PERSONAL_INFO.name} — Full-stack & AI engineer`;
    return () => window.clearTimeout(timer.current);
  }, []);

  const enter = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate('/room', { state: { fromIntro: true } });
      return;
    }
    setGoing(true);
    timer.current = window.setTimeout(() => navigate('/room', { state: { fromIntro: true } }), 1000);
  };

  return (
    <section className={`intro${going ? ' going' : ''}`} aria-label="Introduction">
      <div className="dust" />
      <div className="top">
        <Link className="logo" to="/" aria-label={`${PERSONAL_INFO.name}, home`}>
          AKS
        </Link>
        <nav aria-label="Sections">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => navigate('/work', { state: { scrollTo: s.id } })}>
              {s.label}
            </button>
          ))}
        </nav>
        <div className="acts">
          <a className="btn gho" href={RESUME_PREVIEW_PATH} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
          <button className="btn pri" onClick={() => openContact()}>
            Book a call
          </button>
        </div>
      </div>

      <div className="hero">
        <div className="portal" aria-hidden="true" />
        {FRAGMENTS.map((f) => (
          <span className="frag" style={f.style} key={f.text} aria-hidden="true">
            {f.text}
          </span>
        ))}
        <Badge>{AVAILABILITY.badge}</Badge>
        <p className="kicker">{PERSONAL_INFO.name} — full-stack &amp; AI engineer</p>
        <Headline />
        <p className="sub">{SUBLINE}</p>
        <div className="ctas">
          <button className="btn pri" onClick={() => openContact()}>
            Book a free 20-min call
          </button>
          <button className="btn gho" onClick={enter}>
            Step inside the portfolio →
          </button>
        </div>
        <Link className="skiplink" to="/work">
          or skip the tour — see all work on one page ↓
        </Link>
      </div>

      <Proof />

      <div className="stepping" aria-hidden="true">
        <p>Stepping inside.</p>
        <p>9 garments on the rail — my work, one at a time.</p>
      </div>
    </section>
  );
}
