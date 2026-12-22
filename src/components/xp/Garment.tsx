import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { pad2, type RoomItem } from '@/constants/portfolio';

const Hanger = () => (
  <svg className="hanger" viewBox="0 0 340 74" fill="none" aria-hidden="true">
    <path
      d="M170 30C170 22 178 20 178 12 178 5 172 2 167 3 162 4 160 8 160 11"
      stroke="#CFC6B6"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M170 30 40 70H300Z" stroke="#CFC6B6" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

interface GarmentProps extends HTMLAttributes<HTMLElement> {
  item: RoomItem;
  index: number;
  children?: ReactNode;
}

/** One project "hanging on the rail": a hanger plus a coloured card. */
export function Garment({ item, index, children, style, ...rest }: GarmentProps) {
  const colours = { '--c1': item.c1, '--c2': item.c2, ...style } as CSSProperties;
  return (
    <article className="g" style={colours} {...rest}>
      <Hanger />
      <div className="body">
        <div className="meta">
          <span>
            {item.cat} · {item.when}
          </span>
          <span>{pad2(index + 1)}</span>
        </div>
        {item.photo && <div className="ph" role="img" aria-label="Portrait of Arpit" />}
        <h3>{item.title}</h3>
        <p className="d">{item.desc}</p>
        <div className="out">{item.out}</div>
        {item.tags.length > 0 && (
          <div className="tags">
            {item.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="foot">
          <span>{item.cta ?? 'View case study'}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
      {children}
    </article>
  );
}
