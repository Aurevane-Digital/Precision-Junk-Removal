import { ChangeEvent, DragEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, Phone, X } from 'lucide-react';
import { BRAND, QUOTE_SERVICE_OPTIONS, QuoteServiceOption } from '../data/siteData';

interface UploadedPhoto {
  id: string;
  name: string;
  previewUrl: string;
}

interface QuoteSectionProps {
  selectedService: QuoteServiceOption;
  onServiceChange: (service: QuoteServiceOption) => void;
  prefillCity: string;
  onClearPrefillCity: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

export function QuoteSection({
  selectedService,
  onServiceChange,
  prefillCity,
  onClearPrefillCity,
}: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    service: QuoteServiceOption;
    photoCount: number;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!prefillCity) return;
    setDetails((prev) => {
      if (prev.toLowerCase().includes(prefillCity.toLowerCase())) return prev;
      return prev.trim()
        ? `${prev.trim()} (City: ${prefillCity})`
        : `Pickup in ${prefillCity}, AR — `;
    });
    onClearPrefillCity();
  }, [prefillCity, onClearPrefillCity]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const incoming: UploadedPhoto[] = [];
    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      incoming.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        previewUrl: URL.createObjectURL(file),
      });
    });
    if (incoming.length > 0) {
      setPhotos((prev) => [...prev, ...incoming].slice(0, 6));
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedData({
      name: trimmedName,
      phone: phone.trim(),
      service: selectedService,
      photoCount: photos.length,
    });
  };

  const resetForm = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setName('');
    setPhone('');
    setDetails('');
    setPhotos([]);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      id="quote-form"
      className="relative bg-[#0B0B0D] text-[#FAFAFA] py-16 sm:py-24 border-b border-[#27272A] overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.14),transparent_55%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Clean modern white quote card */}
        <div
          data-motion="slide-left"
          className="lg:col-span-6 bg-[#FFFFFF] text-[#111113] rounded-[10px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-white/10"
        >
          <div className="px-6 sm:px-8 pt-6 sm:pt-7 pb-5 border-b border-[#E4E4E7]">
            <h2 className="font-body text-[22px] leading-[28px] font-semibold tracking-[-0.02em] text-[#111113]">
              Get a free quote
            </h2>
            <p className="font-body text-[14px] leading-[20px] text-[#52525B] mt-1">
              Send a photo or tell us what needs to go. We respond fast with upfront pricing.
            </p>
          </div>

          {submittedData ? (
            <div className="p-6 sm:p-8 flex flex-col items-center text-center gap-4">
              <CheckCircle2 className="w-11 h-11 text-[#16A34A]" aria-hidden="true" />
              <h3 className="font-body text-[20px] font-semibold tracking-[-0.015em] text-[#111113]">
                Quote request received
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-[#52525B] max-w-md">
                Thanks, <strong className="text-[#111113] font-semibold">{submittedData.name}</strong>.
                We got your{' '}
                <strong className="text-[#111113] font-semibold">{submittedData.service}</strong>{' '}
                request
                {submittedData.photoCount > 0
                  ? ` with ${submittedData.photoCount} photo${submittedData.photoCount === 1 ? '' : 's'}`
                  : ''}{' '}
                and will reach out at{' '}
                <strong className="text-[#111113] font-semibold tabular-nums">
                  {submittedData.phone}
                </strong>{' '}
                shortly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
                <a href={BRAND.phoneHref} className="btn-primary tabular-nums">
                  Call {BRAND.phoneDisplay}
                </a>
                <button type="button" onClick={resetForm} className="btn-outline-light">
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-medium text-[#27272A]">Name</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    required
                    placeholder="Your name"
                    className={`w-full rounded-[6px] bg-[#FAFAFA] border px-3.5 py-2.5 font-body text-[14px] text-[#111113] placeholder:text-[#71717A] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20 ${
                      errors.name
                        ? 'border-[#DC2626] focus:border-[#DC2626]'
                        : 'border-[#D4D4D8] focus:border-[#DC2626]'
                    }`}
                  />
                  {errors.name && (
                    <span className="font-body text-[12px] text-[#DC2626]">{errors.name}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-medium text-[#27272A]">Phone</span>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    required
                    placeholder="(479) 555-0192"
                    className={`w-full rounded-[6px] bg-[#FAFAFA] border px-3.5 py-2.5 font-body text-[14px] text-[#111113] placeholder:text-[#71717A] tabular-nums transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20 ${
                      errors.phone
                        ? 'border-[#DC2626] focus:border-[#DC2626]'
                        : 'border-[#D4D4D8] focus:border-[#DC2626]'
                    }`}
                  />
                  {errors.phone && (
                    <span className="font-body text-[12px] text-[#DC2626]">{errors.phone}</span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[13px] font-medium text-[#27272A]">
                  What do you need hauled?
                </span>
                <select
                  name="service"
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value as QuoteServiceOption)}
                  className="w-full rounded-[6px] bg-[#FAFAFA] border border-[#D4D4D8] px-3.5 py-2.5 font-body text-[14px] text-[#111113] transition-colors focus:bg-white focus:outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20"
                >
                  {QUOTE_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[13px] font-medium text-[#27272A]">
                  Job details <span className="text-[#71717A] font-normal">(optional)</span>
                </span>
                <textarea
                  name="details"
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe what needs hauling and your city..."
                  className="w-full rounded-[6px] bg-[#FAFAFA] border border-[#D4D4D8] px-3.5 py-2.5 font-body text-[14px] text-[#111113] placeholder:text-[#71717A] transition-colors focus:bg-white focus:outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20 resize-y"
                />
              </label>

              {/* Photo Upload */}
              <div className="flex flex-col gap-2">
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`flex items-center justify-center gap-3 border border-dashed rounded-[6px] px-4 py-4 cursor-pointer transition-colors duration-150 ${
                    isDragging
                      ? 'border-[#DC2626] bg-[#DC2626]/5'
                      : 'border-[#D4D4D8] hover:border-[#A1A1AA] bg-[#FAFAFA] hover:bg-[#F4F4F5]'
                  }`}
                >
                  <ImagePlus className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                  <div className="text-left">
                    <div className="font-body text-[13.5px] font-semibold text-[#111113]">
                      {photos.length === 0
                        ? 'Attach photos of the job'
                        : `${photos.length} photo${photos.length === 1 ? '' : 's'} attached`}
                    </div>
                    <div className="font-body text-[12px] text-[#71717A]">
                      Drop images or tap to browse (up to 6)
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                {photos.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative aspect-square rounded-[6px] overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]"
                      >
                        <img
                          src={photo.previewUrl}
                          alt={photo.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(photo.id)}
                          aria-label={`Remove ${photo.name}`}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#0B0B0D]/80 text-white flex items-center justify-center hover:bg-[#DC2626] transition-colors cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" className="btn-primary w-full mt-1">
                <span>Send quote request</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Clean editorial summary & direct contact */}
        <div data-motion="stagger-group" className="lg:col-span-6 flex flex-col items-start gap-6">
          <h2
            data-motion="split-words"
            className="font-headline text-[38px] leading-[42px] sm:text-[50px] sm:leading-[54px] font-bold uppercase text-[#FAFAFA] text-balance"
          >
            Tell us about <span className="text-[#DC2626]">your job.</span>
          </h2>
          <p
            data-motion="stagger-item"
            className="font-body text-[15px] leading-[24px] text-[#A1A1AA] max-w-lg text-pretty"
          >
            Single couch, packed garage, remodel debris, or a full property clear-out — send a quick
            photo or call us directly for a straightforward upfront price.
          </p>

          <ul
            data-motion="stagger-item"
            className="flex flex-col gap-2.5 font-body text-[14.5px] leading-[22px] text-[#E4E4E7]"
          >
            <li>Upfront price before we load a single item</li>
            <li>Same-day and next-day pickups across Northwest Arkansas</li>
            <li>Residential cleanouts, commercial jobs, and dump trailers</li>
          </ul>

          <div
            data-motion="stagger-item"
            className="w-full pt-6 mt-2 border-t border-[#27272A] flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
          >
            <a href={BRAND.phoneHref} className="group flex flex-col gap-0.5">
              <span className="font-body text-[12px] text-[#A1A1AA]">Call or text direct</span>
              <span className="inline-flex items-center gap-2 font-body text-[18px] font-semibold text-[#FAFAFA] group-hover:text-[#DC2626] transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                {BRAND.phoneDisplay}
              </span>
            </a>

            <div className="flex flex-col gap-0.5">
              <span className="font-body text-[12px] text-[#A1A1AA]">Service area</span>
              <span className="font-body text-[18px] font-semibold text-[#FAFAFA]">
                {BRAND.region}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
