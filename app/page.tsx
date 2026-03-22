import Link from "next/link";

const doors = [
  {
    title: "Work",
    href: "/work",
    description:
      "Built things worth keeping on the bench — selected projects, systems, and experiments that survived contact with reality.",
    image: "/C138-B LAB3.png",
    imageLabel: "Workbench",
  },
  {
    title: "Lab Notes",
    href: "/lab-notes",
    description:
      "Process logs, breakdowns, failed experiments, architecture notes, and what the lab learned the hard way.",
    image: "/C138-B LAB2.png",
    imageLabel: "Field log",
  },
  {
    title: "Thoughts",
    href: "/thoughts",
    description:
      "Raw transmissions: fragments, observations, ideas, and signals that are still hot from the machine.",
    image: "/C138-B LAB.png",
    imageLabel: "Signal feed",
  },
];

const latest = [
  {
    label: "Latest Work",
    title: "Workbench is being rebuilt",
    body:
      "Project cards and case studies will live here once the lab layout is stable.",
    href: "/work",
    image: "/C138-B LAB3.png",
    imageLabel: "Workbench",
  },
  {
    label: "Latest Note",
    title: "Lab notes are coming online",
    body:
      "This section will hold breakdowns, experiments, and postmortems — more structure than thoughts, less polish than portfolio.",
    href: "/lab-notes",
    image: "/C138-B LAB2.png",
    imageLabel: "Logbook",
  },
  {
    label: "Latest Thought",
    title: "Signals are already archived",
    body:
      "The thoughts page is the most alive part of the site right now — the closest thing to live transmissions from the lab.",
    href: "/thoughts",
    image: "/C138-B LAB.png",
    imageLabel: "Transmission",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#06080c] text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ambient-haze absolute inset-0 opacity-90" />
        <div className="ambient-dust absolute inset-0 opacity-40" />
        <div className="ambient-grid absolute inset-0 opacity-[0.05] mix-blend-screen" />
        <div className="ambient-scanline absolute inset-0 opacity-[0.03]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.12),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.08),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.84)_0%,rgba(3,5,8,0.72)_42%,rgba(3,5,8,0.92)_100%)]" />
      </div>

      <section className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-center gap-8 px-5 py-8 md:px-8 md:py-10 xl:grid xl:grid-cols-[1.02fr_0.98fr] xl:items-center xl:gap-12 xl:px-10">
        <div className="order-2 xl:order-1">
          <div
            className="mb-4 inline-flex rounded-md bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_18px_rgba(0,0,0,0.22)] md:text-xs"
            style={{ fontFamily: "sour_gummy, sans-serif" }}
          >
            C138-B Laboratory
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[0.94] tracking-tight md:text-6xl xl:text-7xl">
            Projects, notes, experiments, and transmissions from the lab.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/72 md:text-base xl:text-lg">
            A digital lab for systems, side quests, half-dangerous ideas, and the artifacts worth keeping after the smoke clears.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-3 xl:-mr-20 xl:relative xl:z-20">
            {doors.map((door) => (
              <Link
                key={door.title}
                href={door.href}
                className="group overflow-hidden rounded-lg bg-[linear-gradient(180deg,rgba(18,22,29,0.84),rgba(9,12,18,0.88))] shadow-[0_16px_32px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <div className="relative h-16 overflow-hidden md:h-20">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-55 transition duration-300 group-hover:scale-[1.03] group-hover:opacity-65"
                    style={{ backgroundImage: `url('${door.image}')` }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.22)_0%,rgba(3,5,8,0.78)_92%)]" />
                  <div className="absolute left-3 top-3 rounded-full bg-black/35 px-2 py-0.5 text-[10px] uppercase tracking-[0.24em] text-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    {door.imageLabel}
                  </div>
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-lg font-semibold md:text-xl">{door.title}</h2>
                    <span className="text-sm text-white/40 transition group-hover:text-red-400">↗</span>
                  </div>
                  <p className="text-sm leading-6 text-white/66">{door.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="order-1 xl:order-2">
          <div className="relative mx-auto max-w-3xl xl:max-w-none">
            <div className="absolute -inset-4 bg-[radial-gradient(circle_at_center,rgba(120,188,255,0.12),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,64,64,0.08),transparent_35%)] blur-3xl" />
            <div
              className="group relative aspect-[16/11] overflow-hidden bg-cover bg-center shadow-[0_36px_90px_rgba(0,0,0,0.48)] md:aspect-[16/10] xl:aspect-[16/9]"
              style={{
                backgroundImage: "url('/martha-lab-hero-v1.jpg')",
                backgroundPosition: "center top",
              }}
            >
              <div className="hero-sweep absolute inset-0 opacity-80" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,5,8,0.82)_0%,rgba(3,5,8,0.55)_30%,rgba(3,5,8,0.16)_62%,rgba(3,5,8,0.38)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.10)_0%,rgba(8,12,18,0.18)_65%,rgba(5,7,10,0.42)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(118,181,255,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,76,76,0.10),transparent_22%)]" />

              <div className="relative flex h-full flex-col justify-between p-4 md:p-6 xl:p-7">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/42 md:text-xs">
                  <span>Lab entrance</span>
                  <span>Martha / On site</span>
                </div>

                <div className="max-w-[11rem] rounded-md bg-black/30 px-3 py-2 text-[11px] leading-5 text-white/62 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_28px_rgba(0,0,0,0.28)] backdrop-blur-[6px] md:max-w-[13rem] md:text-xs">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-white/42">Scene note</div>
                  <div className="mt-1">Operator on site.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 pb-14 md:px-8 xl:px-10">
        <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(10,13,18,0.68),rgba(7,10,14,0.82))] px-5 py-6 shadow-[0_30px_70px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.03)] md:px-6 md:py-7">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.22] mix-blend-screen md:opacity-[0.14]">
              <div
                className="absolute inset-0 bg-cover bg-center blur-[18px] md:blur-[26px]"
                style={{ backgroundImage: "url('/martha-variants/lab-observation-wide.jpg')" }}
              />
            </div>
            <div className="hidden md:block absolute inset-0 opacity-[0.18] mix-blend-multiply">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/martha-variants/lab-observation-wide.jpg')" }}
              />
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(90,148,220,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(196,54,54,0.08),transparent_22%),linear-gradient(180deg,rgba(4,6,9,0.20)_0%,rgba(4,6,9,0.45)_100%)]" />
          </div>

          <div className="relative grid gap-5 xl:grid-cols-[0.98fr_1.02fr]">
            <div className="bg-[linear-gradient(180deg,rgba(16,21,28,0.78),rgba(9,12,17,0.86))] p-5 shadow-[0_16px_34px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] md:p-6">
              <div className="grid gap-5 md:grid-cols-[1.08fr_0.92fr] md:items-stretch">
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-white/44 md:text-xs">About the lab</p>
                  <h2 className="text-2xl font-semibold">Not a portfolio. Not exactly a blog.</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
                    C138-B is a personal lab for building systems, logging experiments, storing notes, and publishing the occasional transmission. Some things here are finished. Some are unstable. That’s part of the point.
                  </p>
                  <Link
                    href="/about"
                    className="mt-6 inline-flex rounded-md bg-white/[0.045] px-4 py-2.5 text-sm text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_20px_rgba(0,0,0,0.18)] transition hover:bg-white/[0.07] hover:text-white"
                  >
                    Read the lab briefing
                  </Link>
                </div>

                <div className="grid gap-4 md:grid-rows-[1fr_auto]">
                  <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(15,19,25,0.74),rgba(8,11,16,0.82))] shadow-[0_18px_34px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-78"
                      style={{ backgroundImage: "url('/martha-variants/lab-presence-panel.jpg')" }}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.15)_0%,rgba(3,5,8,0.72)_100%)]" />
                    <div className="absolute left-3 top-3 rounded-full bg-black/35 px-2 py-1 text-[10px] uppercase tracking-[0.24em] text-white/52 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      Lab presence
                    </div>
                  </div>
                  <div className="hidden bg-[linear-gradient(180deg,rgba(15,19,25,0.62),rgba(8,10,14,0.80))] p-3 text-[11px] leading-5 text-white/58 shadow-[0_14px_28px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.04)] md:block">
                    A quieter dock for future Martha panel placements, status chips, or section-bound figure moments.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[linear-gradient(180deg,rgba(15,19,25,0.76),rgba(8,11,16,0.86))] p-5 shadow-[0_16px_34px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] md:p-6">
              <div className="mb-5 grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/44 md:text-xs">Latest from the lab</p>
                  <h2 className="mt-2 text-2xl font-semibold">What’s live right now</h2>
                </div>
                <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(15,19,25,0.68),rgba(8,11,16,0.82))] px-4 py-3 shadow-[0_16px_28px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div
                    className="absolute inset-y-0 right-0 w-[42%] bg-cover bg-center opacity-72"
                    style={{ backgroundImage: "url('/martha-variants/lab-figure-slice.jpg')" }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,14,0.86)_0%,rgba(7,10,14,0.52)_55%,rgba(7,10,14,0.18)_100%)]" />
                  <div className="relative max-w-[68%]">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">Observation rail</p>
                    <p className="mt-2 text-xs leading-5 text-white/62">
                      Alternate stills now support the lower section so the page feels inhabited, not just illustrated once and abandoned.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {latest.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="overflow-hidden bg-[linear-gradient(180deg,rgba(17,22,30,0.78),rgba(8,11,16,0.88))] shadow-[0_16px_32px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.06)]"
                  >
                    <div className="relative h-14 overflow-hidden md:h-16">
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-52"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.18)_0%,rgba(3,5,8,0.78)_100%)]" />
                      <div className="absolute left-3 top-3 rounded-full bg-black/35 px-2 py-0.5 text-[10px] uppercase tracking-[0.24em] text-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                        {item.imageLabel}
                      </div>
                    </div>
<<<<<<< HEAD
                    <div className="p-4">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/38">{item.label}</p>
                      <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-white/64">{item.body}</p>
                    </div>
                  </Link>
                ))}
=======
                  </div>
                </div>

                <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
                  {latest.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="group relative overflow-hidden rounded-[1.35rem] bg-[linear-gradient(180deg,rgba(15,22,31,0.94),rgba(13,19,28,0.86)_52%,rgba(10,15,22,0.82))] p-4 shadow-[0_20px_56px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(183,216,255,0.05)] transition hover:bg-[linear-gradient(180deg,rgba(18,28,39,0.96),rgba(14,21,31,0.9)_52%,rgba(11,17,25,0.86))] hover:shadow-[0_24px_64px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(195,221,255,0.1)] sm:p-5"
                    >
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(165,211,255,0.08),transparent_20%,transparent_72%,rgba(0,0,0,0.2))]" />
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent)]" />
                      <div className="pointer-events-none absolute -right-6 top-6 h-20 w-20 rounded-full bg-[#6fa8ff]/[0.08] blur-2xl transition group-hover:bg-[#7bb1ff]/[0.12]" />
                      <div className="relative overflow-hidden rounded-[1rem] border border-white/6 bg-[linear-gradient(180deg,rgba(10,16,24,0.9),rgba(8,12,18,0.78))] shadow-[0_18px_42px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(196,222,255,0.05)]">
                        <div className="relative aspect-[16/8]">
                          <div
                            className="absolute inset-0 bg-cover opacity-[0.5] saturate-[0.82] transition duration-300 group-hover:scale-[1.03] group-hover:opacity-[0.6]"
                            style={{
                              backgroundImage: `url('${item.thumbnail.src}')`,
                              backgroundPosition: item.thumbnail.position,
                            }}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,17,0.08),rgba(7,11,17,0.32)_46%,rgba(7,11,17,0.92))]" />
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />
                          <div className="absolute left-3 top-3 rounded-full border border-white/8 bg-[rgba(8,12,18,0.6)] px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-white/48 backdrop-blur-md">
                            {item.thumbnail.caption}
                          </div>
                        </div>
                      </div>
                      <div className="relative mt-3.5">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#9cb7d9]/55 sm:text-xs sm:tracking-[0.24em]">
                          {item.label}
                        </p>
                        <h3 className="mt-2.5 text-base font-medium text-[#f4f8ff] sm:mt-3 sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-6 text-[#d6e3f5]/68 sm:mt-3">
                          {item.body}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
>>>>>>> f8ef3a4 (Add subtle homepage card thumbnails)
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
