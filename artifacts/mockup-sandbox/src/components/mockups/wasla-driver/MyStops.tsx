const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

const stops = [
  { name: "ميدان الجيزة", area: "الجيزة", dist: "٠ كم", note: "نقطة البداية", color: "#28C76F" },
  { name: "موقف فيصل", area: "الجيزة", dist: "٢.٣ كم", note: "", color: "#3B82F6" },
  { name: "العتبة", area: "القاهرة", dist: "١٢ كم", note: "", color: ORANGE },
  { name: "محطة رمسيس", area: "القاهرة", dist: "١٥ كم", note: "نقطة النهاية", color: "#EA5455" },
];

function BottomNav() {
  const tabs = ["خط السير","رئيسية","حسابي","محطاتي","مجتمع"];
  return (
    <div className="flex bg-white border-t" style={{ borderColor: "#F0F0F0", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)", height: 70 }}>
      {tabs.map((t, i) => (
        <button key={i} className="flex-1 flex flex-col items-center justify-center gap-0.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: i === 3 ? "#FFF4EC" : "transparent" }}>
            {i === 0 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h5M14 7l5 5"/></svg>}
            {i === 1 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>}
            {i === 2 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
            {i === 3 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
            {i === 4 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
          </div>
          <span style={{ color: i === 3 ? ORANGE : "#9CA3AF", fontSize: 10, fontFamily: "'Cairo', sans-serif" }}>{t}</span>
          {i === 3 && <div className="w-1 h-1 rounded-full" style={{ background: ORANGE }} />}
        </button>
      ))}
    </div>
  );
}

export function MyStops() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white" style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div className="text-lg font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>محطاتي المفضلة</div>
        <button className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-bold text-white" style={{ background: ORANGE, fontFamily: "'Cairo', sans-serif" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          إضافة
        </button>
      </div>

      {/* Mini map strip */}
      <div className="px-4 py-3">
        <div className="rounded-2xl overflow-hidden relative" style={{ height: 140, background: "linear-gradient(135deg, #E8EFFF, #D4E2FF)" }}>
          {/* Grid */}
          {[...Array(5)].map((_, i) => (
            <div key={i} className="absolute" style={{ left: `${i * 25}%`, top: 0, bottom: 0, width: 1, background: "rgba(26,43,95,0.07)" }} />
          ))}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="absolute" style={{ top: `${i * 33}%`, left: 0, right: 0, height: 1, background: "rgba(26,43,95,0.07)" }} />
          ))}
          <svg className="absolute inset-0" width="100%" height="140" viewBox="0 0 370 140" preserveAspectRatio="none">
            <path d="M30 120 Q100 90 160 80 Q230 70 270 50 Q310 30 340 25" stroke={ORANGE} strokeWidth="4" fill="none" strokeLinecap="round"/>
            <circle cx="30" cy="120" r="8" fill="#28C76F" stroke="white" strokeWidth="2"/>
            <circle cx="130" cy="88" r="7" fill="#3B82F6" stroke="white" strokeWidth="2"/>
            <circle cx="250" cy="60" r="7" fill={ORANGE} stroke="white" strokeWidth="2"/>
            <circle cx="340" cy="25" r="8" fill="#EA5455" stroke="white" strokeWidth="2"/>
            {/* Microbus */}
            <rect x="142" y="80" width="28" height="16" rx="3" fill={ORANGE}/>
            <circle cx="148" cy="96" r="3" fill={NAVY}/>
            <circle cx="164" cy="96" r="3" fill={NAVY}/>
          </svg>
          <div className="absolute bottom-2 right-2 text-xs font-semibold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>
            خط الجيزة — رمسيس
          </div>
        </div>
      </div>

      {/* Stops list */}
      <div className="flex-1 overflow-y-auto px-4">
        <div className="text-sm font-semibold mb-3" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>المحطات المحفوظة ({stops.length})</div>
        {stops.map((stop, i) => (
          <div key={i} className="bg-white rounded-2xl mb-3 overflow-hidden flex" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            {/* Color bar */}
            <div className="w-1.5 flex-shrink-0" style={{ background: stop.color }} />
            <div className="flex-1 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${stop.color}18` }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={stop.color} strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{stop.name}</div>
                <div className="text-xs mt-0.5" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>
                  {stop.area} · {stop.dist}
                  {stop.note ? ` · ${stop.note}` : ""}
                </div>
              </div>
              <button className="p-1.5 rounded-full" style={{ background: "#F5F6FA" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                  <circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
