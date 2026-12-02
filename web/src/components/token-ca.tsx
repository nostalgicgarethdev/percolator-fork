"use client";

import { useState } from "react";
import {
  CA_LIVE,
  PERC_TOKEN_CA,
  PERC_TOKEN_PUMP,
  PERC_TOKEN_PUMP_LABEL,
  PERC_TOKEN_PUMP_NOTE,
  PERC_TOKEN_SOLSCAN,
} from "@/lib/token";

export function TokenCaBar() {
  const [message, setMessage] = useState("");
  if (!CA_LIVE) return null;

  return (
    <div className="ca-strip border-b border-[#F2E6D4]/10">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-2.5 sm:px-8">
        <span className="font-serif text-[15px] tracking-[-0.02em] text-[#F2E6D4] italic">Percolator</span>
        <p className="min-w-0 flex-1 font-mono text-[12px] leading-relaxed break-all text-[#F2E6D4]/90">
          {PERC_TOKEN_CA}
        </p>
        <CopyCa setMessage={setMessage} compact />
        <a
          href={PERC_TOKEN_PUMP}
          target="_blank"
          rel="noreferrer"
          className="text-[13px] text-[#C4844A] hover:text-[#F2E6D4] focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
        >
          {PERC_TOKEN_PUMP_LABEL}
        </a>
        <a
          href={PERC_TOKEN_SOLSCAN}
          target="_blank"
          rel="noreferrer"
          className="text-[13px] text-[#C9B49A] hover:text-[#F2E6D4] focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
        >
          Solscan
        </a>
        <span className="text-[11px] text-[#C9B49A]/80">{PERC_TOKEN_PUMP_NOTE}</span>
        <p className="sr-only" role="status" aria-live="polite">
          {message}
        </p>
      </div>
    </div>
  );
}

export function TokenCaFooter() {
  const [message, setMessage] = useState("");
  if (!CA_LIVE) return null;

  return (
    <div className="flex min-w-0 flex-col gap-2 sm:items-end">
      <p className="min-w-0 max-w-full font-mono text-[11px] leading-relaxed break-all text-[#F2E6D4]/80">
        {PERC_TOKEN_CA}
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <CopyCa setMessage={setMessage} compact />
        <a
          href={PERC_TOKEN_PUMP}
          target="_blank"
          rel="noreferrer"
          className="text-[13px] text-[#C4844A] hover:text-[#F2E6D4] focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
        >
          {PERC_TOKEN_PUMP_LABEL}
        </a>
        <a
          href={PERC_TOKEN_SOLSCAN}
          target="_blank"
          rel="noreferrer"
          className="text-[13px] text-[#C9B49A] hover:text-[#F2E6D4] focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
        >
          Solscan
        </a>
      </div>
      <p className="text-[11px] text-[#C9B49A]/80">{PERC_TOKEN_PUMP_NOTE}</p>
      <p className="sr-only" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}

export function TokenCa() {
  const [message, setMessage] = useState("");
  if (!CA_LIVE) return null;

  return (
    <section className="mt-4 border-t border-[#F2E6D4]/10 px-1 pt-14" aria-labelledby="perc-token-heading">
      <h2
        id="perc-token-heading"
        className="font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]"
      >
        The mint.
      </h2>
      <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#D4C0A8]">
        Initialized Token-2022 mint. Name Percolator, symbol Percolator, 6 decimals. Mint, freeze,
        and metadata update authorities are empty. It is not the trading program, not a treasury,
        and not a deposit address.
      </p>
      <p className="mt-6 max-w-full font-mono text-[14px] leading-relaxed break-all text-[#F2E6D4]">
        {PERC_TOKEN_CA}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <CopyCa setMessage={setMessage} />
        <a
          href={PERC_TOKEN_SOLSCAN}
          target="_blank"
          rel="noreferrer"
          className="text-[14px] text-[#C9B49A] underline-offset-2 hover:text-[#F2E6D4] hover:underline focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
        >
          Solscan
        </a>
        <a
          href={PERC_TOKEN_PUMP}
          target="_blank"
          rel="noreferrer"
          className="text-[14px] text-[#C4844A] underline-offset-2 hover:text-[#F2E6D4] hover:underline focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
        >
          {PERC_TOKEN_PUMP_LABEL}
        </a>
      </div>
      <p className="mt-3 text-[13px] text-[#C9B49A]">{PERC_TOKEN_PUMP_NOTE}</p>
      <p className="mt-1 min-h-5 text-[13px] text-[#C9B49A]" role="status" aria-live="polite">
        {message}
      </p>
    </section>
  );
}

function CopyCa({
  setMessage,
  compact = false,
}: {
  setMessage: (value: string) => void;
  compact?: boolean;
}) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={() => void copyCa(setMessage, setOk)}
      className={
        compact
          ? "text-[13px] text-[#C9B49A] hover:text-[#F2E6D4] focus-visible:ring-2 focus-visible:ring-[#E39A3C] focus-visible:outline-none"
          : "perc-btn-ghost h-11 px-5 text-[14px]"
      }
    >
      {ok ? "Copied" : "Copy"}
    </button>
  );
}

async function copyCa(setMessage: (value: string) => void, setOk?: (value: boolean) => void) {
  try {
    await navigator.clipboard.writeText(PERC_TOKEN_CA);
    setMessage("Copied.");
    setOk?.(true);
    window.setTimeout(() => setOk?.(false), 1600);
  } catch {
    setMessage("Clipboard was blocked. Select the address.");
  }
}
