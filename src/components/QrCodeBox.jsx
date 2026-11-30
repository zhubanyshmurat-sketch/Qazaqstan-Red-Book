import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { ExternalLink } from 'lucide-react';

export default function QrCodeBox({ url, size = 124, compact = false }) {
  const [svgMarkup, setSvgMarkup] = useState('');

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      width: size,
      color: {
        dark: '#141816',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });
    return () => {
      active = false;
    };
  }, [url, size]);

  return (
    <div className={`flex flex-col items-center ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title="Ғылыми бетті ашу"
        className="block rounded-sm border border-[#E5E2DC] bg-white p-2 shadow-xs transition-transform hover:scale-[1.02]"
        style={{ width: size + 18, height: size + 18 }}
      >
        {svgMarkup ? (
          <div
            className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#FAF9F6] text-[10px] text-[#525B56]">
            QR...
          </div>
        )}
      </a>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#2D4F3E] underline-offset-4 hover:text-[#B91C1C] hover:underline"
      >
        <span>Сканерлеу немесе ашу</span>
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}
