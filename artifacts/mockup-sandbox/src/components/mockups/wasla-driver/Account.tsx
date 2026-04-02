const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

function BottomNav() {
  const tabs = ["خط السير","رئيسية","حسابي","محطاتي","مجتمع"];
  return (
    <div className="flex bg-white border-t" style={{ borderColor: "#F0F0F0", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)", height: 70 }}>
      {tabs.map((t, i) => (
        <button key={i} className="flex-1 flex flex-col items-center justify-center gap-0.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: i === 2 ? "#FFF4EC" : "transparent" }}>
            {i === 0 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h5M14 7l5 5"/></svg>}
            {i === 1 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>}
            {i === 2 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
            {i === 3 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
            {i === 4 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
          </div>
          <span style={{ color: i === 2 ? ORANGE : "#9CA3AF", fontSize: 10, fontFamily: "'Cairo', sans-serif" }}>{t}</span>
          {i === 2 && <div className="w-1 h-1 rounded-full" style={{ background: ORANGE }} />}
        </button>
      ))}
    </div>
  );
}

const menuItems = [
  { emoji: "💰", title: "رصيدي", sub: "٣٦٠ جنيه متاح", color: ORANGE },
  { emoji: "🏆", title: "مكافآتي", sub: "٣ مكافآت جديدة", color: "#F59E0B" },
  { emoji: "🚨", title: "فحص مخالفاتي", sub: "لا توجد مخالفات", color: "#28C76F" },
  { emoji: "⭐", title: "نقاطي", sub: "١٢٠ نقطة", color: "#3B82F6" },
  { emoji: "📋", title: "بياناتي", sub: "تعديل المعلومات الشخصية", color: NAVY },
  { emoji: "💬", title: "شكوى", sub: "تقديم شكوى أو اقتراح", color: "#6B7280" },
];

export function Account() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Profile header */}
      <div className="px-4 pt-12 pb-6 text-center" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="relative inline-block mb-3">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto" style={{ background: "rgba(255,255,255,0.15)", border: "3px solid rgba(255,255,255,0.3)" }}>
            👨
          </div>
          <div className="absolute bottom-0 left-0 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: ORANGE, border: "2px solid white" }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </div>
        </div>
        <div className="text-white text-xl font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>محمد أحمد السيد</div>
        <div className="flex items-center justify-center gap-1.5 mt-1">
          <span className="text-sm font-semibold" style={{ color: "#28C76F" }}>سائق معتمد ✓</span>
        </div>
        <div className="flex items-center justify-center gap-0.5 mt-2">
          {[1,2,3,4,5].map(s => (
            <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ))}
          <span className="text-white text-xs mr-1" style={{ fontFamily: "'Cairo', sans-serif" }}>٤.٨ من ٥</span>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { label: "إجمالي الرحلات", val: "٢٤٠" },
            { label: "النقاط", val: "١٢٠" },
            { label: "مستوى السائق", val: "ذهبي" },
          ].map((s, i) => (
            <div key={i} className="rounded-xl py-2 px-1" style={{ background: "rgba(255,255,255,0.1)" }}>
              <div className="text-white font-bold text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>{s.val}</div>
              <div className="text-xs" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif", fontSize: 9 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {menuItems.map((item, i) => (
          <div key={i} className="bg-white rounded-2xl px-4 py-3.5 mb-2 flex items-center gap-3" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: `${item.color}18` }}>
              {item.emoji}
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{item.title}</div>
              <div className="text-xs mt-0.5" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{item.sub}</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        ))}

        <button className="w-full py-3.5 text-center font-semibold mt-2 mb-6" style={{ color: "#EA5455", fontFamily: "'Cairo', sans-serif" }}>
          تسجيل الخروج
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
