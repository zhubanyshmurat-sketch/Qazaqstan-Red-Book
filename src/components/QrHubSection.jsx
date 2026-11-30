import React from 'react';
import { QrCode } from 'lucide-react';
import { QR_HUB_RESOURCES } from '../data/reference';
import QrCodeBox from './QrCodeBox';

export default function QrHubSection() {
  return (
    <section id="qr-hub" className="border-b border-[#E5E2DC] bg-[#F5F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
              <QrCode className="h-3.5 w-3.5" />
              VIII Бөлім • Цифрлық ресурстар
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              QR-кодтар орталығы және медиа-қор
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#525B56]">
            Халықаралық ғылыми дерекқорларға, Қызыл кітаптың ресми тізілімдеріне және
            Қазақстанның жетекші ғылыми институттарына жылдам өтуге арналған сканерленетін
            QR-кодтар.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {QR_HUB_RESOURCES.map((item) => (
            <div
              key={item.id}
              className="print-avoid-break flex flex-col justify-between rounded-sm border border-[#E5E2DC] bg-white p-5"
            >
              <div>
                <span className="inline-block rounded-sm bg-[#2D4F3E]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2D4F3E]">
                  {item.category}
                </span>
                <h3 className="font-serif-editorial mt-2.5 text-xl font-bold leading-snug text-[#141816]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#525B56]">{item.description}</p>
              </div>

              <div className="mt-5 flex justify-center border-t border-[#E5E2DC] pt-4">
                <QrCodeBox url={item.url} size={118} compact />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
