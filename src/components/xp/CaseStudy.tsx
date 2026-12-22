import { PERSONAL_INFO, RESUME_PREVIEW_PATH } from '@/constants';
import { PROCESS, ROOM_ITEMS, pad2 } from '@/constants/portfolio';
import { Garment } from './Garment';

interface Props {
  index: number;
  onClose: () => void;
  onNext: () => void;
  onContact: (topic?: string) => void;
}

export function CaseStudy({ index, onClose, onNext, onContact }: Props) {
  const it = ROOM_ITEMS[index];
  const next = ROOM_ITEMS[(index + 1) % ROOM_ITEMS.length];
  const total = pad2(ROOM_ITEMS.length);

  return (
    <div className="case">
      <div className="closer">
        <button className="btn gho" onClick={onClose} autoFocus>
          ← Hang it back <span className="mono dim">Esc</span>
        </button>
        <button className="btn pri" onClick={() => onContact()}>
          Book a call
        </button>
      </div>

      <div className="pic">
        <Garment item={it} index={index} aria-hidden="true" />
      </div>

      <div className="story">
        <p className="label">
          {pad2(index + 1)} / {total} · {it.cat} · {it.when}
        </p>
        <h2 id="caseTitle">{it.title}</h2>
        <div className="fit">
          <b>GOOD FIT IF YOU NEED</b>
          <span>{it.fit}</span>
        </div>

        {it.photo ? (
          <>
            <p className="problem">{it.lede}</p>
            <p className="para">
              I care about the unglamorous parts that make software last — data consistency, edge cases, and code your
              next developer can read. I work best with founders and small teams who want a hands-on builder, not a
              ticket-taker.
            </p>
            <p className="label dimlabel">How I work with clients</p>
            <div className="steps">
              {PROCESS.map((p, k) => (
                <div key={p.title}>
                  <small>{pad2(k + 1)}</small>
                  {p.title}
                </div>
              ))}
            </div>
            <p className="label dimlabel">Education</p>
            <p className="para">
              B.Tech, Mechanical Engineering — NSUT, New Delhi · 2023–2027
              <br />
              BS, Data Science &amp; Applications — IIT Madras · 2024–2027
            </p>
            <div className="row start">
              <button className="btn pri" onClick={() => onContact()}>
                Book a free 20-min call
              </button>
              <a className="btn gho" href={RESUME_PREVIEW_PATH} target="_blank" rel="noopener noreferrer">
                Résumé ↗
              </a>
            </div>
          </>
        ) : (
          <>
            <p className="label dimlabel">The problem</p>
            <p className="problem">{it.problem}</p>
            <p className="label dimlabel">What I built</p>
            <ul className="built">
              {it.points?.map((p, k) => (
                <li key={k} data-n={pad2(k + 1)}>
                  {p}
                </li>
              ))}
            </ul>
            <p className="label dimlabel">The result</p>
            <div className="result">{it.result}</div>
            <div className="chips">
              {it.stack?.map((s) => (
                <span className="tag" key={s} style={{ background: it.c1 }}>
                  {s}
                </span>
              ))}
            </div>
            <div className="row start">
              <button className="btn pri" onClick={() => onContact(it.title)}>
                Book a call about a project like this
              </button>
              {it.link && (
                <a className="btn gho" href={it.link.url} target="_blank" rel="noopener noreferrer">
                  {it.link.label} ↗
                </a>
              )}
            </div>
          </>
        )}

        <button className="next" onClick={onNext}>
          <span>NEXT ON THE RAIL</span>
          <b>{next.title}</b>
          <span aria-hidden="true">→</span>
        </button>
        <p className="small">
          Questions? <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
        </p>
      </div>
    </div>
  );
}
