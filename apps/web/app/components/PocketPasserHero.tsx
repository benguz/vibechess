const POCKET_PASSER_URL = "https://pocketpasser.io";

/** More games from the same team, listed under the Pocket Passer hero in this order. */
const MORE_GAMES = [
  {
    name: "Warbro",
    emoji: "⚔️",
    url: "https://warbro.io",
    host: "warbro.io",
    blurb: "Lead armies with your voice.",
  },
  {
    name: "Swim Stars",
    emoji: "🏊",
    url: "https://swimstars.io",
    host: "swimstars.io",
    blurb:
      "Customize your swimmer, swim freestyle, race friends and face a rival in the Challengers Series.",
  },
];

interface PocketPasserHeroProps {
  /**
   * Heading element for the headline. Use "h1" when the hero is the page's
   * main heading; SEO pages keep their keyword as the h1 and pass "p" here.
   */
  headingAs?: "h1" | "p";
}

export function PocketPasserHero({ headingAs = "h1" }: PocketPasserHeroProps) {
  const Heading = headingAs;

  return (
    <section className="w-full flex flex-col items-center text-center">
      <a
        href={POCKET_PASSER_URL}
        className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-sm font-semibold hover:bg-emerald-500/20 transition-colors"
      >
        <span aria-hidden="true">🏈</span> New: Pocket Passer
      </a>
      <Heading
        className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
        style={{
          background:
            "linear-gradient(to right, rgb(52, 211, 153), rgb(250, 204, 21))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Think you can outread an NFL quarterback?
      </Heading>
      <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl">
        Replay real NFL plays, make the read yourself, and see how your
        decisions stack up against the pros. Six fresh snaps every day.
      </p>
      <a
        href={POCKET_PASSER_URL}
        className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-full font-bold text-lg hover:from-emerald-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl"
      >
        🏈 Play today&apos;s 6 snaps
      </a>
      <a
        href={POCKET_PASSER_URL}
        className="mt-3 text-sm text-gray-500 hover:text-gray-300 transition-colors"
      >
        pocketpasser.io →
      </a>
      <div className="mt-10 w-full max-w-2xl flex flex-col gap-3">
        {MORE_GAMES.map((game) => (
          <a
            key={game.url}
            href={game.url}
            className="flex items-center gap-4 px-5 py-4 rounded-2xl border border-gray-800 bg-gray-900/40 text-left hover:border-gray-600 hover:bg-gray-900/70 transition-colors"
          >
            <span className="text-3xl" aria-hidden="true">
              {game.emoji}
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-lg font-bold text-white">
                {game.name}
              </span>
              <span className="block text-sm text-gray-400">{game.blurb}</span>
            </span>
            <span className="text-sm text-gray-500 whitespace-nowrap">
              {game.host} →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
