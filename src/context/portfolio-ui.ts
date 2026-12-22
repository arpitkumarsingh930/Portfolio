import { createContext, useContext } from 'react';

export interface PortfolioUI {
  /** Open the case study for ROOM_ITEMS[index]. */
  openCase: (index: number) => void;
  /** Open the contact form; `topic` pre-fills the message (e.g. a project name). */
  openContact: (topic?: string) => void;
}

export const PortfolioUIContext = createContext<PortfolioUI | null>(null);

export function usePortfolioUI(): PortfolioUI {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) throw new Error('usePortfolioUI must be used inside <PortfolioUIProvider>');
  return ctx;
}
