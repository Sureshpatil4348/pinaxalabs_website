'use client';

import { createContext, useContext, useState } from 'react';
import EarlyAccessModal from './EarlyAccessModal';

const ModalCtx = createContext({ open: () => {} });

export function ModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ModalCtx.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      <EarlyAccessModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </ModalCtx.Provider>
  );
}

export function useModal() {
  return useContext(ModalCtx);
}
