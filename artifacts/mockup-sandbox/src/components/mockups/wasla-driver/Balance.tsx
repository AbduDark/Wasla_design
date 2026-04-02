const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

const transactions = [
  { type: "in", label: "رحلة الجيزة ← رمسيس", sub: "اليوم، ٩:٣٠ ص · ١٢ راكب", amount: "+٨٠ ج", date: "اليوم" },
  { type: "in", label: "رحلة الجيزة ← العتبة", sub: "أمس، ٤:٠٠ م · ١٠ ركاب", amount: "+٦٥ ج", date: "أمس" },
  { type: "out", label: "سحب رصيد", sub: "أمس، ٢:٠٠ م · محفظة فودافون", amount: "-١٠٠ ج", date: "أمس" },
  { type: "in", label: "رحلة الجيزة ← رمسيس", sub: "٣١ مارس، ٨:٠٠ ص · ١٤ راكب", amount: "+٩٥ ج", date: "٣١ مارس" },
  { type: "in", label: "مكافأة الأداء", sub: "٣٠ مارس · مكافأة شهرية", amount: "+٥٠ ج", date: "٣٠ مارس" },
  { type: "out", label: "سحب رصيد", sub: "٢٨ مارس · بنك مصر", amount: "-٢٠٠ ج", date: "٢٨ مارس" },
  { type: "in", label: "رحلة الجيزة ← فيصل", sub: "٢٧ مارس، ٧:٣٠ ص · ٨ ركاب", amount: "+٧٠ ج", date: "٢٧ مارس" },
];

const methods = [
  { icon: "📱", name: "فودافون كاش", number: "010****5678", default: true },
  { icon: "🏦", name: "بنك مصر", number: "****4321", default: false },
];

export function Balance() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-6" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="flex items-center gap-3 mb-6">
          <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M15 18l6-6-6-6"/>
            </svg>
          </button>
          <span className="text-white text-lg font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>رصيدي</span>
        </div>

        {/* Balance card */}
        <div className="rounded-2xl p-5 text-center" style={{ background: "rgba(255,255,255,0.12)" }}>
          <div className="text-sm mb-1" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>الرصيد المتاح</div>
          <div className="text-5xl font-black text-white mb-1" style={{ fontFamily: "'Cairo', sans-serif" }}>٣٦٠</div>
          <div className="text-xl font-bold mb-4" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>جنيه مصري</div>

          <div className="flex gap-2">
            <button
              className="flex-1 py-3 rounded-full text-white font-bold text-sm"
              style={{ background: ORANGE, fontFamily: "'Cairo', sans-serif", boxShadow: "0 4px 12px rgba(244,124,26,0.4)" }}
            >
              💸 سحب الرصيد
            </button>
            <button
              className="flex-1 py-3 rounded-full font-bold text-sm"
              style={{ background: "rgba(255,255,255,0.15)", color: "white", fontFamily: "'Cairo', sans-serif" }}
            >
              📊 التقارير
            </button>
          </div>
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            { label: "إجمالي هذا الشهر", val: "١٢٠٠ ج" },
            { label: "المسحوب", val: "٨٤٠ ج" },
            { label: "رحلات الشهر", val: "٢٤" },
          ].map((s, i) => (
            <div key={i} className="rounded-xl py-2 px-1 text-center" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div className="text-white font-bold text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>{s.val}</div>
              <div style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif", fontSize: 9 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Withdrawal methods */}
        <div className="mb-4">
          <div className="text-sm font-bold mb-2" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>طرق الاستلام</div>
          {methods.map((m, i) => (
            <div key={i} className="bg-white rounded-2xl px-4 py-3 mb-2 flex items-center gap-3" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div className="text-2xl">{m.icon}</div>
              <div className="flex-1">
                <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{m.name}</div>
                <div className="text-xs" style={{ color: "#9CA3AF" }}>{m.number}</div>
              </div>
              {m.default && (
                <div className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: "#E8FFF3", color: "#28C76F", fontFamily: "'Cairo', sans-serif" }}>
                  افتراضي
                </div>
              )}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          ))}
          <button className="w-full py-2.5 rounded-2xl text-sm font-semibold border-dashed border-2 flex items-center justify-center gap-2" style={{ borderColor: "#E5E7EB", color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            إضافة طريقة جديدة
          </button>
        </div>

        {/* Transactions */}
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>آخر المعاملات</div>
          <span className="text-xs font-semibold" style={{ color: ORANGE }}>عرض الكل</span>
        </div>

        {transactions.map((tx, i) => (
          <div key={i} className="bg-white rounded-2xl px-4 py-3 mb-2 flex items-center gap-3" style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: tx.type === "in" ? "#E8FFF3" : "#FFF0F0" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tx.type === "in" ? "#28C76F" : "#EA5455"} strokeWidth="2.5">
                {tx.type === "in"
                  ? <><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></>
                  : <><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></>
                }
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm truncate" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{tx.label}</div>
              <div className="text-xs truncate" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{tx.sub}</div>
            </div>
            <div className="font-black text-sm flex-shrink-0" style={{ color: tx.type === "in" ? "#28C76F" : "#EA5455", fontFamily: "'Cairo', sans-serif" }}>
              {tx.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
