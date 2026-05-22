export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://i.imgur.com/crNET9f.png"
        alt="Numixor"
        className={`w-auto object-contain ${compact ? "h-6 sm:h-7" : "h-7 sm:h-8"}`}
      />
    </span>
  );
}
