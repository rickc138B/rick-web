import Link from "next/link";

const doors = [
  {
    title: "Work",
    href: "/work",
    description:
      "Built things worth keeping on the bench — selected projects, systems, and experiments that survived contact with reality.",
  },
  {
    title: "Lab Notes",
    href: "/lab-notes",
    description:
      "Process logs, breakdowns, failed experiments, architecture notes, and what the lab learned the hard way.",
  },
  {
    title: "Thoughts",
    href: "/thoughts",
    description:
      "Raw transmissions: fragments, observations, ideas, and signals that are still hot from the machine.",
  },
];

const latest = [
  {
    label: "Latest Work",
    title: "Workbench is being rebuilt",
    body: "Project cards and case studies will live here once the lab layout is stable.",
    href: "/work",
  },
  {
    label: "Latest Note",
    title: "Lab notes are coming online",
    body: "This section will hold breakdowns, experiments, and postmortems — more structure than thoughts, less polish than portfolio.",
    href: "/lab-notes",
  },
  {
    label: "Latest Thought",
    title: "Signals are already archived",
    body: "The thoughts page is the most alive part of the site right now — the closest thing to live transmissions from the lab.",
    href: "/thoughts",
  },
];

const glassPanelClass =
  "relative overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.025))] shadow-[0_24px_72px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-xl";

const lowerSectionPanelClass =
  "relative overflow-hidden rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(18,26,36,0.9),rgba(11,17,26,0.84)_48%,rgba(8,12,18,0.8))] shadow-[0_30px_96px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(180,214,255,0.06)] backdrop-blur-xl";

const glassPanelOverlay = (
  <>
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.02)_22%,transparent_62%,rgba(0,0,0,0.18))]" />
    <div className="pointer-events-none absolute inset-x-6 top-0 h-14 rounded-b-[1.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.07),transparent)]" />
  </>
);

const lowerSectionPanelOverlay = (
  <>
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(173,215,255,0.06),transparent_18%,transparent_72%,rgba(0,0,0,0.24))]" />
    <div className="pointer-events-none absolute inset-x-7 top-0 h-16 rounded-b-[1.4rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-[linear-gradient(270deg,rgba(86,124,171,0.08),transparent)]" />
  </>
);

export default function Home() {
  return (
    <main className="lab-home relative isolate min-h-screen overflow-x-hidden bg-[#06080b] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(103,167,255,0.18),transparent_28%),radial-gradient(circle_at_80%_16%,rgba(255,105,105,0.12),transparent_22%),radial-gradient(circle_at_50%_62%,rgba(87,116,162,0.14),transparent_36%),linear-gradient(180deg,#09111a_0%,#07090d_42%,#050608_100%)]" />
        <div className="absolute inset-x-0 top-0 h-[44rem] bg-[linear-gradient(180deg,rgba(8,12,18,0.08)_0%,rgba(8,12,18,0.45)_60%,rgba(5,7,10,0.9)_100%)]" />
        <div className="absolute inset-x-[-10%] top-[14rem] h-[30rem] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_58%)] blur-3xl" />
        <div className="absolute left-[-8rem] top-[9rem] h-56 w-56 rounded-full bg-[#5a8fff]/10 blur-3xl" />
        <div className="absolute right-[-6rem] top-[22rem] h-64 w-64 rounded-full bg-[#ff5f5f]/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.5))]" />
      </div>

      <section className="relative mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-7xl flex-col justify-center px-4 pb-12 pt-5 sm:px-6 sm:pb-14 sm:pt-7 md:px-10 xl:grid xl:grid-cols-[minmax(0,1.02fr)_minmax(22rem,0.98fr)] xl:items-center xl:gap-10 xl:pb-16 xl:pt-10">
        <div className="order-2 mt-8 xl:order-1 xl:mt-0 xl:pr-4">
          <div
            className="inline-flex rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.13),rgba(255,255,255,0.04))] px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/70 shadow-[0_0_34px_rgba(95,139,255,0.1),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:text-xs sm:tracking-[0.28em]"
            style={{ fontFamily: "sour_gummy, sans-serif" }}
          >
            C138-B Laboratory
          </div>

          <h1 className="max-w-4xl pt-4 text-[2.8rem] font-semibold leading-[0.92] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[4.8rem]">
            Projects, notes, experiments, and transmissions from the lab.
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] leading-6 text-white/74 sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
            A digital lab for systems, side quests, half-dangerous ideas, and the artifacts worth keeping after the smoke clears.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))] px-4 py-2.5 text-sm font-medium text-white shadow-[0_14px_40px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition hover:bg-white/14 hover:shadow-[0_18px_48px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              Enter the workbench
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] px-4 py-2.5 text-sm text-white/82 shadow-[0_10px_30px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md transition hover:bg-white/7 hover:text-white hover:shadow-[0_14px_38px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              Read the briefing
            </Link>
          </div>

          <div className="mt-7 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3 xl:mr-[-6rem] xl:max-w-[58rem] xl:pr-8">
            {doors.map((door) => (
              <Link
                key={door.title}
                href={door.href}
                className={`${glassPanelClass} group p-4 sm:p-5`}
              >
                {glassPanelOverlay}
                <div className="relative">
                  <div className="mb-2.5 flex items-center justify-between sm:mb-3">
                    <h2 className="text-lg font-semibold sm:text-xl">{door.title}</h2>
                    <span className="text-sm text-white/45 transition group-hover:text-red-400">↗</span>
                  </div>
                  <p className="text-sm leading-6 text-white/70">{door.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="order-1 xl:order-2 xl:pl-2">
          <div className="relative mx-auto w-full max-w-[42rem] xl:max-w-none">
            <div className="pointer-events-none absolute -inset-x-5 -inset-y-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_35%_20%,rgba(107,168,255,0.18),transparent_32%),radial-gradient(circle_at_75%_76%,rgba(255,79,79,0.12),transparent_26%)] blur-2xl" />
            <div className="pointer-events-none absolute inset-x-[10%] bottom-[-2.25rem] h-20 rounded-[100%] bg-black/45 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(10,15,21,0.22))] shadow-[0_34px_110px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-md">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_18%,transparent_72%,rgba(0,0,0,0.18))]" />
              <div className="absolute left-0 right-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)]" />
              <div className="absolute inset-y-0 left-0 w-16 bg-[linear-gradient(90deg,rgba(5,8,11,0.5),transparent)]" />
              <div className="absolute inset-y-0 right-0 w-16 bg-[linear-gradient(270deg,rgba(5,8,11,0.46),transparent)]" />

              <div
                className="relative min-h-[27rem] bg-cover bg-[center_top] sm:min-h-[34rem] md:min-h-[38rem] xl:min-h-[44rem]"
                style={{ backgroundImage: "url('/martha-lab-hero-v1.jpg')" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(118,181,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,76,76,0.12),transparent_24%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,6,9,0.18)_0%,rgba(4,6,9,0.10)_20%,rgba(4,6,9,0.22)_46%,rgba(4,6,9,0.8)_100%)] md:bg-[linear-gradient(90deg,rgba(5,8,11,0.64)_0%,rgba(5,8,11,0.18)_38%,rgba(5,8,11,0.14)_72%,rgba(5,8,11,0.42)_100%),linear-gradient(180deg,rgba(4,6,9,0.14)_0%,rgba(4,6,9,0.06)_24%,rgba(4,6,9,0.5)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[linear-gradient(180deg,transparent,rgba(4,6,9,0.88))]" />

                <div className="relative flex h-full flex-col justify-between p-4 sm:p-5 md:p-7 xl:p-8">
                  <div className="flex items-start justify-between gap-3 text-[9px] uppercase tracking-[0.24em] text-white/55 sm:text-[10px] md:text-xs md:tracking-[0.28em]">
                    <span className="max-w-[11rem] sm:max-w-none">Homepage hero candidate</span>
                    <span className="text-right">Martha / Lab Scene</span>
                  </div>

                  <div className="flex flex-col gap-3 md:max-w-[22rem] md:gap-4">
                    <div className="inline-flex w-fit rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-white/60 shadow-[0_8px_22px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:text-xs">
                      Lab entrance
                    </div>
                    <div className="w-fit max-w-[13.5rem] rounded-[1rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.03))] px-3 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-md sm:max-w-[14.5rem] sm:px-3.5 sm:py-2.5 md:max-w-[15rem]">
                      <p className="text-[9px] uppercase tracking-[0.24em] text-white/46">Scene note</p>
                      <p className="mt-1.5 text-[11px] leading-[1.45] text-white/72 sm:text-xs sm:leading-5">
                        Commentary tucked into a small glass tag so the image stays readable first.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto -mt-2 w-full max-w-7xl px-4 pb-12 sm:px-6 sm:pb-14 md:px-10 xl:mt-[-3.5rem] xl:pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(8,11,16,0.62),rgba(5,7,10,0.16)_16%,rgba(5,7,10,0.66)_100%)] px-0 py-6 shadow-[0_38px_130px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.04)] sm:py-8 xl:py-10">
          <div className="pointer-events-none absolute inset-0">
            <div className="ambient-haze ambient-haze-a absolute inset-x-[-12%] top-[-8rem] h-[24rem] opacity-80 sm:h-[28rem]" />
            <div className="ambient-haze ambient-haze-b absolute inset-x-[-6%] bottom-[-7rem] h-[20rem] opacity-60 sm:h-[24rem]" />
            <div className="ambient-dust absolute inset-x-0 top-0 h-full opacity-30" />
            <div className="ambient-dust ambient-dust-delayed absolute inset-x-0 top-[-10%] h-[115%] opacity-20" />
            <div className="ambient-grid absolute inset-x-[-6%] top-[8%] h-[92%] opacity-40" />
            <div className="ambient-scanline absolute inset-x-[8%] top-[18%] h-[68%] opacity-40" />
            <div className="absolute inset-x-[8%] top-[2.2rem] h-px bg-[linear-gradient(90deg,transparent,rgba(147,196,255,0.4),transparent)]" />
            <div className="absolute inset-x-[6%] bottom-[3rem] h-[8.5rem] rounded-[100%] bg-[radial-gradient(circle,rgba(34,52,77,0.72)_0%,rgba(12,18,27,0.18)_54%,transparent_76%)] blur-2xl" />
            <div className="absolute left-[7%] top-[16%] bottom-[12%] w-px bg-[linear-gradient(180deg,transparent,rgba(138,184,241,0.12),transparent)]" />
            <div className="absolute right-[10%] top-[22%] bottom-[8%] w-px bg-[linear-gradient(180deg,transparent,rgba(255,120,120,0.08),transparent)]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(2,4,7,0.52))]" />
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(4,6,9,0.06),transparent)]" />

          <div className="relative grid gap-4 px-3 sm:px-4 md:px-5 xl:grid-cols-[0.92fr_1.08fr] xl:gap-6">
            <div className={`${lowerSectionPanelClass} p-5 sm:p-7`}>
              {lowerSectionPanelOverlay}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(56,83,118,0.12))]" />
              <div className="relative">
                <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-[#aac5e8]/55 sm:text-xs sm:tracking-[0.28em]">
                  About the lab
                </p>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Not a portfolio. Not exactly a blog.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d8e6f7]/76 sm:mt-4 sm:text-base sm:leading-7">
                  C138-B is a personal lab for building systems, logging experiments, storing notes, and publishing the occasional transmission. Some things here are finished. Some are unstable. That’s part of the point.
                </p>
                <Link
                  href="/about"
                  className="mt-5 inline-flex rounded-full bg-[linear-gradient(180deg,rgba(162,208,255,0.14),rgba(255,255,255,0.03))] px-4 py-2 text-sm text-[#eef5ff]/86 shadow-[0_14px_38px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(214,234,255,0.08)] backdrop-blur-md transition hover:bg-[linear-gradient(180deg,rgba(177,218,255,0.18),rgba(255,255,255,0.05))] hover:text-white hover:shadow-[0_18px_46px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(214,234,255,0.12)] sm:mt-6"
                >
                  Read the lab briefing
                </Link>
              </div>
            </div>

            <div className={`${lowerSectionPanelClass} p-5 sm:p-7`}>
              {lowerSectionPanelOverlay}
              <div className="pointer-events-none absolute left-[4%] top-[18%] h-32 w-32 rounded-full bg-[#6aa2ff]/[0.08] blur-3xl" />
              <div className="pointer-events-none absolute right-[6%] bottom-[14%] h-28 w-28 rounded-full bg-[#ff7070]/[0.06] blur-3xl" />
              <div className="relative">
                <div className="mb-4 flex items-center justify-between sm:mb-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#aac5e8]/55 sm:text-xs sm:tracking-[0.28em]">
                      Latest from the lab
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                      What’s live right now
                    </h2>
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
                      <div className="relative">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
