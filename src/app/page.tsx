const demoMatches = [
  { league: "Demo Lig", home: "Takım A", away: "Takım B", time: "20:00" },
  { league: "Demo Lig", home: "Takım C", away: "Takım D", time: "21:30" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-4">
      <header className="flex items-center justify-between border-b border-line pb-4">
        <h1 className="text-xl font-bold">
          MATCH<span className="text-brand">LAB</span> AI
        </h1>
        <span className="rounded bg-panel px-2 py-1 text-xs text-gray-400">
          Aşama 1
        </span>
      </header>

      <div className="my-4 rounded border border-yellow-700 bg-yellow-950/30 p-3 text-sm text-yellow-200">
        Bu sayfadaki maçlar DEMO verisidir. Gerçek veri Aşama 4'te bağlanacak.
      </div>

      <h2 className="mb-2 text-sm font-semibold text-gray-400">
        Bugünün maçları
      </h2>
      <ul className="space-y-2">
        {demoMatches.map((m, i) => (
          <li key={i} className="rounded border border-line bg-panel p-3">
            <div className="text-xs text-gray-500">{m.league}</div>
            <div className="flex justify-between">
              <span>
                {m.home} - {m.away}
              </span>
              <span className="text-brand">{m.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
