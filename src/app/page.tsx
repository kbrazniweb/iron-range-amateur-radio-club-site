const specialties = [
  "Digital Modes",
  "General Interest",
  "Public Service / Emergency",
  "Repeaters",
  "VHF / UHF",
];

const services = [
  "Entry-level license classes",
  "License test sessions",
  "On-the-air bulletins",
  "Repeater access",
];

const repeaters = [
  {
    site: "Iron River",
    place: "Ski Brule Mountain",
    frequency: "-145.17",
    tone: "107.2 TSQ",
    details: "Wires X 65384, Echolink 90611",
  },
  {
    site: "Crystal Falls",
    place: "Iron County Court House",
    frequency: "-145.23",
    tone: "107.2 TSQ",
    details: "Wires X",
  },
  {
    site: "Land O Lakes",
    place: "Wisconsin",
    frequency: "-145.39",
    tone: "114.8",
    details: "Linked repeater",
  },
  {
    site: "Arbor Vita",
    place: "Wisconsin",
    frequency: "+146.355",
    tone: "114.8",
    details: "Linked repeater",
  },
];

const officers = [
  {
    name: "Paul R. Penkivech",
    call: "W8YNY",
    roles: "Contact, Treasurer",
    initials: "PP",
  },
  {
    name: "Michael Nies",
    call: "KA9RAB",
    roles: "President",
    initials: "MN",
  },
  {
    name: "Dan R. Waters",
    call: "AA9JG",
    roles: "Secretary",
    initials: "DW",
  },
  {
    name: "Scott G. Strom",
    call: "KE8GUB",
    roles: "Vice President",
    initials: "SS",
  },
  {
    name: "Alma L. Baumgartner",
    call: "KC8ZIM",
    roles: "Editor",
    initials: "AB",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#787774]">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F6F3] text-[#111111]">
      <section className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-12 px-5 py-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
        <div className="flex flex-col justify-between gap-16 border-b border-[#EAEAEA] pb-10 lg:border-r lg:border-b-0 lg:pr-12 lg:pb-0">
          <nav className="flex items-center justify-between text-sm text-[#787774]">
            <a className="font-medium text-[#111111]" href="#top">
              N8LVQ
            </a>
            <a
              className="underline decoration-[#C8C8C2] transition hover:text-[#111111]"
              href="mailto:paul.w8yny@fast-air.net"
            >
              Contact
            </a>
          </nav>

          <div id="top" className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-[#787774]">
              ARRL affiliated since Sep 10, 1983
            </p>
            <h1 className="font-serif text-6xl leading-[0.95] tracking-normal text-[#111111] sm:text-7xl lg:text-8xl">
              Iron Range Amateur Radio Club
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-8 text-[#2F3437]">
              A 501(c)(3) amateur radio club serving Iron County and the western
              Upper Peninsula through repeaters, licensing, emergency service,
              and on-air learning.
            </p>
          </div>

          <div className="grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <p className="text-[#787774]">Call sign</p>
              <p className="mt-1 font-mono text-lg">N8LVQ</p>
            </div>
            <div>
              <p className="text-[#787774]">Section</p>
              <p className="mt-1 font-mono text-lg">MI</p>
            </div>
            <div>
              <p className="text-[#787774]">Members</p>
              <p className="mt-1 font-mono text-lg">30</p>
            </div>
          </div>
        </div>

        <div className="flex items-center lg:pl-4">
          <div className="w-full rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-5 sm:p-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#F7F6F3]">
              <div className="absolute inset-x-8 top-10 h-px bg-[#DADAD4]" />
              <div className="absolute inset-x-12 top-24 h-px bg-[#DADAD4]" />
              <div className="absolute inset-x-16 top-40 h-px bg-[#DADAD4]" />
              <div className="absolute bottom-10 left-1/2 h-[70%] w-px -translate-x-1/2 bg-[#111111]" />
              <div className="absolute bottom-10 left-1/2 h-[36%] w-px origin-bottom -translate-x-1/2 rotate-[-34deg] bg-[#111111]" />
              <div className="absolute bottom-10 left-1/2 h-[36%] w-px origin-bottom -translate-x-1/2 rotate-[34deg] bg-[#111111]" />
              <div className="absolute bottom-10 left-1/2 h-12 w-28 -translate-x-1/2 rounded-t-lg border border-b-0 border-[#111111]" />
              <div className="absolute bottom-24 left-1/2 h-44 w-44 -translate-x-1/2 rounded-[50%] border border-[#CFD8D2]" />
              <div className="absolute right-6 bottom-14 left-6 rounded-lg border border-[#EAEAEA] bg-[#FBFBFA]/95 p-5">
                <p className="font-mono text-sm text-[#787774]">Repeater net</p>
                <p className="mt-2 font-serif text-4xl">145 MHz</p>
                <p className="mt-3 max-w-sm text-sm leading-6 text-[#2F3437]">
                  Linked coverage across Iron River, Crystal Falls, Land O
                  Lakes, and Arbor Vita.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
        <div>
          <SectionLabel>Meeting</SectionLabel>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Third Tuesday each month at 6PM Central.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-6">
            <p className="text-sm text-[#787774]">Meeting place</p>
            <p className="mt-3 text-2xl font-medium">Iron County Museum</p>
            <p className="mt-2 leading-7 text-[#2F3437]">
              Caspian, Michigan 49915. All are welcome to attend.
            </p>
          </div>
          <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-6">
            <p className="text-sm text-[#787774]">Club contact</p>
            <p className="mt-3 text-2xl font-medium">Paul R. Penkivech</p>
            <p className="mt-2 font-mono text-sm text-[#2F3437]">W8YNY</p>
            <a
              className="mt-4 block underline decoration-[#C8C8C2] transition hover:text-[#787774]"
              href="mailto:paul.w8yny@fast-air.net"
            >
              paul.w8yny@fast-air.net
            </a>
            <a
              className="mt-2 block underline decoration-[#C8C8C2] transition hover:text-[#787774]"
              href="tel:+19062653659"
            >
              (906) 265-3659
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-[#EAEAEA] bg-[#FBFBFA]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <div>
            <SectionLabel>About</SectionLabel>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Radio practice, public service, and local technical community.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-[#2F3437]">
            <p>
              The Iron Range Amateur Radio Club is a 501(c)(3) organization with
              club meetings on the third Tuesday of each month at 6PM Central
              Time.
            </p>
            <p>
              The club supports digital modes, general amateur radio interest,
              public service and emergency communication, VHF/UHF operations,
              and a regional repeater network.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {specialties.map((specialty) => (
                <span
                  className="rounded-md border border-[#DDE5DD] bg-[#EEF4EF] px-3 py-2 text-sm text-[#2F3437]"
                  key={specialty}
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>Repeaters</SectionLabel>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Linked coverage across the region.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#787774]">
            Club repeater details are also referenced on Repeaterbook.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {repeaters.map((repeater) => (
            <article
              className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-5"
              key={`${repeater.site}-${repeater.frequency}`}
            >
              <p className="font-mono text-3xl tracking-normal">
                {repeater.frequency}
              </p>
              <h3 className="mt-6 text-xl font-medium">{repeater.site}</h3>
              <p className="mt-1 text-sm text-[#787774]">{repeater.place}</p>
              <div className="mt-6 border-t border-[#EAEAEA] pt-4 text-sm leading-6 text-[#2F3437]">
                <p>{repeater.tone}</p>
                <p>{repeater.details}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-12">
        <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-6 sm:p-8">
          <SectionLabel>Services</SectionLabel>
          <div className="grid gap-4">
            {services.map((service) => (
              <div
                className="flex items-center justify-between border-b border-[#EAEAEA] pb-4 last:border-b-0 last:pb-0"
                key={service}
              >
                <p className="text-lg">{service}</p>
                <span className="font-mono text-sm text-[#787774]">N8LVQ</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-6 sm:p-8">
          <SectionLabel>Club statistics</SectionLabel>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Club members", "30"],
              ["Voting members", "30"],
              ["Licensed voting members", "30"],
              ["ARRL voting members", "20"],
            ].map(([label, value]) => (
              <div className="border-t border-[#EAEAEA] pt-4" key={label}>
                <p className="font-mono text-3xl">{value}</p>
                <p className="mt-2 text-sm leading-5 text-[#787774]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#EAEAEA] bg-[#FBFBFA]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-9 max-w-2xl">
            <SectionLabel>Officers</SectionLabel>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Club leadership by call sign.
            </h2>
            <p className="mt-4 leading-7 text-[#787774]">
              The public ARRL listing uses placeholder images for officers, so
              these cards use names, roles, and call signs from the listing.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {officers.map((officer) => (
              <article
                className="rounded-xl border border-[#EAEAEA] bg-[#F7F6F3] p-5"
                key={officer.call}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-[#EAEAEA] bg-[#FBFBFA] font-serif text-2xl">
                  {officer.initials}
                </div>
                <p className="mt-5 font-mono text-sm text-[#787774]">
                  {officer.call}
                </p>
                <h3 className="mt-2 text-xl leading-tight font-medium">
                  {officer.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#2F3437]">
                  {officer.roles}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-[#787774] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>
          Iron Range Amateur Radio Club, Inc. Data last listed Nov 21, 2023.
        </p>
        <a
          className="underline decoration-[#C8C8C2] transition hover:text-[#111111]"
          href="https://www.arrl.org/Groups/view/iron-range-amateur-radio-club-inc"
          rel="noopener noreferrer"
          target="_blank"
        >
          Source: ARRL club listing
        </a>
      </footer>
    </main>
  );
}
