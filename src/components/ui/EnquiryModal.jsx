import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { useEnquiryModal } from '@/hooks/useEnquiryModal';

function SuccessToast({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed left-1/2 top-6 z-[200] w-[min(92vw,24rem)] -translate-x-1/2 rounded-xl border border-emerald-400/30 bg-[#0d1f18] px-5 py-4 text-center shadow-xl shadow-black/40"
          role="status"
          aria-live="polite"
        >
          <p className="font-heading text-base font-semibold text-white">Thank you.</p>
          <p className="mt-1 text-sm text-emerald-200/90">Our team will contact you soon.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function EnquiryModal() {
  const { isOpen, closeModal, enquiryTypePreset } = useEnquiryModal();
  const [showToast, setShowToast] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const handleClose = useCallback(() => {
    closeModal();
    window.setTimeout(() => setFormKey((key) => key + 1), 300);
  }, [closeModal]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleClose, isOpen]);

  useEffect(() => {
    if (isOpen) setFormKey((key) => key + 1);
  }, [isOpen, enquiryTypePreset]);

  const handleSuccess = () => {
    setShowToast(true);
    window.setTimeout(() => {
      setShowToast(false);
      handleClose();
    }, 2200);
  };

  return (
    <>
      <SuccessToast visible={showToast} />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
          >
            <button
              type="button"
              aria-label="Close enquiry form"
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={handleClose}
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[min(92vh,820px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl shadow-black/50"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleClose}
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="custom-scrollbar overflow-y-auto px-6 pb-6 pt-8 sm:px-8 sm:pb-8">
                <div className="pr-8">
                  <h2
                    id="enquiry-modal-title"
                    className="font-heading text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]"
                  >
                    Let&apos;s Discuss Your Requirement
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    Tell us about your project and our experts will get back to you shortly.
                  </p>
                </div>

                <EnquiryForm
                  key={formKey}
                  variant="dark"
                  defaultEnquiryType={enquiryTypePreset}
                  onSuccess={handleSuccess}
                  idPrefix="modal-enquiry"
                  className="mt-6"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}