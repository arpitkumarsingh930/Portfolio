import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { PortfolioUIContext } from '@/context/portfolio-ui';
import { ROOM_ITEMS } from '@/constants/portfolio';
import { Modal } from './Modal';
import { CaseStudy } from './CaseStudy';
import { ContactForm } from './ContactForm';

/** Holds the two app-wide dialogs (case study, contact form) and exposes openers. */
export function PortfolioUIProvider({ children }: { children: ReactNode }) {
  const [caseIndex, setCaseIndex] = useState<number | null>(null);
  const [contact, setContact] = useState<{ open: boolean; topic?: string; key: number }>({ open: false, key: 0 });

  const openCase = useCallback((i: number) => setCaseIndex(i), []);
  const openContact = useCallback(
    (topic?: string) => setContact((c) => ({ open: true, topic, key: c.key + 1 })),
    []
  );
  const value = useMemo(() => ({ openCase, openContact }), [openCase, openContact]);

  return (
    <PortfolioUIContext.Provider value={value}>
      {children}
      <Modal open={caseIndex !== null} onClose={() => setCaseIndex(null)} labelledBy="caseTitle">
        {caseIndex !== null && (
          <CaseStudy
            key={caseIndex}
            index={caseIndex}
            onClose={() => setCaseIndex(null)}
            onNext={() => {
              setCaseIndex((caseIndex + 1) % ROOM_ITEMS.length);
              document.querySelector('dialog[open]')?.scrollTo(0, 0);
            }}
            onContact={openContact}
          />
        )}
      </Modal>
      <Modal open={contact.open} onClose={() => setContact((c) => ({ ...c, open: false }))} labelledBy="ctTitle">
        <ContactForm key={contact.key} topic={contact.topic} onDone={() => setContact((c) => ({ ...c, open: false }))} />
      </Modal>
    </PortfolioUIContext.Provider>
  );
}
