import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ENQUIRY_OPTIONS } from '@/data/enquiryOptions';
import { validateEnquiryForm } from '@/lib/enquiryValidation';
import { sendEnquiryEmail } from '@/lib/sendEnquiryEmail';
import { cn } from '@/lib/utils';

const INITIAL_FORM = {
  name: '',
  whatsapp: '',
  email: '',
  enquiryType: '',
  requirement: '',
};

function FieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs text-red-400">{message}</p>;
}

export function EnquiryForm({
  variant = 'dark',
  defaultEnquiryType = '',
  onSuccess,
  idPrefix = 'enquiry',
  submitLabel = 'Submit Enquiry',
  className,
}) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    enquiryType: defaultEnquiryType,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  const isLight = variant === 'light';

  const inputClassName = cn(
    'w-full rounded-lg border px-4 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2',
    isLight
      ? 'border-light-border bg-white text-light-heading placeholder:text-light-muted/70 focus:border-accent-blue/50 focus:ring-accent-blue/15'
      : 'border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-accent-blue/50 focus:ring-accent-blue/20',
  );

  const labelClassName = cn(
    'mb-1.5 block text-sm font-medium',
    isLight ? 'text-light-heading' : 'text-white',
  );

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitError('');
  };

  const handleWhatsAppChange = (event) => {
    const value = event.target.value.replace(/[^\d+\s-]/g, '');
    updateField('whatsapp', value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateEnquiryForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setSubmitError('');

    try {
      await sendEnquiryEmail(form);
      setForm({ ...INITIAL_FORM, enquiryType: defaultEnquiryType });
      setErrors({});
      if (onSuccess) {
        onSuccess();
        setStatus('idle');
      } else {
        setStatus('success');
      }
    } catch (error) {
      setStatus('idle');
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      );
    }
  };

  if (status === 'success') {
    return (
      <div
        className={cn(
          'rounded-2xl border px-6 py-10 text-center',
          isLight
            ? 'border-emerald-200 bg-emerald-50/80'
            : 'border-emerald-400/30 bg-emerald-500/10',
          className,
        )}
      >
        <p className={cn('font-heading text-xl font-semibold', isLight ? 'text-light-heading' : 'text-white')}>
          Thank you!
        </p>
        <p className={cn('mt-2 text-sm', isLight ? 'text-light-muted' : 'text-emerald-200/90')}>
          Our team will contact you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-4', className)} noValidate>
      <div>
        <label htmlFor={`${idPrefix}-name`} className={labelClassName}>
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Enter your name"
          className={cn(inputClassName, errors.name && 'border-red-400/60')}
          autoComplete="name"
        />
        <FieldError message={errors.name} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-whatsapp`} className={labelClassName}>
          WhatsApp Number <span className="text-red-400">*</span>
        </label>
        <input
          id={`${idPrefix}-whatsapp`}
          type="tel"
          inputMode="tel"
          value={form.whatsapp}
          onChange={handleWhatsAppChange}
          placeholder="+91 XXXXX XXXXX"
          className={cn(inputClassName, errors.whatsapp && 'border-red-400/60')}
          autoComplete="tel"
        />
        <FieldError message={errors.whatsapp} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-email`} className={labelClassName}>
          Email Address <span className="text-red-400">*</span>
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="your@email.com"
          className={cn(inputClassName, errors.email && 'border-red-400/60')}
          autoComplete="email"
        />
        <FieldError message={errors.email} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-type`} className={labelClassName}>
          Enquiry For <span className="text-red-400">*</span>
        </label>
        <select
          id={`${idPrefix}-type`}
          value={form.enquiryType}
          onChange={(event) => updateField('enquiryType', event.target.value)}
          className={cn(
            inputClassName,
            'cursor-pointer appearance-none',
            !form.enquiryType && (isLight ? 'text-light-muted' : 'text-white/35'),
            errors.enquiryType && 'border-red-400/60',
            !isLight && 'bg-[#0b1220]',
          )}
        >
          <option value="" disabled>
            Select enquiry type
          </option>
          {ENQUIRY_OPTIONS.map((option) => (
            <option
              key={option}
              value={option}
              className={isLight ? 'bg-white text-light-heading' : 'bg-[#0b1220] text-white'}
            >
              {option}
            </option>
          ))}
        </select>
        <FieldError message={errors.enquiryType} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-requirement`} className={labelClassName}>
          Requirement Details <span className="text-red-400">*</span>
        </label>
        <textarea
          id={`${idPrefix}-requirement`}
          rows={6}
          value={form.requirement}
          onChange={(event) => updateField('requirement', event.target.value)}
          placeholder="Describe your requirement in detail..."
          className={cn(inputClassName, 'resize-none', errors.requirement && 'border-red-400/60')}
        />
        <FieldError message={errors.requirement} />
      </div>

      {submitError && (
        <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {submitError}
        </p>
      )}

      <Button type="submit" variant="gradient" size="lg" className="mt-2 w-full" disabled={status === 'loading'}>
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}