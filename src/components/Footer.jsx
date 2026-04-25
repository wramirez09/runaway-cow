import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer id="contact" className="bg-paper pt-16 pb-6">
      <div className="wrap">
        <div className="font-display uppercase border-b-[1.5px] border-ink pb-6 mb-6 leading-[0.82] tracking-[-0.025em] text-[clamp(56px,14vw,210px)]">
          RUNAWAY{" "}
          <span className="[-webkit-text-stroke:2.5px_#141414] text-paper">COW</span>{" "}
          ✶ SEE YOU SOON
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono uppercase text-[12px] tracking-[0.08em]">
          <div>
            <b className="block font-display text-[13px] mb-2.5 tracking-[0.04em]">VISIT</b>
            606 W 31st St
            <br />
            Chicago, IL 60616
            <br />
            12P–CLOSE, DAILY
          </div>
          <div>
            <b className="block font-display text-[13px] mb-2.5 tracking-[0.04em]">MENU</b>
            <Link to="/menu" className="block py-1 text-ink-2 hover:text-pink">
              Full menu
            </Link>
            <Link to="/menu#softserve" className="block py-1 text-ink-2 hover:text-pink">
              Scoops
            </Link>
            <Link to="/menu#snowstorms" className="block py-1 text-ink-2 hover:text-pink">
              Snowstorms
            </Link>
            <Link to="/menu#hotfood" className="block py-1 text-ink-2 hover:text-pink">
              Deli &amp; Sandwiches
            </Link>
          </div>
          <div>
            <b className="block font-display text-[13px] mb-2.5 tracking-[0.04em]">ORDER</b>
            <a href="#" className="block py-1 text-ink-2 hover:text-pink">
              Pickup online
            </a>
            <a href="#" className="block py-1 text-ink-2 hover:text-pink">
              Pints to go
            </a>
            <a href="#" className="block py-1 text-ink-2 hover:text-pink">
              Cakes &amp; catering
            </a>
            <a href="#" className="block py-1 text-ink-2 hover:text-pink">
              Gift cards
            </a>
          </div>
          <div>
            <b className="block font-display text-[13px] mb-2.5 tracking-[0.04em]">SAY HI</b>
            <a href="mailto:hi@runawaycow.example" className="block py-1 text-ink-2 hover:text-pink">
              hi@runawaycow.example
            </a>
            <a href="#" className="block py-1 text-ink-2 hover:text-pink">
              Instagram
            </a>
            <a href="#" className="block py-1 text-ink-2 hover:text-pink">
              TikTok
            </a>
            <a href="tel:3128461626" className="block py-1 text-ink-2 hover:text-pink">
              312.846.1626
            </a>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mt-10 pt-4 border-t-[1.5px] border-ink font-mono uppercase text-[11px] tracking-[0.14em] text-ink-2">
          <div>© 2026 Runaway Cow · Made in Chicago, IL · No dairy, ever.</div>
          <div>VOL. 04 / ISSUE 03 / APR 2026</div>
        </div>
      </div>
    </footer>
  );
}
