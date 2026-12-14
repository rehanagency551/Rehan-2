/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';

const INITIAL_SECONDS = 4 * 60; // 00:00:04:00
const TELEGRAM_URL = 'https://t.me/+HuCVySXGnXFlYWM1';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function TelegramPaperPlaneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[21px] h-[21px] shrink-0"
      aria-hidden="true"
    >
      <path d="M21.5 3.5L2.75 10.75a.75.75 0 00.05 1.42l5.15 1.72 1.98 5.95a.65.65 0 001.14.2l2.9-3.56 4.78 3.52a.85.85 0 001.33-.5L22.5 4.45a.75.75 0 00-1-.95z" />
      <path d="M8 13.9L19.5 6.2" />
    </svg>
  );
}

export default function App() {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(INITIAL_SECONDS);
  const [imageFailed, setImageFailed] = useState<boolean>(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev <= 1 ? INITIAL_SECONDS : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleTelegramClick = () => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Subscribe', {
        content_name: 'REHAN DUBAI Telegram',
        content_category: 'Telegram Channel',
      });
    }
  };

  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  const timeSegments = [
    {label: 'DAYS', value: padTwo(days)},
    {label: 'HOURS', value: padTwo(hours)},
    {label: 'MINUTES', value: padTwo(minutes)},
    {label: 'SECONDS', value: padTwo(seconds)},
  ];

  return (
    <main className="min-h-screen w-full bg-[#070709] flex items-center justify-center p-3 sm:p-6">
      <section
        aria-label="REHAN DUBAI Official Telegram Landing Card"
        className="w-full max-w-[440px] bg-white rounded-[32px] px-6 py-8 sm:px-8 sm:py-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
      >
        {/* Profile Avatar */}
        <div className="mx-auto w-[176px] h-[176px] sm:w-[186px] sm:h-[186px] rounded-full overflow-hidden bg-[#060B19] shadow-sm">
          {!imageFailed ? (
            <img
              src="./assets/rehan-avatar.png"
              alt="Rehan Dubai profile portrait"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white font-display font-extrabold text-4xl tracking-tight">
              RD
            </div>
          )}
        </div>

        {/* Brand Heading */}
        <h1 className="mt-6 font-display font-black text-[31px] sm:text-[35px] leading-none tracking-[-0.02em] text-[#350724] uppercase">
          REHAN DUBAI
        </h1>

        {/* Primary Telegram CTA */}
        <div className="mt-5 px-1">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTelegramClick}
            className="w-full h-[52px] rounded-full bg-gradient-to-b from-[#068EE3] to-[#0077C2] hover:from-[#0A99F2] hover:to-[#0082D4] active:scale-[0.985] transition-all duration-150 text-white font-display font-semibold text-[15px] tracking-[0.04em] uppercase inline-flex items-center justify-center gap-2.5 shadow-[0_5px_14px_rgba(0,126,198,0.38)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0088CC]/35 whitespace-nowrap"
          >
            <TelegramPaperPlaneIcon />
            <span>JOIN FREE TELEGRAM</span>
          </a>
        </div>

        {/* Bengali Description Copy */}
        <div className="mt-6 font-bengali text-[#171717] text-[15px] sm:text-[16px] leading-[1.8] font-medium space-y-1">
          <p>ফুটবলের দুনিয়ায় স্বাগতম 🎯 ⚽</p>
          <p>ম্যাচ অ্যানালাইসিস ও ফুটবল টিপস..!</p>
          <p>📊 প্রতিটি ম্যাচে সঠিক বিশ্লেষণের</p>
          <p>চেষ্টা 💎 প্রিমিয়াম আপডেট পেতে সঙ্গে</p>
          <p>থাকুন 🤝 বিশ্বাস • ধৈর্য • শৃঙ্খলা 🥇</p>
        </div>

        {/* Live Countdown Timer */}
        <div
          className="mt-7 flex items-start justify-center gap-3 sm:gap-4"
          aria-live="off"
          aria-label="Offer countdown timer"
        >
          {timeSegments.map((segment, index) => (
            <div key={segment.label} className="flex items-start gap-3 sm:gap-4">
              <div className="flex flex-col items-center min-w-[50px] sm:min-w-[54px]">
                <span className="font-mono font-extrabold text-[25px] sm:text-[27px] leading-none text-[#B91C1C] tabular-nums tracking-tight">
                  {segment.value}
                </span>
                <span className="mt-1.5 font-display font-bold text-[9.5px] sm:text-[10px] tracking-[0.14em] text-[#991B1B] uppercase">
                  {segment.label}
                </span>
              </div>
              {index < timeSegments.length - 1 && (
                <span
                  aria-hidden="true"
                  className="font-mono font-extrabold text-[22px] sm:text-[24px] leading-none text-[#B91C1C] pt-[1px]"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
