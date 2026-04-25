import Nav from "../components/Nav.jsx";
import Marquee from "../components/Marquee.jsx";
import Footer from "../components/Footer.jsx";
import Cow from "../components/Cow.jsx";
import { Link } from "react-router-dom";

const features = [
  { n: "02 · SHAKE", title: ["Batter Up", "Snowstorm"], swatch: "#f7f1e6", tag: "cake batter · sprinkle", bg: "bg-cream" },
  { n: "03 · SUNDAE", title: ["Helmet", "Sundae"], swatch: "#3b2112", tag: "chocolate · peanut", bg: "bg-cream" },
  { n: "04 · SWEET", title: ["Dirt", "Sundaes"], swatch: "#2a1d12", tag: "cookie crumb · gummy", bg: "bg-cream" },
  { n: "05 · DELI", title: ["The Vito"], swatch: "#9bd142", tag: "pepper · mozz · oil · herbs", bg: "bg-lime-soft" },
  { n: "06 · SIP", title: ["Cold", "Brew Float"], swatch: "#1a120b", tag: "coffee · vanilla", bg: "bg-cream" },
  { n: "07 · KID", title: ["Mini", "Cone"], swatch: "#ee3d8b", tag: "one scoop · sugar cone", bg: "bg-pink-soft" },
];

const weeks = [
  { dates: "Week 01 · Apr 2–8", name: "Cake Batter", hue: "#fdfaf2", active: true },
  { dates: "Week 02 · Apr 9–15", name: "Lavender & Earl Grey", hue: "#b6a3d3" },
  { dates: "Week 03 · Apr 16–22", name: "Thai Iced Tea + Coconut", hue: "#d48b3b" },
  { dates: "Week 04 · Apr 23–27", name: "Grape Kool-Aid & Bubblegum", hue: "#6c4db3" },
];

const hours = [
  ["SUN", "12:00 – 21:00"],
  ["MON", "12:00 – 21:00"],
  ["TUE", "12:00 – 21:00"],
  ["WED", "12:00 – 21:00"],
  ["THU", "12:00 – 21:00"],
  ["FRI", "12:00 – 22:00"],
  ["SAT", "12:00 – 22:00"],
];

export default function Home() {
  return (
    <>
      <Marquee
        items={[
          "Open for the season",
          "New flavor drops weekly",
          "100% plant-based",
          "Small batch, Chicago IL",
          "Order delivery on Grubhub",
        ]}
      />
      <Nav current="home" />

      {/* HERO */}
      <section className="relative overflow-hidden border-b-[1.5px] border-ink bg-paper">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(115deg, #ee3d8b 0 42%, #9bd142 42.2% 100%)",
            clipPath: "polygon(0 0, 100% 0, 100% 78%, 0 92%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-multiply"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,.25) 1px, transparent 0)",
            backgroundSize: "4px 4px",
          }}
        />
        <div className="relative max-w-wrap mx-auto px-5 md:px-8 pt-12 md:pt-[72px] pb-10">
          <span className="inline-flex items-center gap-2.5 bg-ink text-cream px-3.5 py-2 rounded-full font-mono uppercase text-[11px] tracking-[0.14em]">
            ◉ EST. 2021 · CHICAGO, IL
          </span>
          <h1 className="font-display uppercase mt-5 mb-0 leading-[0.82] tracking-[-0.02em] text-ink text-[clamp(60px,15vw,220px)]">
            RUNAWAY
            <span className="block pl-[clamp(28px,16vw,260px)]">COW</span>
          </h1>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mt-7 gap-6 flex-wrap">
            <div
              className="font-display text-ink bg-cream py-2.5 px-4 border-2 border-ink text-[20px] md:text-[clamp(22px,2.8vw,38px)]"
              style={{ transform: "rotate(-2deg)", boxShadow: "6px 6px 0 #141414" }}
            >
              VEGAN ICE CREAM &amp; DELI
            </div>
            <div className="font-mono uppercase text-[11px] tracking-[0.12em] text-ink max-w-[380px] text-left md:text-right">
              <b className="block text-[13px] mb-1.5 font-display">SEASON 04 / NOW OPEN</b>
              Small-batch plant-based scoops, shakes, sandwiches &amp; sundaes — made in-house, weekly flavor drops, zero dairy ever.
            </div>
          </div>
        </div>

        {/* parade */}
        <div className="relative flex justify-center items-end gap-3 md:gap-7 px-5 md:px-8 pt-8 pb-12 bg-paper border-t-[1.5px] border-ink">
          <span className="hidden md:block absolute right-8 top-4 font-mono uppercase text-[11px] tracking-[0.14em]">
            <span className="text-pink">↳ </span>MEET THE HERD
          </span>
          {[0, 1, 2, 3].map((i) => (
            <Cow key={i} variant={i} className="w-[clamp(70px,11vw,160px)] h-auto" />
          ))}
        </div>
      </section>

      {/* THIS MONTH */}
      <section className="wrap py-14 md:py-20" id="menu">
        <header className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-6 pt-4 pb-7 border-b-[1.5px] border-ink mb-10">
          <div>
            <div className="font-mono uppercase text-[12px] tracking-[0.16em] text-ink-2">01 / WHAT'S ON THIS MONTH</div>
            <h2 className="font-display uppercase leading-[0.9] tracking-[-0.01em] mt-2 text-[clamp(44px,7vw,96px)]">
              April<br />Features
            </h2>
          </div>
          <div className="font-mono uppercase text-[11px] tracking-[0.12em] text-ink-2 md:text-right max-w-[260px]">
            Four rotating features, a hero scoop, and weekly flavor drops. Everything plant-based.
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div className="bg-pink text-cream border-[1.5px] border-ink p-7 relative">
            <div className="font-mono uppercase text-[11px] tracking-[0.16em] opacity-90">★ Feature of the month</div>
            <h3 className="font-display uppercase text-[36px] leading-[0.95] mt-2.5 mb-3.5">
              Blackberry<br />Lavender<br />Shake
            </h3>
            <p className="m-0 mb-3.5">A jammy, floral milkshake blended with house-made oat base. Sweet, a little herbal, very purple.</p>
            <span className="inline-block font-display text-[14px] py-1.5 px-3 border-[1.5px] border-current rounded-full">$8.50</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className={`${f.bg} border-[1.5px] border-ink p-4 relative min-h-[180px] flex flex-col justify-between overflow-hidden`}
              >
                <div>
                  <div className="font-mono uppercase text-[11px] tracking-[0.14em] text-ink-2">{f.n}</div>
                  <h4 className="font-display uppercase text-[18px] leading-none mt-1.5">
                    {f.title.map((t, j) => (
                      <span key={j} className="block">{t}</span>
                    ))}
                  </h4>
                </div>
                <div className="font-mono uppercase text-[11px] tracking-[0.1em] pr-11">{f.tag}</div>
                <div
                  className="absolute right-4 bottom-4 w-8 h-8 rounded-full border-[1.5px] border-ink"
                  style={{ background: f.swatch }}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] border-[1.5px] border-ink bg-cream mt-6 overflow-hidden">
            <div
              className="relative flex items-center justify-center min-h-[240px] lg:min-h-[360px] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-ink"
              style={{ background: "repeating-linear-gradient(45deg, #ee3d8b 0 14px, #fbd4e5 14px 28px)" }}
            >
              <svg viewBox="0 0 200 240" fill="none" className="w-[200px] lg:w-[260px] h-auto">
                <circle cx="100" cy="80" r="52" fill="#fdfaf2" stroke="#141414" strokeWidth="3" />
                <circle cx="72" cy="58" r="38" fill="#ee3d8b" stroke="#141414" strokeWidth="3" />
                <circle cx="128" cy="58" r="38" fill="#9bd142" stroke="#141414" strokeWidth="3" />
                <circle cx="100" cy="42" r="32" fill="#fdfaf2" stroke="#141414" strokeWidth="3" />
                <path d="M70 118c0 6-6 10-6 18s6 10 6 16" stroke="#141414" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M50 128h100l-40 100c-4 10-16 10-20 0L50 128z" fill="#fdfaf2" stroke="#141414" strokeWidth="3" strokeLinejoin="round" />
                <path d="M62 140l12 30M82 140l12 50M104 140l12 60M126 140l10 50M146 140l8 20" stroke="#141414" strokeWidth="2" />
                <path d="M160 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#141414" />
                <path d="M30 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#141414" />
              </svg>
            </div>
            <div className="p-6 md:p-9">
              <div className="mono">◉ NEW THIS WEEK</div>
              <h3 className="font-display uppercase text-[clamp(32px,5vw,68px)] leading-[0.9] mt-2 mb-3">
                The Vito, now<br />with extra oil
              </h3>
              <p className="text-[17px] max-w-[44ch]">
                Hot deli sandwich, vegan pepperoni, melty mozz, shredded romaine, fresh tomato, red onion — plus a pour of our house oil-and-herb vinaigrette, served warm with a side of chips.
              </p>
              <div className="flex gap-2 flex-wrap mt-5">
                {[
                  ["NEW", true],
                  ["Vegan", false],
                  ["Warm", false],
                  ["$12", false],
                  ["Served 12p–close", false],
                ].map(([label, filled], i) => (
                  <span
                    key={i}
                    className={`border-[1.5px] border-ink px-3 py-1.5 rounded-full font-mono uppercase text-[11px] tracking-[0.1em] ${filled ? "bg-ink text-cream" : "bg-paper"
                      }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALENDAR */}
      <section className="wrap pb-14 md:pb-20" id="flavors">
        <header className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-6 pt-4 pb-7 border-b-[1.5px] border-ink mb-10">
          <div>
            <div className="font-mono uppercase text-[12px] tracking-[0.16em] text-ink-2">02 / WEEKLY FLAVOR DROPS</div>
            <h2 className="font-display uppercase leading-[0.9] tracking-[-0.01em] mt-2 text-[clamp(44px,7vw,96px)]">
              Flavor<br />Calendar
            </h2>
          </div>
          <div className="font-mono uppercase text-[11px] tracking-[0.12em] text-ink-2 md:text-right max-w-[260px]">
            One new soft-serve flavor rotates in each week. When it's gone, it's gone.
          </div>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {weeks.map((w, i) => (
            <div
              key={i}
              className={`border-[1.5px] border-ink ${w.active ? "bg-lime" : "bg-paper"} p-5 relative min-h-[180px] flex flex-col justify-between`}
            >
              {w.active && (
                <div className="absolute -top-[11px] left-4 bg-ink text-cream font-mono uppercase text-[10px] tracking-[0.16em] py-1 px-2">
                  NOW POURING
                </div>
              )}
              <div>
                <div className="font-mono uppercase text-[11px] tracking-[0.12em] text-ink-2">{w.dates}</div>
                <h4 className="font-display uppercase text-[26px] leading-[0.95] mt-2.5">{w.name}</h4>
              </div>
              <div className="h-2.5 w-12 rounded-full mt-4" style={{ background: w.hue, border: i === 0 ? "1.5px solid #141414" : "none" }} />
            </div>
          ))}
        </div>
      </section>

      {/* VISIT */}
      <section className="bg-ink text-cream py-16 md:py-20 border-y-[1.5px] border-ink" id="visit">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
            <div>
              <div className="mono text-lime">03 / STOP BY</div>
              <h2 className="font-display uppercase text-[clamp(48px,8vw,110px)] leading-[0.88] m-0">
                Come <span className="text-pink">get</span><br />a scoop.
              </h2>
              <div className="font-display uppercase text-[24px] md:text-[28px] leading-[1.05] mt-6">
                606 W 31st St<br />Chicago, IL 60616
                <small className="block font-sans font-normal text-[15px] normal-case opacity-70 mt-1.5 tracking-normal">
                  In Bridgeport, two blocks from the deli district.
                </small>
              </div>
              <div className="grid grid-cols-[auto_1fr_auto] gap-x-5 gap-y-2.5 mt-7 text-[15px] items-baseline">
                {hours.map(([d, t]) => (
                  <div key={d} className="contents">
                    <span className="font-display uppercase tracking-[0.04em]">{d}</span>
                    <span className="border-b border-dotted border-cream/40 self-end" style={{ transform: "translateY(-5px)" }} />
                    <span className="font-mono text-[14px] tracking-[0.06em]">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-lime border-[1.5px] border-cream aspect-[4/3] relative overflow-hidden text-ink">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(0,0,0,.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,.15) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div className="absolute inset-0">
                <div className="absolute bg-cream border-[1.5px] border-ink" style={{ left: "-5%", right: "-5%", top: "62%", height: 22, transform: "rotate(-6deg)" }} />
                <div className="absolute bg-cream border-[1.5px] border-ink" style={{ top: "-5%", bottom: "-5%", left: "30%", width: 18, transform: "rotate(8deg)" }} />
              </div>
              <div className="absolute flex flex-col items-center" style={{ left: "54%", top: "48%", transform: "translate(-50%,-100%)" }}>
                <div className="w-[22px] h-[22px] rounded-full bg-pink border-[2.5px] border-ink" />
                <div className="w-[2.5px] h-[26px] bg-ink" />
              </div>
              <div className="absolute left-3.5 bottom-3.5 bg-paper border-[1.5px] border-ink py-2 px-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                ◉ YOU'LL FIND US HERE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="wrap py-16 md:py-24" id="about">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-8 md:gap-16 items-center">
          <div className="aspect-square border-[1.5px] border-ink relative overflow-hidden" style={{ boxShadow: "8px 8px 0 #141414" }}>
            <img
              src="/assets/owners.png"
              alt="Allison and Aaron, co-owners of Runaway Cow, behind the soft-serve machine"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: "contrast(1.02) saturate(1.05)" }}
            />
            <div className="absolute top-3.5 right-3.5 bg-pink text-cream border-[1.5px] border-ink py-1.5 px-2.5 font-mono text-[10px] tracking-[0.16em] uppercase z-[2]" style={{ transform: "rotate(3deg)" }}>
              ◉ THE OWNERS
            </div>
            <div className="absolute m-3.5 bottom-0 left-0 bg-cream border-[1.5px] border-ink py-2 px-3 font-mono text-[11px] tracking-[0.12em] uppercase">
              ALLISON &amp; AARON · EST. 2021
            </div>
          </div>
          <div>
            <div className="mono">04 / THE HUMANS</div>
            <h2 className="font-display uppercase leading-[0.92] m-0 mb-6 text-[clamp(36px,6vw,80px)]">
              Two people.<br />One very stubborn cow.
            </h2>
            <p className="text-[18px] md:text-[21px] leading-[1.45] max-w-[56ch]">
              Allison and Aaron started Runaway Cow in a tiny rented kitchen with one churner and a lot of opinions about what ice cream could be without dairy. Four seasons later, it's still just us — scooping, prepping sandwiches, and inventing a new flavor every Monday.
            </p>
            <div className="flex gap-4 mt-7 items-center">
              <div className="font-display uppercase text-[14px]">
                ALLISON &amp; AARON
                <small className="block font-sans font-normal opacity-60 normal-case">Co-owners, head scoopers</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICKLINKS */}
      <section className="bg-lime border-y-[1.5px] border-ink">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "→ 05", h: "About Us", to: "/#about", sub: "The story" },
            { n: "→ 06", h: "Our Menu", to: "/menu", sub: "Full list" },
            { n: "→ 07", h: "Gallery", to: "/#gallery", sub: "Food, in pictures" },
            { n: "→ 08", h: "Contact", to: "/#contact", sub: "Say hi" },
          ].map((q, i, arr) => (
            <Link
              key={i}
              to={q.to}
              className={`p-7 flex flex-col gap-2.5 hover:bg-ink hover:text-cream transition-colors ${i < arr.length - 1 ? "border-b-[1.5px] sm:border-b-0 lg:border-r-[1.5px] sm:border-r-[1.5px] border-ink" : ""
                } ${i === 1 ? "sm:border-r-0 lg:border-r-[1.5px]" : ""}`}
            >
              <span className="font-mono uppercase text-[11px] tracking-[0.16em]">{q.n}</span>
              <h3 className="font-display uppercase text-[24px] md:text-[28px] leading-none mt-1.5">{q.h}</h3>
              <div className="mt-auto font-display text-[20px] flex justify-between items-center">
                {q.sub}
                <span>↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
