export default function Marquee({ items }) {
  const Track = () => (
    <span className="inline-flex items-center gap-[18px]">
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-[18px]">
          <b className="text-pink font-bold">◆ {it}</b>
          <span className="w-[5px] h-[5px] rounded-full bg-lime inline-block" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="bg-ink text-cream py-[10px] overflow-hidden" aria-hidden="true">
      <div className="flex gap-12 whitespace-nowrap marquee-track font-mono uppercase text-[11px] tracking-[0.16em]">
        <Track />
        <Track />
      </div>
    </div>
  );
}
