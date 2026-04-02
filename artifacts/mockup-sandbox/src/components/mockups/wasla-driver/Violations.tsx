const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";
const GREEN = "#28C76F";

const oldViolations = [
  { type: "تأخر عن موعد الرحلة", date: "١٥ فبراير ٢٠٢٥", status: "مدفوعة", fine: "٢٠ ج", severity: "low" },
  { type: "شكوى راكب", date: "٢ يناير ٢٠٢٥", status: "مغلقة", fine: "—", severity: "low" },
];

export function Violations() {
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
          <span className="text-white text-lg font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>فحص مخالفاتي</span>
        </div>

        {/* Clean status card */}
        <div className="rounded-2xl p-5 text-center" style={{ background: "rgba(255,255,255,0.12)" }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: "rgba(40,199,111,0.2)", border: "3px solid rgba(40,199,111,0.5)" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <div className="text-white text-xl font-black mb-1" style={{ fontFamily: "'Cairo', sans-serif" }}>لا توجد مخالفات نشطة</div>
          <div className="text-sm" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>سجلك نظيف — استمر هكذا!</div>

          <div className="flex justify-center gap-6 mt-4">
            {[
              { label: "مخالفات هذا العام", val: "٠", color: GREEN },
              { label: "مخالفات مسددة", val: "١", color: ORANGE },
              { label: "نقاط خُصمت", val: "٥", color: "#6B7280" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-black" style={{ color: s.color, fontFamily: "'Cairo', sans-serif" }}>{s.val}</div>
                <div style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif", fontSize: 10 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Driver score */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>نقاط السلوك</div>
            <div className="text-xs font-semibold" style={{ color: GREEN }}>ممتاز</div>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: "#F0F2F8" }}>
              <div className="h-full rounded-full" style={{ width: "92%", background: `linear-gradient(90deg, ${GREEN}, #4ADE80)` }} />
            </div>
            <span className="text-sm font-black" style={{ color: GREEN, fontFamily: "'Cairo', sans-serif" }}>٩٢/١٠٠</span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {[
              { icon: "⏰", label: "الالتزام بالمواعيد", score: "٩٥٪" },
              { icon: "⭐", label: "متوسط التقييم", score: "٤.٨" },
              { icon: "🚫", label: "الشكاوى المرفوضة", score: "٠" },
              { icon: "✅", label: "نسبة إتمام الرحلات", score: "٩٨٪" },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-xl" style={{ background: "#F9FAFB" }}>
                <span className="text-base">{m.icon}</span>
                <div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{m.label}</div>
                  <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{m.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning tips */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>نصائح للحفاظ على سجلك</div>
          {[
            { icon: "⏱️", text: "التزم بمواعيد الرحلات المحددة دائماً" },
            { icon: "😊", text: "تعامل مع الركاب باحترام وحسن خلق" },
            { icon: "🛣️", text: "اتبع المسار المحدد لخط سيرك" },
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-3 mb-2 last:mb-0">
              <span className="text-base mt-0.5">{tip.icon}</span>
              <span className="text-sm" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>{tip.text}</span>
            </div>
          ))}
        </div>

        {/* Past violations */}
        <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>السجل السابق</div>
        {oldViolations.map((v, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 mb-2 flex items-center gap-3" style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#FFF4EC" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{v.type}</div>
              <div className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{v.date}</div>
            </div>
            <div className="text-left">
              <div className="text-xs font-bold" style={{ color: v.status === "مدفوعة" ? GREEN : "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{v.status}</div>
              {v.fine !== "—" && <div className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{v.fine}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
