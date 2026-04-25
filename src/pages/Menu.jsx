import { useRef, useEffect, useState, useCallback } from "react";
import Nav from "../components/Nav.jsx";
import Marquee from "../components/Marquee.jsx";
import Footer from "../components/Footer.jsx";

const cupSizes = [
  ["Small", "Sm", "$3.17"],
  ["Medium", "Md", "$3.63"],
  ["Large", "Lg", "$4.31"],
  ["Med Pint", "Pt", "$8.52"],
  ["Lg Pint", "Qt", "$12.24"],
];

const snowSizes = [
  ["Mini", "Mini", "$5.90"],
  ["Small", "Sm", "$7.98"],
  ["Medium", "Md", "$9.98"],
  ["Large", "Lg", "$12.47"],
  ["Extra Large", "XL", "$15.99"],
];

const snowGroups = [
  {
    h: "Cookies & Bars",
    items: ["Oreo", "Jokers (Snickers)", "Twilight (Milky Way)", "Zfer (Twix)", "Major (Heath)", "Kitz (Butterfinger)", "S'mores", "Slice of Cookie", "Nutter Butter Cookie"],
  },
  {
    h: "Chocolate & Caramel",
    items: ["Chocolate Xtreme", "Cookie Dough", "Peanut Butter Cups", "Caramel Waffle Crisp", "Pecan Cluster", "German Chocolate", "Georgia Mud Fudge", "Peanut Butter Crunch", "Caramel Chip Cheesecake"],
  },
  {
    h: "Fruit & Bakery",
    items: ["Hawaiian", "Tropical", "Chocolate Cherry", "Strawberry Shortcake", "Choco's Dipped Strawberry", "Cheesecake (with fruit fixers)", "Banana Pudding", "Birthday Cake", "Cappuccino Major"],
  },
];

const classics = [
  ["Banana Split", "Three scoops of soft serve, fresh banana, hot fudge, caramel, and a cherry on top."],
  ["Fiesta Sundae", "Two boats of vanilla ice cream, chocolate syrup, strawberry, ground peanuts, and whipped cream."],
  ["Peanut Fudge Parfait", "Layers of vanilla ice cream, hot fudge, & Spanish peanuts in a parfait dish."],
  ["Sundae Supreme", "Two balls of vanilla ice cream, hot fudge, banana slices, peanuts, & whipped cream."],
  ["Strawberry Shortcake", "Vanilla shortcake, vanilla ice cream, strawberry topping, & whipped cream."],
  ["S'mores Parfait", "Layers of vanilla ice cream, hot fudge, marshmallow topping, and graham crackers in a parfait dish."],
  ["Turtle Parfait", "Layers of vanilla ice cream, hot fudge, caramel, & pecans in a parfait dish."],
  ["Brownie Delight", "Two scoops of vanilla ice cream, brownie chunks, fudge, and whipped cream."],
  ["Waffle Bowl Sundae", "Vanilla ice cream with your choice of one topping and any vanilla whipped cream."],
];

const specialty = [
  ["Fluffernutter", "Vanilla ice cream topped with marshmallow topping, peanut butter topping, nuts, whipped cream, and a cherry on top."],
  ["Turtle", "Vanilla ice cream topped with hot fudge, caramel, pecans, chocolate shell, whipped cream, and a cherry on top."],
  ["Elvis", "Vanilla ice cream topped with banana slices, peanut butter topping, ground nuts, whipped cream, and a cherry on top."],
  ["Moose Tracks", "Vanilla ice cream topped with hot fudge, peanut butter topping, and peanut butter cups."],
  ["Choco Covered Banana", "Vanilla ice cream, chopped banana, chocolate sauce, ground nuts, whipped cream, and a cherry on top."],
  ["Choco Cherry", "Vanilla ice cream topped with cherry topping, chocolate syrup, nuts, whipped cream, and a cherry on top."],
  ["German Chocolate", "Chocolate ice cream topped with caramel, coconut, pecans, whipped cream, and a cherry on top."],
  ["PB & J", 'Vanilla ice cream topped with peanut butter topping, raspberry topping, whipped cream, and a cherry on top — said to make it "crunchy."'],
  ["Peanut Eminem", "Vanilla ice cream topped with peanut butter topping, ground nuts, whipped cream, and a cherry on top."],
];

const novelties = [
  ["Ice Cream Bar", "$2.72"],
  ["Ice Cream Sandwich", "$2.72"],
  ["Drumstick", "$3.63"],
  ["Fudge Nut Bar", "$3.63"],
  ["Frozen Banana", "$3.83"],
  ["Cupcake", "$5.99"],
  ["ChocoChip Sandwich", "$5.99"],
  ["Eminem Sandwich", "$5.99"],
  ["Choco Tacos", "$5.99"],
];

const hotMains = [
  ["Plain Hotdog", "$5.00", "A classic vegan dog on a steamed bun. Just you and the wiener."],
  ["Chicago Dog", "$6.50", "Mustard, neon relish, fresh tomato, pickle spear, sport peppers, celery salt — never ketchup."],
  ["Chili Cheese Dog", "$6.50", "Loaded with our house vegan chili and shredded plant-based cheese."],
  ["Frito Pie", "$6.50", "Vegan chili, melty cheese, jalapeños, sour cream — served right in the bag."],
  ["Beef Sandwich", "$10.00", "Slow-cooked plant-based Italian beef, sweet peppers, hot giardiniera, dipped in jus."],
];

function Item({ name, price, desc, veg, tight }) {
  return (
    <div className={`grid grid-cols-[1fr_auto] items-baseline gap-3.5 ${tight ? "py-2.5" : "py-3.5"} border-b border-dashed border-ink/30`}>
      <span className={`${tight ? "font-sans font-semibold text-[15px] normal-case tracking-normal" : "font-display uppercase text-[16px] md:text-[18px] leading-[1.05] tracking-[0.01em]"}`}>
        {veg && (
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-lime text-ink font-display text-[10px] mr-2.5 align-middle">
            V
          </span>
        )}
        {name}
      </span>
      <span className="font-mono text-[13px] md:text-[14px] tracking-[0.04em] whitespace-nowrap">{price}</span>
      {desc && <span className="col-span-2 font-serif italic text-[13.5px] md:text-[14.5px] leading-[1.4] text-ink-2 mt-1 max-w-[62ch]">{desc}</span>}
    </div>
  );
}

function ItemDark({ name, price, desc }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-3.5 py-3.5 border-b border-dashed border-cream/20">
      <span className="font-display uppercase text-[16px] md:text-[18px] leading-[1.05] tracking-[0.01em]">{name}</span>
      <span className="font-mono text-[13px] md:text-[14px] tracking-[0.04em] whitespace-nowrap">{price}</span>
      {desc && <span className="col-span-2 font-serif italic text-[14px] leading-[1.4] text-[#cfc9bd] mt-1 max-w-[62ch]">{desc}</span>}
    </div>
  );
}

function SecHead({ num, title, side, dark }) {
  return (
    <header className={`grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-end gap-3 md:gap-6 border-b-[1.5px] ${dark ? "border-cream" : "border-ink"} pb-3.5 mb-9`}>
      <div className={`font-mono uppercase text-[11px] tracking-[0.18em] ${dark ? "text-cream/70" : "text-ink-2"}`}>{num}</div>
      <h2 className="font-display uppercase leading-[0.9] tracking-[-0.015em] m-0 text-[clamp(32px,6vw,76px)] md:text-center">{title}</h2>
      <div className={`font-mono uppercase text-[11px] tracking-[0.14em] md:text-right max-w-[240px] leading-[1.5] ${dark ? "text-cream/70" : "text-ink-2"}`}>{side}</div>
    </header>
  );
}

function SizesGrid({ items, dark }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-[1.5px] ${dark ? "border-cream bg-transparent" : "border-ink bg-paper"}`}>
      {items.map(([lbl, nm, pr], i) => (
        <div key={i} className={`p-4 flex flex-col gap-1.5 ${dark ? "border-cream" : "border-ink"} ${i < items.length - 1 ? "border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px]" : ""}`}>
          <span className={`font-mono uppercase text-[10px] tracking-[0.14em] ${dark ? "text-cream/70" : "text-ink-2"}`}>{lbl}</span>
          <span className="font-display uppercase text-[18px] leading-none">{nm}</span>
          <span className={`font-mono text-[13px] tracking-[0.04em] mt-auto pt-2 border-t border-dashed ${dark ? "border-cream/25" : "border-ink/25"}`}>{pr}</span>
        </div>
      ))}
    </div>
  );
}

export default function Menu() {
  const tocRef = useRef(null);
  const [tocTop, setTocTop] = useState(0);

  useEffect(() => {
    const siteNav = document.querySelector("nav.sticky");
    if (!siteNav) return;
    const update = () => setTocTop(siteNav.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(siteNav);
    return () => ro.disconnect();
  }, []);

  const handleTocClick = useCallback(
    (e, href) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      const menuNavH = tocRef.current?.offsetHeight ?? 0;
      const top = target.getBoundingClientRect().top + window.scrollY - tocTop - menuNavH;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [tocTop]
  );

  return (
    <>
      <Marquee
        items={[
          "100% plant-based",
          "Made in-house, small batch",
          "Hot food & deli closes 1hr before close",
          "Order online for pickup",
          "New flavor every week",
        ]}
      />
      <Nav current="menu" ctaLabel="ORDER PICKUP" />

      {/* MASTHEAD */}
      <header className="border-b-[1.5px] border-ink py-9 md:py-12">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 md:gap-6 items-end border-b border-dashed border-ink/25 pb-4 mb-6">
            <div className="font-mono uppercase text-[11px] tracking-[0.18em] text-ink-2">VOL. 04 · ISSUE 03 · APRIL 2026</div>
            <div className="font-mono uppercase text-[11px] tracking-[0.18em] text-ink-2 md:text-right">UPDATED WEEKLY · ALL PRICES IN USD</div>
          </div>
          <h1 className="font-display uppercase leading-[0.84] tracking-[-0.025em] m-0 text-[clamp(56px,13vw,200px)]">
            OUR <span className="[-webkit-text-stroke:3px_#141414] text-paper">MENU</span>
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-5 md:gap-9 mt-7 items-end">
            <p className="font-serif italic font-medium text-[18px] md:text-[clamp(18px,1.8vw,24px)] leading-[1.35] max-w-[48ch] m-0">
              Our ice cream is 100% plant-based and made from oat milk. All of our items are free from dairy and animal products. Some items we don't certify vegan, but they're accidentally vegan because they are naturally so.
            </p>
            <div className="font-mono uppercase text-[11px] tracking-[0.14em] text-ink-2 md:text-right">
              <b className="block font-display text-[13px] text-ink mb-1.5 tracking-[0.04em]">SECTIONS · 09</b>
              Soft serve · Snowstorms<br />Sundaes · Specialty<br />Drinks · Novelties<br />Hot food · Deli · Add-ons
            </div>
          </div>
          <div className="flex gap-3 flex-wrap mt-6">
            {[
              ["◉ ORDER ONLINE FOR PICKUP", "bg-ink text-cream border-ink", "#order"],
              ["↓ DOWNLOAD PDF MENU", "bg-paper border-ink", "#download"],
              ["★ THIS WEEK'S FLAVOR", "bg-lime border-ink", "#flavors"],
            ].map(([label, cls, href], i) => (
              <a
                key={i}
                href={href}
                className={`inline-flex items-center gap-2.5 px-4 py-3 border-[1.5px] rounded-full font-display text-[11px] md:text-[12px] tracking-[0.08em] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#141414] transition ${cls}`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* NOTICE */}
      <div className="bg-lime border-y-[1.5px] border-ink py-3.5 font-mono uppercase text-[11px] md:text-[12px] tracking-[0.1em] text-center px-4">
        <b className="font-display tracking-[0.06em] mr-1.5">Reminder:</b>
        our hot food &amp; deli sandwich menu closes one hour before we close. Thank you for understanding.
      </div>

      {/* TOC */}
      <nav
          ref={tocRef}
          className="sticky z-20 bg-paper border-b-[1.5px] border-ink py-7"
          style={{ top: tocTop }}
        >
        <div className="wrap">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {[
              ["→ 01", "Soft Serve", "#softserve"],
              ["→ 02", "Snowstorms", "#snowstorms"],
              ["→ 03", "The Classics", "#classics"],
              ["→ 04", "Specialty", "#specialty"],
              ["→ 05", "Drinks", "#drinks"],
              ["→ 06", "Novelties", "#novelties"],
              ["→ 07", "Hot Food", "#hotfood"],
              ["→ 08", "Add-Ons", "#addons"],
            ].map(([n, t, href]) => (
              <a key={t} href={href} onClick={(e) => handleTocClick(e, href)} className="flex flex-col gap-1.5 p-3.5 border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream transition-colors">
                <span className="font-mono uppercase text-[10px] tracking-[0.16em] opacity-70">{n}</span>
                <span className="font-display uppercase text-[13px] md:text-[14px] leading-none">{t}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 01 SOFT SERVE */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink" id="softserve">
        <div className="wrap">
          <SecHead num="01" title="Soft Serve" side="Cup or cone · sized for everyone · twist available" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-9">
            <div>
              <h3 className="display text-[22px] m-0 mb-2">By the cup</h3>
              <SizesGrid items={cupSizes} />

              <h3 className="display text-[22px] mt-6 mb-2">By the scoop</h3>
              <Item name="Single Scoop · Medium" price="$5.87" desc="A generous medium scoop of any soft-serve flavor in your choice of cup or cone." />
              <Item name="Single Scoop · Large" price="$6.99" desc="For when a medium just won't do the trick." />

              <h3 className="display text-[22px] mt-6 mb-2">Cone upgrades</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
                {[["Sugar cone","+$2.49"],["Waffle cone","+$3.63"],["Gluten-free cone","+$3.17"],["Waffle bowl","market"]].map(([n,p])=>(
                  <Item key={n} name={n} price={p} tight />
                ))}
              </div>
            </div>
            <div className="bg-cream border-[1.5px] border-ink p-7">
              <div className="mono mb-1.5 text-ink-2">◉ ALWAYS POURING</div>
              <h3 className="font-display uppercase text-[22px] m-0 mb-3">Soft serve flavors</h3>
              <p className="m-0 mb-3.5 text-ink-2">Our soft serve is available in chocolate, vanilla, or twist (both) — plus a rotational flavor that changes weekly.</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {[
                  { l: "Chocolate", sw: "#3b2112" },
                  { l: "Vanilla", sw: "#fdfaf2" },
                  { l: "Twist", sw: "linear-gradient(90deg,#3b2112 50%,#fdfaf2 50%)" },
                ].map((p) => (
                  <span key={p.l} className="inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-ink rounded-full font-display text-[12px] tracking-[0.05em] uppercase bg-paper">
                    <span className="w-[11px] h-[11px] rounded-full border-[1.5px] border-ink" style={{ background: p.sw }} />
                    {p.l}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-ink rounded-full font-display text-[12px] tracking-[0.05em] uppercase bg-lime">
                  <span className="w-[11px] h-[11px] rounded-full border-[1.5px] border-ink bg-ink" />
                  ★ Weekly Drop
                </span>
              </div>

              <div className="mono mb-1.5 text-ink-2">◉ ADD-INS &amp; FIXIN'S</div>
              <h3 className="font-display uppercase text-[18px] m-0 mb-2">Build your own</h3>
              <p className="mono m-0 mb-2 text-ink-2">All available as a topping or mix-in for snowstorms.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
                {[["Sprinkles","$1.13"],["Krunch Kote","$1.13"],["Cone dip","$2.03"],["Whipped cream","$1.13"],["Nuts","$1.13"],["Fancy topping","$2.00"],["Mix-in","$2.00"]].map(([n,p])=>(
                  <Item key={n} name={n} price={p} tight />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 SNOWSTORMS */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink bg-ink text-cream" id="snowstorms">
        <div className="wrap">
          <SecHead num="02" title={<>Snow<span className="text-lime">storms</span></>} side="Soft serve blended with your favorite mix-ins · subs free · keep it weird" dark />
          <p className="font-serif italic text-[18px] max-w-[64ch] m-0 mb-7 text-[#cfc9bd]">
            Sometimes, eating a shake flavor in your snowstorm can be exactly what you are looking for. Not Oreo? Strawberry cookie cream? Try the snowstorm flavor enabler.
          </p>
          <SizesGrid items={snowSizes} dark />

          <div className="mono text-lime mt-9 mb-2">◉ SNOWSTORM FLAVORS · 30+</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-5 gap-x-9">
            {snowGroups.map((g) => (
              <div key={g.h}>
                <h4 className="font-display uppercase text-[13px] tracking-[0.12em] mb-2 text-lime">{g.h}</h4>
                <ul className="list-none m-0 p-0">
                  {g.items.map((it) => (
                    <li key={it} className="py-1.5 text-[14px] border-b border-cream/15">{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mono mt-8 text-[#cfc9bd]">★ Extra cards · +$2.00 each · Mix any flavors you like.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">
            <div className="border-[1.5px] border-cream">
              <h4 className="font-display uppercase text-[13px] tracking-[0.14em] py-3 px-4 bg-cream text-ink m-0">Add-ins / mix-ins</h4>
              {[["Raspberry · Cherry","+$2.00"],["Hot Fudge · Banana","+$2.00"],["Caramel · Peanut Butter","+$2.00"],["Marshmallow","+$2.00"]].map(([l,p])=>(
                <div key={l} className="flex justify-between items-baseline px-4 py-2.5 border-t border-dashed border-cream/20"><span>{l}</span><span className="font-mono text-[13px] tracking-[0.04em]">{p}</span></div>
              ))}
            </div>
            <div className="border-[1.5px] border-cream">
              <h4 className="font-display uppercase text-[13px] tracking-[0.14em] py-3 px-4 bg-cream text-ink m-0">Add-ins to soft serve only</h4>
              {[["Coffee","+$2.00"],["Mint","+$2.00"],["Vanilla","+$2.00"],["Want more options? Just ask.","—"]].map(([l,p])=>(
                <div key={l} className="flex justify-between items-baseline px-4 py-2.5 border-t border-dashed border-cream/20"><span>{l}</span><span className="font-mono text-[13px] tracking-[0.04em]">{p}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 CLASSICS */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink" id="classics">
        <div className="wrap">
          <SecHead num="03" title="The Classics" side="$9.99 each · the favorites that never leave the menu" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
            {classics.map(([n, d]) => (
              <Item key={n} name={n} price="$9.99" desc={d} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 SPECIALTY */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink bg-cream" id="specialty">
        <div className="wrap">
          <SecHead num="04" title="Specialty Sundaes" side="$9.99 / $10.99 in a waffle bowl" />
          <p className="font-serif italic text-[16px] md:text-[17px] max-w-[62ch] m-0 mb-8 text-ink-2">
            Our specialty options are our biggest sundae options — bigger than a large sundae and topped with our favorite combinations. Substitutions allowed, but if you aren't interested in any of these combos, you can always pick a base flavor and build your own.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t-[1.5px] border-l-[1.5px] border-ink">
            {specialty.map(([n, d], i) => (
              <div key={n} className={`border-r-[1.5px] border-b-[1.5px] border-ink p-5 flex flex-col gap-2 min-h-[200px] relative ${i % 2 === 0 ? "bg-cream" : "bg-paper"}`}>
                <span className="absolute top-3.5 right-4 font-mono text-[10px] tracking-[0.14em] text-ink-2/60">04 / {String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display uppercase text-[22px] leading-none m-0">{n}</h3>
                <p className="font-serif italic text-[14px] leading-[1.4] m-0 text-ink-2">{d}</p>
                <div className="font-mono text-[13px] tracking-[0.04em] mt-auto pt-2 border-t border-dashed border-ink/30">$9.99 · waffle +$1.00</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / 06 DRINKS + NOVELTIES */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink">
        <div className="wrap grid grid-cols-1 md:grid-cols-2 gap-9 md:gap-12">
          <div id="drinks">
            <header className="grid grid-cols-[auto_1fr] gap-4 items-end border-b-[1.5px] border-ink pb-3.5 mb-9">
              <div className="font-mono uppercase text-[11px] tracking-[0.18em] text-ink-2">05</div>
              <h2 className="font-display uppercase text-[clamp(32px,5vw,60px)] leading-[0.9] m-0">Drinks</h2>
            </header>
            <Item name="Pop or Stash" price="$1.13 / $3.17" desc="Bottled soda — Coke, Diet, Sprite. Hawaiian Punch, lemonade, sweet tea, unsweetened tea." />
            <Item name="Hawaiian Punch Lemonade" price="$4.53" desc="Hand-shaken in-house, served over ice." />
            <Item name="Float" price="$4.53 / $5.99 / $7.48" desc="Soft serve in your favorite soda. Comes in three sizes — small, medium, large." />
          </div>
          <div id="novelties">
            <header className="grid grid-cols-[auto_1fr] gap-4 items-end border-b-[1.5px] border-ink pb-3.5 mb-9">
              <div className="font-mono uppercase text-[11px] tracking-[0.18em] text-ink-2">06</div>
              <h2 className="font-display uppercase text-[clamp(32px,5vw,60px)] leading-[0.9] m-0">Novelties</h2>
            </header>
            {novelties.map(([n, p]) => <Item key={n} name={n} price={p} />)}
          </div>
        </div>
      </section>

      {/* 07 HOT FOOD */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink bg-lime-soft" id="hotfood">
        <div className="wrap">
          <SecHead num="07" title="Hot Food & Deli" side="Closes one hour before we close · all 100% plant-based" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-9">
            <div>
              <h3 className="display text-[22px] m-0 mb-1.5">On their own</h3>
              {hotMains.map(([n, p, d]) => <Item key={n} name={n} price={p} desc={d} veg />)}

              <h3 className="display text-[22px] mt-7 mb-1.5">Add a second dog</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
                {[["Plain Dog","+$4.00"],["Chicago Dog","+$5.50"],["Chili Cheese Dog","+$5.50"]].map(([n,p])=>(
                  <Item key={n} name={n} price={p} tight />
                ))}
              </div>

              <h3 className="display text-[22px] mt-7 mb-1.5">Make it a combo</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
                {[["Add chips & pop","+$2.50"],["Add chips & slush","+$3.50"],["Add chips & small shake","+$5.50"]].map(([n,p])=>(
                  <Item key={n} name={n} price={p} tight />
                ))}
              </div>
            </div>
            <aside>
              <div className="bg-pink text-cream border-[1.5px] border-ink p-6 relative">
                <span className="absolute -top-3 left-4 bg-ink text-cream font-mono uppercase text-[10px] tracking-[0.18em] py-1 px-2.5">★ THIS WEEK'S FEATURE</span>
                <h3 className="font-display uppercase text-[36px] md:text-[42px] leading-[0.9] mt-3.5 mb-2.5">Vegan Chili</h3>
                <p className="font-serif italic text-[16px] leading-[1.4] m-0 mb-4">Beans, walnut crumble, crushed tomato, smoked paprika &amp; ancho. Slow-simmered all day. Eat it solo or load it onto anything.</p>
                <span className="inline-block font-display text-[14px] bg-lime text-ink py-1.5 px-3 border-[1.5px] border-ink rounded-full">Cup $5 · Bowl $7</span>
              </div>
              <p className="mono mt-6 text-ink-2 max-w-[36ch] leading-[1.6]">↳ All hot food &amp; deli items end one hour before our scoop counter closes. Limited daily; reserve via online pickup if you can.</p>
            </aside>
          </div>
        </div>
      </section>

      {/* 08 ADD-ONS */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-ink" id="addons">
        <div className="wrap">
          <SecHead num="08" title="Add-Ons & Notes" side="Build any base into something taller" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-9">
            {[
              { h: "Toppings", rows: [["Sprinkles","$1.13"],["Krunch Kote","$1.13"],["Cone dip","$2.03"],["Whipped cream","$1.13"],["Nuts","$1.13"],["Fancy topping","$2.00"]] },
              { h: "Mix-ins", rows: [["Raspberry · Cherry","+$2.00"],["Hot Fudge · Banana","+$2.00"],["Caramel · Peanut Butter","+$2.00"],["Marshmallow","+$2.00"],["Coffee · Mint · Vanilla","+$2.00"],["Extra mix-in card","+$2.00"]] },
              { h: "Cones", rows: [["Sugar cone","+$2.49"],["Waffle cone","+$3.63"],["Gluten-free cone","+$3.17"],["Waffle bowl","market"],["Specialty in waffle bowl","+$1.00"]] },
            ].map((g) => (
              <div key={g.h} className="border-[1.5px] border-ink">
                <h4 className="font-display uppercase text-[13px] tracking-[0.14em] py-3 px-4 bg-ink text-paper m-0">{g.h}</h4>
                {g.rows.map(([l, p]) => (
                  <div key={l} className="flex justify-between items-baseline px-4 py-2.5 border-t border-dashed border-ink/25 text-[14.5px]">
                    <span>{l}</span><span className="font-mono text-[13px] tracking-[0.04em]">{p}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-5 pt-4 mt-8 border-t border-dashed border-ink/30 font-mono uppercase text-[11px] tracking-[0.12em] text-ink-2">
            <span className="inline-flex items-center gap-2"><span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-lime border-[1.5px] border-ink font-display text-[9px] text-ink">V</span> Plant-based · vegan</span>
            <span>★ Weekly rotational flavor</span>
            <span>↳ Subs &amp; swaps free</span>
            <span>◉ Hot food closes one hour before close</span>
          </div>
        </div>
      </section>

      {/* ORDER CTA */}
      <section className="py-14 md:py-20 bg-ink text-cream text-center border-b-[1.5px] border-ink" id="order">
        <div className="wrap">
          <div className="mono text-lime mb-3.5">★ SKIP THE LINE</div>
          <h2 className="font-display uppercase text-[clamp(48px,9vw,128px)] leading-[0.88] m-0 mb-5">Order online<br />for pickup.</h2>
          <p className="font-serif italic text-[18px] md:text-[20px] max-w-[54ch] mx-auto mb-7 text-[#cfc9bd]">Pints, novelties, hot food &amp; specialty sundaes — same-day pickup, hot items hot, cold items cold.</p>
          <div className="flex gap-3 flex-wrap justify-center">
            <a href="#" className="inline-flex items-center gap-2.5 px-4 py-3 border-[1.5px] rounded-full font-display text-[12px] tracking-[0.08em] bg-lime text-ink border-lime">◉ ORDER PICKUP</a>
            <a href="#" className="inline-flex items-center gap-2.5 px-4 py-3 border-[1.5px] rounded-full font-display text-[12px] tracking-[0.08em] bg-transparent text-cream border-cream">↓ DOWNLOAD PDF MENU</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
