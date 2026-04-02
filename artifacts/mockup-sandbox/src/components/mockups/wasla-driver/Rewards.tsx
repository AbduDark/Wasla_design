const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";
const GOLD = "#F59E0B";

const badges = [
  { icon: "🏆", title: "سائق الأسبوع", desc: "حصلت عليها ٢ مرة", unlocked: true },
  { icon: "🚀", title: "سائق النجوم", desc: "١٠٠ رحلة بدون شكوى", unlocked: true },
  { icon: "⚡", title: "السرعة والدقة", desc: "٥٠ رحلة في الوقت المحدد", unlocked: true },
  { icon: "🌟", title: "المخضرم", desc: "٢٠٠ رحلة مكتملة", unlocked: false },
  { icon: "💎", title: "الماسي", desc: "تقييم ٤.٩ لمدة شهر", unlocked: false },
];

const activeRewards = [
  {
    emoji: "🎁",
    title: "مكافأة الأداء المتميز",
    desc: "بناءً على تقييمك ٤.٨ وإتمام ٢٤٠ رحلة",
    value: "٥٠ ج",
    expires: "تنتهي في ٣٠ أبريل",
    color: ORANGE,
    bg: "#FFF4EC",
    claimed: false,
  },
  {
    emoji: "⭐",
    title: "مكافأة التقييم العالي",
    desc: "تقييمك فوق ٤.٥ لمدة ٣٠ يوم متواصل",
    value: "٣٠ ج",
    expires: "تنتهي في ٢٠ أبريل",
    color: GOLD,
    bg: "#FFFBEB",
    claimed: false,
  },
  {
    emoji: "🚌",
    title: "مكافأة الإخلاص",
    desc: "١٢ شهر متواصل مع وصلة",
    value: "١٠٠ ج",
    expires: "تم الاستلام",
    color: "#28C76F",
    bg: "#E8FFF3",
    claimed: true,
  },
];

export function Rewards() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-6" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="flex items-center gap-3 mb-5">
          <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M15 18l6-6-6-6"/>
            </svg>
          </button>
          <span className="text-white text-lg font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>مكافآتي</span>
          <div className="mr-auto px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{ background: ORANGE }}>
            ٣ جديدة
          </div>
        </div>

        {/* Level card */}
        <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.12)" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-3xl" style={{ background: "rgba(245,158,11,0.2)", border: "2px solid rgba(245,158,11,0.4)" }}>
              🥇
            </div>
            <div>
              <div className="text-xs mb-0.5" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>مستواك الحالي</div>
              <div className="text-white text-xl font-black" style={{ fontFamily: "'Cairo', sans-serif" }}>سائق ذهبي</div>
              <div className="text-xs" style={{ color: GOLD, fontFamily: "'Cairo', sans-serif" }}>١٢٠ / ٢٠٠ نقطة للمستوى التالي</div>
            </div>
          </div>
          {/* Progress bar */}
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
            <div className="h-full rounded-full" style={{ width: "60%", background: `linear-gradient(90deg, ${GOLD}, ${ORANGE})` }} />
          </div>
          <div className="flex justify-between mt-1 text-xs" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>
            <span>ذهبي</span>
            <span>ماسي → ٨٠ نقطة متبقية</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Active rewards */}
        <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>المكافآت المتاحة</div>
        {activeRewards.map((r, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 mb-3" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: r.bg }}>
                {r.emoji}
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{r.title}</div>
                <div className="text-xs mt-0.5 mb-2" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{r.desc}</div>
                <div className="flex items-center justify-between">
                  <div className="font-black text-base" style={{ color: r.color, fontFamily: "'Cairo', sans-serif" }}>{r.value}</div>
                  {r.claimed ? (
                    <div className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#E8FFF3", color: "#28C76F", fontFamily: "'Cairo', sans-serif" }}>
                      ✓ تم الاستلام
                    </div>
                  ) : (
                    <button className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: r.color, fontFamily: "'Cairo', sans-serif" }}>
                      استلام المكافأة
                    </button>
                  )}
                </div>
                <div className="text-xs mt-1" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>🕐 {r.expires}</div>
              </div>
            </div>
          </div>
        ))}

        {/* Badges */}
        <div className="text-sm font-bold mb-3 mt-1" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>شاراتي</div>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {badges.map((b, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-3 flex flex-col items-center text-center"
              style={{
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                opacity: b.unlocked ? 1 : 0.45,
              }}
            >
              <div className="text-3xl mb-1" style={{ filter: b.unlocked ? "none" : "grayscale(1)" }}>{b.icon}</div>
              <div className="text-xs font-bold" style={{ color: b.unlocked ? NAVY : "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{b.title}</div>
              <div style={{ fontSize: 9, color: "#9CA3AF", fontFamily: "'Cairo', sans-serif", marginTop: 2 }}>{b.desc}</div>
              {!b.unlocked && (
                <div className="mt-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
