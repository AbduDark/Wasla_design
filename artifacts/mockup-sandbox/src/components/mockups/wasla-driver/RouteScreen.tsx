const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

const stops = [
  { name: "ميدان الجيزة", area: "الجيزة", dist: "٠ كم", time: "البداية", status: "passed" },
  { name: "الهرم", area: "الجيزة", dist: "٣ كم", time: "١٢ د", status: "passed" },
  { name: "فيصل", area: "الجيزة", dist: "٧ كم", time: "٢٠ د", status: "active" },
  { name: "الجيزة", area: "الجيزة", dist: "١٠ كم", time: "٢٨ د", status: "upcoming" },
  { name: "العتبة", area: "القاهرة", dist: "١٤ كم", time: "٣٨ د", status: "upcoming" },
  { name: "رمسيس", area: "القاهرة", dist: "١٨ كم", time: "٤٨ د", status: "upcoming" },
];

function StopDot({ status }: { status: string }) {
  if (status === "active") return <div className="w-4 h-4 rounded-full border-2 border-white shadow-lg" style={{ background: ORANGE, boxShadow: `0 0 8px ${ORANGE}` }} />;
  if (status === "passed") return <div className="w-3.5 h-3.5 rounded-full" style={{ background: "#9CA3AF" }} />;
  return <div className="w-3.5 h-3.5 rounded-full border-2" style={{ borderColor: NAVY, background: "white" }} />;
}

function BottomNav() {
  const tabs = [
    { label: "خط السير", active: true },
    { label: "رئيسية", active: false },
    { label: "حسابي", active: false },
    { label: "محطاتي", active: false },
    { label: "مجتمع", active: false },
  ];
  return (
    <div className="flex bg-white border-t" style={{ borderColor: "#F0F0F0", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)", height: 70 }}>
      {tabs.map((t, i) => (
        <button key={i} className="flex-1 flex flex-col items-center justify-center gap-0.5" style={{ fontFamily: "'Cairo', sans-serif" }}>
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: t.active ? "#FFF4EC" : "transparent" }}>
            {i === 0 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.active ? ORANGE : "#9CA3AF"} strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h5M14 7l5 5"/></svg>}
            {i === 1 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>}
            {i === 2 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
            {i === 3 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
            {i === 4 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
          </div>
          <span className="text-xs" style={{ color: t.active ? ORANGE : "#9CA3AF", fontSize: 10 }}>{t.label}</span>
          {t.active && <div className="w-1 h-1 rounded-full" style={{ background: ORANGE }} />}
        </button>
      ))}
    </div>
  );
}

export function RouteScreen() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white" style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div>
          <div className="text-lg font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>خط السير الحالي</div>
          <div className="text-xs" style={{ color: "#6B7280" }}>الجيزة ← رمسيس</div>
        </div>
        <button className="px-3 py-1.5 rounded-full border text-sm font-semibold" style={{ borderColor: ORANGE, color: ORANGE, fontFamily: "'Cairo', sans-serif" }}>
          طلب تغيير
        </button>
      </div>

      {/* Map */}
      <div className="relative overflow-hidden" style={{ height: 240, background: "linear-gradient(180deg, #E8EFFF 0%, #D4E2FF 100%)" }}>
        {/* Grid lines */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="absolute" style={{ left: `${i * 20}%`, top: 0, bottom: 0, width: 1, background: "rgba(26,43,95,0.07)" }} />
        ))}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute" style={{ top: `${i * 25}%`, left: 0, right: 0, height: 1, background: "rgba(26,43,95,0.07)" }} />
        ))}

        {/* Streets */}
        <svg className="absolute inset-0" width="390" height="240" fill="none">
          <line x1="0" y1="80" x2="390" y2="80" stroke="white" strokeWidth="12"/>
          <line x1="0" y1="160" x2="390" y2="160" stroke="white" strokeWidth="10"/>
          <line x1="120" y1="0" x2="120" y2="240" stroke="white" strokeWidth="10"/>
          <line x1="260" y1="0" x2="260" y2="240" stroke="white" strokeWidth="10"/>

          {/* Route path */}
          <path d="M30 200 Q60 150 100 140 Q140 130 160 100 Q200 60 240 70 Q290 85 330 60" stroke={ORANGE} strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="none"/>
          <path d="M30 200 Q60 150 100 140 Q140 130 160 100 Q200 60 240 70 Q290 85 330 60" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.4"/>

          {/* Stop markers along the route */}
          <circle cx="30" cy="200" r="8" fill="#9CA3AF" stroke="white" strokeWidth="2"/>
          <circle cx="100" cy="140" r="8" fill="#9CA3AF" stroke="white" strokeWidth="2"/>
          <circle cx="160" cy="100" r="11" fill={ORANGE} stroke="white" strokeWidth="3"/>
          <circle cx="240" cy="70" r="8" fill="white" stroke={NAVY} strokeWidth="2"/>
          <circle cx="290" cy="70" r="8" fill="white" stroke={NAVY} strokeWidth="2"/>
          <circle cx="330" cy="60" r="8" fill="white" stroke={NAVY} strokeWidth="2"/>

          {/* Microbus at active stop */}
          <rect x="145" y="86" width="30" height="18" rx="3" fill={ORANGE}/>
          <rect x="147" y="88" width="10" height="8" rx="1" fill="white" opacity="0.6"/>
          <rect x="159" y="88" width="14" height="8" rx="1" fill="white" opacity="0.6"/>
          <circle cx="152" cy="105" r="4" fill={NAVY}/>
          <circle cx="168" cy="105" r="4" fill={NAVY}/>
        </svg>

        {/* Start/End labels */}
        <div className="absolute flex items-center gap-1 text-xs font-semibold" style={{ bottom: 12, right: 10, color: "#28C76F", fontFamily: "'Cairo', sans-serif" }}>
          <span>🚩</span><span>ميدان الجيزة</span>
        </div>
        <div className="absolute flex items-center gap-1 text-xs font-semibold" style={{ top: 8, left: 10, color: "#EA5455", fontFamily: "'Cairo', sans-serif" }}>
          <span>🏁</span><span>رمسيس</span>
        </div>
      </div>

      {/* Stops list */}
      <div className="flex-1 overflow-y-auto bg-white rounded-t-3xl -mt-4 px-4 pt-5" style={{ boxShadow: "0 -4px 16px rgba(0,0,0,0.06)" }}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-base font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>محطات الخط</div>
          <div className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: "#FFF4EC", color: ORANGE }}>٦ محطات</div>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute right-[7px] top-4 bottom-4 w-0.5" style={{ background: "#E5E7EB" }} />

          {stops.map((stop, i) => (
            <div key={i} className="flex items-center gap-3 mb-4 relative">
              <div className="flex-shrink-0 z-10">
                <StopDot status={stop.status} />
              </div>
              <div className={`flex-1 flex items-center justify-between p-3 rounded-xl ${stop.status === "active" ? "border" : ""}`} style={{ background: stop.status === "active" ? "#FFF4EC" : "#F9FAFB", borderColor: stop.status === "active" ? ORANGE : "transparent" }}>
                <div>
                  <div className="font-bold text-sm" style={{ color: stop.status === "active" ? ORANGE : NAVY, fontFamily: "'Cairo', sans-serif" }}>{stop.name}</div>
                  <div className="text-xs" style={{ color: "#6B7280" }}>{stop.area} · {stop.dist}</div>
                </div>
                <div className="text-xs font-semibold" style={{ color: stop.status === "active" ? ORANGE : "#9CA3AF" }}>{stop.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Change route button */}
        <button
          className="w-full py-3.5 text-white font-bold rounded-2xl mt-2 mb-6"
          style={{ background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`, fontFamily: "'Cairo', sans-serif" }}
        >
          طلب تغيير خط السير
        </button>
        <p className="text-center text-xs mb-4" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>
          يمكنك طلب تعديل خطك من الإدارة
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
