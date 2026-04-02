const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";
const GOLD = "#F59E0B";

const history = [
  { label: "رحلات أبريل", points: "+٣٠", date: "٢ أبريل", type: "in" },
  { label: "مكافأة التقييم العالي", points: "+١٠", date: "١ أبريل", type: "in" },
  { label: "استبدال نقاط — خصم ٥٠ج", points: "-٢٠", date: "٣١ مارس", type: "out" },
  { label: "رحلات مارس", points: "+٤٨", date: "٣١ مارس", type: "in" },
  { label: "مكافأة الإخلاص", points: "+٢٠", date: "١ مارس", type: "in" },
  { label: "استبدال نقاط — خصم ٣٠ج", points: "-١٥", date: "٢٠ فبراير", type: "out" },
];

const offers = [
  { icon: "⛽", title: "خصم ١٠٪ على الوقود", points: "٣٠ نقطة", partner: "بتروجت" },
  { icon: "🔧", title: "صيانة مجانية", points: "٥٠ نقطة", partner: "توكيل الخدمة" },
  { icon: "📱", title: "شحن رصيد موبايل ٢٠ج", points: "٢٥ نقطة", partner: "فودافون" },
];

export function Points() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-5" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="flex items-center gap-3 mb-5">
          <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M15 18l6-6-6-6"/>
            </svg>
          </button>
          <span className="text-white text-lg font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>نقاطي</span>
        </div>

        {/* Points card */}
        <div className="rounded-2xl p-5 text-center" style={{ background: "rgba(255,255,255,0.12)" }}>
          <div className="text-sm mb-1" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>رصيد النقاط</div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-5xl font-black" style={{ color: GOLD, fontFamily: "'Cairo', sans-serif" }}>١٢٠</span>
            <span className="text-2xl">⭐</span>
          </div>
          <div className="text-sm mb-4" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>نقطة متاحة للاستبدال</div>

          {/* Level progress */}
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>
              <span>ذهبي</span>
              <span>٨٠ نقطة للمستوى الماسي</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
              <div className="h-full rounded-full" style={{ width: "60%", background: `linear-gradient(90deg, ${GOLD}, ${ORANGE})` }} />
            </div>
          </div>

          <button
            className="w-full py-3 rounded-full text-white font-bold text-sm"
            style={{ background: ORANGE, fontFamily: "'Cairo', sans-serif", boxShadow: "0 4px 12px rgba(244,124,26,0.4)" }}
          >
            🎁 استبدال النقاط
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* How to earn */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>كيف تكسب نقاط؟</div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: "🚌", label: "لكل رحلة مكتملة", val: "+٢ نقطة" },
              { icon: "⭐", label: "تقييم ٥ نجوم", val: "+٣ نقاط" },
              { icon: "🎯", label: "إتمام ٢٠ رحلة/شهر", val: "+٢٠ نقطة" },
              { icon: "📅", label: "الالتزام الشهري", val: "+١٠ نقاط" },
            ].map((e, i) => (
              <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl" style={{ background: "#F9FAFB" }}>
                <span className="text-lg">{e.icon}</span>
                <div>
                  <div style={{ fontSize: 9, color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{e.label}</div>
                  <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{e.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Redemption offers */}
        <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>استبدل نقاطك</div>
        {offers.map((offer, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 mb-2 flex items-center gap-3" style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: "#FFF4EC" }}>
              {offer.icon}
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{offer.title}</div>
              <div className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{offer.partner}</div>
            </div>
            <div className="text-left">
              <div className="font-black text-sm" style={{ color: GOLD, fontFamily: "'Cairo', sans-serif" }}>{offer.points}</div>
              <button className="text-xs font-bold" style={{ color: ORANGE, fontFamily: "'Cairo', sans-serif" }}>استبدل</button>
            </div>
          </div>
        ))}

        {/* History */}
        <div className="text-sm font-bold mb-3 mt-4" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>سجل النقاط</div>
        {history.map((h, i) => (
          <div key={i} className="bg-white rounded-2xl px-4 py-3 mb-2 flex items-center gap-3" style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: h.type === "in" ? "#E8FFF3" : "#FFF0F0" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={h.type === "in" ? "#28C76F" : "#EA5455"} strokeWidth="2.5">
                {h.type === "in"
                  ? <><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></>
                  : <><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></>
                }
              </svg>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{h.label}</div>
              <div className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{h.date}</div>
            </div>
            <div className="font-black text-sm" style={{ color: h.type === "in" ? "#28C76F" : "#EA5455", fontFamily: "'Cairo', sans-serif" }}>
              {h.points}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
