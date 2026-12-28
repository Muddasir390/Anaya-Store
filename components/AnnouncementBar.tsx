export default function AnnouncementBar({ text }: { text: string }) {
  if (!text) return null;
  const row = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="mx-8 inline-flex items-center gap-8 whitespace-nowrap">
      {text}
      <span aria-hidden>✦</span>
    </span>
  ));
  return (
    <div className="marquee overflow-hidden bg-[#7fdad3] py-2 text-[0.82rem] font-medium text-[#08222b]">
      <div className="marquee-track">
        <div className="flex">{row}</div>
        <div className="flex" aria-hidden>{row}</div>
      </div>
    </div>
  );
}
