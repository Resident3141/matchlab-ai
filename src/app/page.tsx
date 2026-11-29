"use client";
import { useState } from "react";

type Match = {
  id: number;
  league: string;
  home: string;
  away: string;
  time: string;
  p1: number;
  px: number;
  p2: number;
  conf: "Düşük" | "Orta" | "Yüksek";
  data: "Tam" | "Kısmi";
};

const matches: Match[] = [
  { id: 1, league: "Demo Lig 1", home: "Takım A", away: "Takım B", time: "20:00", p1: 48, px: 27, p2: 25, conf: "Orta", data: "Tam" },
  { id: 2, league: "Demo Lig 1", home: "Takım C", away: "Takım D", time: "21:30", p1: 35, px: 30, p2: 35, conf: "Düşük", data: "Kısmi" },
  { id: 3, league: "Demo Lig 2", home: "Takım E", away: "Takım F", time: "19:00", p1: 55, px: 25, p2: 20, conf: "Yüksek", data: "Tam" },
  { id: 4, league: "Demo Lig 2", home: "Takım G", away: "Takım H", time: "22:00", p1: 30, px: 28, p2: 42, conf: "Orta", data: "Tam" },
  { id: 5, league: "Demo Lig 3", home: "Takım I", away: "Takım J", time: "18:00", p1: 41, px: 29, p2: 30, conf: "Düşük", data: "Kısmi" },
];

const upcoming = [
  { league: "Demo Lig 1", match: "Takım A - Takım C", date: "Yarın 20:00" },
  { league: "Demo Lig 2", match: "Takım F - Takım G", date: "Yarın 21:30" },
  { league: "Demo Lig 3", match: "Takım J - Takım I", date: "Çarşamba 19:00" },
];

const settled = [
  { match: "Takım K - Takım L", pick: "MS 1", result: "2-0", ok: true },
  { match: "Takım M - Takım N", pick: "2,5 Üst", result: "1-0", ok: false },
  { match: "Takım O - Takım P", pick: "KG Var", result: "2-1", ok: true },
];

const leagues = ["Tümü", "Demo Lig 1", "Demo Lig 2", "Demo Lig 3"];
const nav = [
  { name: "Maçlar", id: "maclar" },
  { name: "Analiz", id: "analiz" },
  { name: "Tahminler", id: "tahmin" },
  { name: "Sonuçlar", id: "sonuc" },
  { name: "Performans", id: "performans" },
  { name: "Hesap", id: "hesap" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-400">{title}</h2>
      {children}
    </section>
  );
}

function ProbBar({ m }: { m: Match }) {
  return (
    <div>
      <div className="flex h-2 overflow-hidden rounded bg-line">
        <div className="bg-brand" style={{ width: m.p1 + "%" }} />
        <div className="bg-gray-500" style={{ width: m.px + "%" }} />
        <div className="bg-emerald-900" style={{ width: m.p2 + "%" }} />
      </div>
      <div className="mt-1 flex justify-between text-xs text-gray-400">
        <span>MS1 %{m.p1}</span>
        <span>X %{m.px}</span>
        <span>MS2 %{m.p2}</span>
      </div>
    </div>
  );
}

function MatchCard({ m }: { m: Match }) {
  return (
    <div className="rounded-lg border border-line bg-panel p-3">
      <div className="mb-1 flex justify-between text-xs text-gray-500">
        <span>{m.league}</span>
        <span className="text-brand">{m.time}</span>
      </div>
      <div className="mb-3 font-medium">
        {m.home} - {m.away}
      </div>
      <ProbBar m={m} />
      <div className="mt-2 flex gap-2 text-xs">
        <span className="rounded bg-ink px-2 py-0.5 text-gray-300">Güven: {m.conf}</span>
        <span className="rounded bg-ink px-2 py-0.5 text-gray-300">Veri: {m.data}</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [league, setLeague] = useState("Tümü");
  const filtered = league === "Tümü" ? matches : matches.filter((m) => m.league === league);
  const top = [...matches]
    .sort((a, b) => Math.max(b.p1, b.px, b.p2) - Math.max(a.p1, a.px, a.p2))
    .slice(0, 3);

  const pickOf = (m: Match) => {
    const mx = Math.max(m.p1, m.px, m.p2);
    if (mx === m.p1) return { label: "MS 1", p: m.p1 };
    if (mx === m.p2) return { label: "MS 2", p: m.p2 };
    return { label: "MS X", p: m.px };
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">
            MATCH<span className="text-brand">LAB</span> AI
          </h1>
          <button className="rounded border border-brand px-3 py-1 text-sm text-brand">Giriş</button>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 pb-3">
          {nav.map((n) => (
            <a
              key={n.id}
              href={"#" + n.id}
              className="whitespace-nowrap rounded-full bg-panel px-3 py-1 text-sm text-gray-300"
            >
              {n.name}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-5">
        <div className="rounded border border-yellow-700 bg-yellow-950/30 p-3 text-sm text-yellow-200">
          Bu sayfadaki tüm maçlar, olasılıklar ve sonuçlar DEMO verisidir. Gerçek veri Aşama 4 ve 6 ile bağlanacak.
        </div>

        <div className="flex gap-2 overflow-x-auto">
          {leagues.map((l) => (
            <button
              key={l}
              onClick={() => setLeague(l)}
              className={
                "whitespace-nowrap rounded-full px-3 py-1 text-sm " +
                (league === l ? "bg-brand text-black" : "bg-panel text-gray-300")
              }
            >
              {l}
            </button>
          ))}
        </div>

        <Section id="maclar" title="Bugünün maçları">
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((m) => (
              <MatchCard key={m.id} m={m} />
            ))}
          </div>
        </Section>

        <Section id="yaklasan" title="Yaklaşan karşılaşmalar">
          <div className="divide-y divide-line rounded-lg border border-line bg-panel">
            {upcoming.map((u, i) => (
              <div key={i} className="flex justify-between p-3 text-sm">
                <div>
                  <div className="text-xs text-gray-500">{u.league}</div>
                  <div>{u.match}</div>
                </div>
                <div className="text-gray-400">{u.date}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="analiz" title="Günün dikkat çeken analizleri">
          <div className="grid gap-3 sm:grid-cols-2">
            {matches.slice(0, 2).map((m) => (
              <div key={m.id} className="rounded-lg border border-line bg-panel p-3 text-sm">
                <div className="mb-1 font-medium">
                  {m.home} - {m.away}
                </div>
                <p className="text-gray-400">
                  Demo analiz metni. Gerçek analizde form, iç saha/deplasman gücü ve eksik veriler burada
                  gerekçeyle birlikte listelenecek.
                </p>
                <div className="mt-2 text-xs text-yellow-300">Eksik veri: xG, ilk 11 (demo)</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="tahmin" title="Modelin en yüksek olasılıklı tahminleri">
          <div className="space-y-2">
            {top.map((m) => {
              const p = pickOf(m);
              return (
                <div key={m.id} className="flex items-center justify-between rounded-lg border border-line bg-panel p-3">
                  <div>
                    <div className="text-sm">
                      {m.home} - {m.away}
                    </div>
                    <div className="text-xs text-gray-500">
                      {p.label} · Güven: {m.conf}
                    </div>
                  </div>
                  <div className="text-lg font-bold text-brand">%{p.p}</div>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Yüzde model olasılığıdır, kesin sonuç veya garanti değildir. Güven seviyesi ayrı bir ölçüdür.
          </p>
        </Section>

        <Section id="sonuc" title="Sonuçlanan tahminler">
          <div className="divide-y divide-line rounded-lg border border-line bg-panel">
            {settled.map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 text-sm">
                <div>
                  <div>{s.match}</div>
                  <div className="text-xs text-gray-500">
                    {s.pick} · Skor {s.result}
                  </div>
                </div>
                <span className={s.ok ? "text-brand" : "text-red-400"}>{s.ok ? "Tuttu" : "Tutmadı"}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="performans" title="Sistem performansı">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["Doğruluk", "Brier Score", "Log Loss", "Kalibrasyon"].map((k) => (
              <div key={k} className="rounded-lg border border-line bg-panel p-3">
                <div className="text-xs text-gray-500">{k}</div>
                <div className="mt-1 text-sm text-gray-300">Veri yetersiz</div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Yeterli sayıda sonuçlanmış tahmin birikmeden başarı oranı gösterilmeyecek.
          </p>
        </Section>

        <Section id="hesap" title="Hesabım">
          <div className="rounded-lg border border-line bg-panel p-4 text-sm">
            <div className="flex items-center justify-between">
              <span>Üyelik: Ücretsiz (demo)</span>
              <span className="rounded bg-ink px-2 py-0.5 text-xs text-brand">Pro yakında</span>
            </div>
            <div className="mt-3 text-gray-400">Bugünkü analiz hakkı: 3 / 3 (demo)</div>
            <div className="mt-1 text-xs text-gray-500">Gerçek üyelik Aşama 2 ve 8 ile çalışacak.</div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-4 text-center text-xs text-gray-600">
        MATCHLAB AI · Olasılık analizi, bahis tavsiyesi veya kazanç garantisi değildir.
      </footer>
    </div>
  );
}
