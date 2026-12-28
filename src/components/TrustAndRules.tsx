import { ShieldCheck } from 'lucide-react';
import {
  BRAND_FULL_NAME,
  GENERAL_RULES,
  TRUST_BADGE_FULL,
  TRUST_PILLARS,
} from '../data/catalog';

export default function TrustAndRules() {
  return (
    <>
      <section className="border-t border-cream-300 bg-forest-900 py-20 text-cream-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-cream-200 uppercase">
                Jaminan Kepercayaan
              </p>
              <h2 className="font-display mt-2 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl">
                Mengapa Memilih {BRAND_FULL_NAME}?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-cream-100/85 sm:text-base">
                Liburan bersama keluarga maupun rombongan seharusnya dimulai
                dengan rasa aman. Seluruh pemesanan ditangani langsung oleh tim
                resmi tanpa perantara tidak dikenal.
              </p>

              <div className="mt-6 rounded-xl border border-cream-200/25 bg-forest-950/50 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#86D2A2]" />
                  <p className="text-sm leading-relaxed font-semibold text-white">
                    {TRUST_BADGE_FULL}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-7">
              {TRUST_PILLARS.map((pillar) => (
                <div key={pillar.number} className="bg-forest-900 p-6 sm:p-7">
                  <span className="font-display text-2xl font-medium text-[#86D2A2] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="font-display mt-3 text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-100/80">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="tata-tertib"
        className="border-t border-cream-300 bg-cream-100 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-wood-600 uppercase">
              Syarat &amp; Ketentuan Menginap
            </p>
            <h2 className="font-display mt-2 text-3xl leading-tight font-semibold tracking-tight text-forest-900 sm:text-4xl">
              Tata Tertib Umum Penginapan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Demi kenyamanan seluruh tamu dan keharmonisan lingkungan warga
              sekitar, mohon perhatikan ketentuan berikut sebelum melakukan
              reservasi.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-cream-300 pt-8 md:grid-cols-2 lg:grid-cols-3">
            {GENERAL_RULES.map((rule, idx) => (
              <div key={rule.title} className="pb-2">
                <p className="text-xs font-semibold text-wood-600 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display mt-1.5 text-lg font-semibold text-forest-900">
                  {rule.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
