import { createContext, useCallback, useMemo, useState } from 'react';
import { EnquiryModal } from '@/components/ui/EnquiryModal';

const EnquiryModalContext = createContext(null);

export function EnquiryModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [enquiryTypePreset, setEnquiryTypePreset] = useState('');

  const openModal = useCallback((options) => {
    setEnquiryTypePreset(options?.enquiryType ?? '');
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => setEnquiryTypePreset(''), 300);
  }, []);

  const value = useMemo(
    () => ({ isOpen, openModal, closeModal, enquiryTypePreset }),
    [isOpen, openModal, closeModal, enquiryTypePreset],
  );

  return (
    <EnquiryModalContext.Provider value={value}>
      {children}
      <EnquiryModal />
    </EnquiryModalContext.Provider>
  );
}

export { EnquiryModalContext };