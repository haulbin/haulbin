import { useState } from 'react';

const HAULBIN_LOGO_URL =
  'https://photos.haulbin.com/media_d7e328ea-9fbc-4098-8b2b-7b307fe25084/logo/9d7b6cf0bbf787bb5a3ead917c77f3a4/haulbi-logo-phone.avif';

interface BrandLogoProps {
  className?: string;
  inverted?: boolean;
}

export function BrandLogo({ className = 'h-8 w-auto', inverted = false }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span
        className={`font-display text-xl font-extrabold tracking-tight whitespace-nowrap ${
          inverted ? 'text-white' : 'text-slate-900'
        }`}
      >
        Haulbin
      </span>
    );
  }

  return (
    <img
      src={HAULBIN_LOGO_URL}
      alt="Haulbin Texas Dumpster Rental Directory logo"
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`${className} object-contain shrink-0 ${
        inverted ? 'bg-white px-2.5 py-1 rounded-md' : ''
      }`}
    />
  );
}
