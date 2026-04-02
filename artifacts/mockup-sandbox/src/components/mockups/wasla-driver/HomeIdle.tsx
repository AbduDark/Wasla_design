const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

function BottomNav({ active = 1 }: { active?: number }) {
  const tabs = [
    { label: "خط السير" },
    { label: "رئيسية" },
    { label: "حسابي" },
    { label: "محطاتي" },
    { label: "مجتمع" },
  ];
  return (
    <div className="flex bg-white border-t" style={{ borderColor: "#F0F0F0", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)", height: 70 }}>
      {tabs.map((t, i) => (
        <button key={i} className="flex-1 flex flex-col items-center justify-center gap-0.5" style={{ fontFamily: "'Cairo', sans-serif" }}>
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: i === active ? "#FFF4EC" : "transparent" }}>
            {i === 0 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={i === active ? ORANGE : "#9CA3AF"} strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h5M14 7l5 5"/></svg>}
            {i === 1 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={i === active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>}
            {i === 2 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={i === active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
            {i === 3 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={i === active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
            {i === 4 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={i === active ? ORANGE : "#9CA3AF"} strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
          </div>
          <span style={{ color: i === active ? ORANGE : "#9CA3AF", fontSize: 10, fontFamily: "'Cairo', sans-serif" }}>{t.label}</span>
          {i === active && <div className="w-1 h-1 rounded-full" style={{ background: ORANGE }} />}
        </button>
      ))}
    </div>
  );
}

export function HomeIdle() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-6" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>صباح الخير، محمد 👋</div>
            <div className="text-sm mt-1" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>جاهز لرحلة جديدة؟</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
                </svg>
              </button>
              <div className="absolute -top-1 -left-1 w-4 h-4 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#EA5455", fontSize: 9 }}>٣</div>
            </div>
            {/* Status pill */}
            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold" style={{ background: "rgba(234,84,85,0.2)", color: "#FF6B6C" }}>
              <span className="w-2 h-2 rounded-full" style={{ background: "#EA5455" }} />
              <span style={{ fontFamily: "'Cairo', sans-serif" }}>غير متاح</span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: "💰", value: "٢٤٠ ج", label: "اليوم" },
            { icon: "🚌", value: "٣", label: "رحلات" },
            { icon: "⭐", value: "٤.٨", label: "تقييم" },
          ].map((s, i) => (
            <div key={i} className="rounded-xl p-3 text-center" style={{ background: "rgba(255,255,255,0.12)" }}>
              <div className="text-lg">{s.icon}</div>
              <div className="text-white font-bold text-base" style={{ fontFamily: "'Cairo', sans-serif" }}>{s.value}</div>
              <div className="text-xs" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Start trip card */}
        <div className="bg-white rounded-3xl p-5 mb-4 relative overflow-hidden" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full opacity-5" style={{ background: ORANGE }} />
          <div className="flex justify-center mb-3">
            <svg width="80" height="44" viewBox="0 0 90 50" fill="none">
              <rect x="5" y="10" width="70" height="32" rx="8" fill={ORANGE}/>
              <rect x="7" y="12" width="28" height="18" rx="3" fill="white" opacity="0.6"/>
              <rect x="37" y="12" width="36" height="18" rx="3" fill="white" opacity="0.6"/>
              <rect x="5" y="36" width="70" height="6" rx="3" fill="#E8700F"/>
              <circle cx="20" cy="46" r="8" fill={NAVY}/>
              <circle cx="20" cy="46" r="4" fill="#6B7280"/>
              <circle cx="60" cy="46" r="8" fill={NAVY}/>
              <circle cx="60" cy="46" r="4" fill="#6B7280"/>
              <rect x="75" y="20" width="12" height="8" rx="2" fill="#28C76F"/>
              <circle cx="4" cy="30" r="4" fill="#1A2B5F"/>
            </svg>
          </div>
          <h2 className="text-center text-xl font-bold mb-1" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>ابدأ رحلة جديدة</h2>
          <p className="text-center text-sm mb-4" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>اضغط لبدء الرحلة واستقبال الحجوزات</p>
          <button
            className="w-full py-4 text-white text-lg font-bold rounded-full transition-transform active:scale-95"
            style={{ background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`, fontFamily: "'Cairo', sans-serif", boxShadow: "0 4px 16px rgba(244,124,26,0.4)" }}
          >
            🚌 ابدأ الرحلة
          </button>
          <p className="text-center text-xs mt-3" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>
            خطك الحالي: الجيزة ← رمسيس
          </p>
        </div>

        {/* Recent activity */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-base font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>آخر الرحلات</div>
            <span className="text-xs font-semibold" style={{ color: ORANGE }}>عرض الكل</span>
          </div>

          {[
            { date: "اليوم، ٩:٣٠ ص", route: "الجيزة ← رمسيس", earn: "٨٠ ج", passengers: "١٢ راكب" },
            { date: "أمس، ٤:٠٠ م", route: "الجيزة ← العتبة", earn: "٦٥ ج", passengers: "١٠ ركاب" },
          ].map((trip, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 mb-2" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{trip.route}</div>
                  <div className="text-xs mt-0.5" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{trip.date} · {trip.passengers}</div>
                </div>
                <div className="text-base font-black" style={{ color: "#28C76F", fontFamily: "'Cairo', sans-serif" }}>{trip.earn}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active={1} />
    </div>
  );
}
