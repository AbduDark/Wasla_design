import { useState } from "react";

const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

const categories = [
  { icon: "🚌", label: "مشكلة في الرحلة" },
  { icon: "💰", label: "مشكلة في الدفع" },
  { icon: "👤", label: "مشكلة مع راكب" },
  { icon: "📱", label: "مشكلة في التطبيق" },
  { icon: "💡", label: "اقتراح تحسين" },
  { icon: "❓", label: "استفسار عام" },
];

const previousComplaints = [
  {
    id: "#٢٠٢٥-٠٠١٢",
    title: "مشكلة في الدفع",
    desc: "لم يُحتسب أجر رحلة يوم ٢٨ مارس",
    status: "تم الحل",
    statusColor: "#28C76F",
    date: "٣٠ مارس",
  },
  {
    id: "#٢٠٢٥-٠٠٠٨",
    title: "استفسار عام",
    desc: "سؤال عن آلية تحديث بيانات السيارة",
    status: "مغلقة",
    statusColor: "#9CA3AF",
    date: "١٥ مارس",
  },
];

export function Complaint() {
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState<"new" | "history">("new");

  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-4" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="flex items-center gap-3 mb-4">
          <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M15 18l6-6-6-6"/>
            </svg>
          </button>
          <span className="text-white text-lg font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>شكوى أو اقتراح</span>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.12)" }}>
          <button
            onClick={() => setTab("new")}
            className="flex-1 py-2 rounded-lg text-sm font-bold transition-all"
            style={{
              background: tab === "new" ? ORANGE : "transparent",
              color: "white",
              fontFamily: "'Cairo', sans-serif",
            }}
          >
            شكوى جديدة
          </button>
          <button
            onClick={() => setTab("history")}
            className="flex-1 py-2 rounded-lg text-sm font-bold transition-all"
            style={{
              background: tab === "history" ? ORANGE : "transparent",
              color: "white",
              fontFamily: "'Cairo', sans-serif",
            }}
          >
            شكاواي السابقة
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {tab === "new" ? (
          <>
            {/* Category selection */}
            <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>نوع الشكوى أو الاقتراح</div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className="bg-white rounded-2xl p-3 flex flex-col items-center text-center transition-all"
                  style={{
                    boxShadow: selected === i ? `0 0 0 2px ${ORANGE}` : "0 2px 6px rgba(0,0,0,0.06)",
                    background: selected === i ? "#FFF4EC" : "white",
                  }}
                >
                  <span className="text-2xl mb-1">{cat.icon}</span>
                  <span style={{ fontSize: 10, color: selected === i ? ORANGE : "#6B7280", fontFamily: "'Cairo', sans-serif", fontWeight: selected === i ? 700 : 400 }}>
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Details form */}
            <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>تفاصيل الشكوى</div>

              <div className="mb-3">
                <label className="block text-xs font-semibold mb-1" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>العنوان</label>
                <div className="border rounded-xl px-3 py-2.5" style={{ borderColor: "#E5E7EB" }}>
                  <input readOnly placeholder="اكتب عنواناً موجزاً..." className="w-full text-sm outline-none bg-transparent text-right" style={{ fontFamily: "'Cairo', sans-serif", color: "#9CA3AF" }}/>
                </div>
              </div>

              <div className="mb-3">
                <label className="block text-xs font-semibold mb-1" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>وصف المشكلة</label>
                <div className="border rounded-xl px-3 py-2.5" style={{ borderColor: "#E5E7EB", minHeight: 100 }}>
                  <textarea readOnly placeholder="اشرح المشكلة بالتفصيل حتى نتمكن من مساعدتك بشكل أفضل..." className="w-full text-sm outline-none bg-transparent text-right resize-none" rows={4} style={{ fontFamily: "'Cairo', sans-serif", color: "#9CA3AF" }}/>
                </div>
              </div>

              {/* Priority */}
              <div className="mb-2">
                <label className="block text-xs font-semibold mb-2" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>درجة الأولوية</label>
                <div className="flex gap-2">
                  {[
                    { label: "عادي", color: "#28C76F" },
                    { label: "متوسط", color: ORANGE },
                    { label: "عاجل", color: "#EA5455" },
                  ].map((p, i) => (
                    <button key={i} className="flex-1 py-2 rounded-full text-sm font-bold border" style={{
                      borderColor: i === 0 ? "#28C76F" : i === 1 ? ORANGE : "#EA5455",
                      color: p.color,
                      background: i === 0 ? "#E8FFF3" : "white",
                      fontFamily: "'Cairo', sans-serif",
                    }}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Attachment */}
            <div
              className="bg-white rounded-2xl p-4 mb-4 flex flex-col items-center text-center border-dashed border-2"
              style={{ borderColor: "#E5E7EB", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ background: "#F5F6FA" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                </svg>
              </div>
              <div className="text-sm font-semibold" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>إرفاق صورة أو ملف (اختياري)</div>
              <div className="text-xs mt-0.5" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>PNG، JPG، PDF — بحد أقصى ٥ ميجا</div>
            </div>

            <button
              className="w-full py-4 text-white text-base font-bold rounded-2xl mb-6"
              style={{ background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`, fontFamily: "'Cairo', sans-serif", boxShadow: "0 4px 16px rgba(244,124,26,0.4)" }}
            >
              📤 إرسال الشكوى
            </button>
          </>
        ) : (
          <>
            <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>شكاواي السابقة</div>
            {previousComplaints.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 mb-3" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{c.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{c.id} · {c.date}</div>
                  </div>
                  <div className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: `${c.statusColor}18`, color: c.statusColor, fontFamily: "'Cairo', sans-serif" }}>
                    {c.status}
                  </div>
                </div>
                <p className="text-sm" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>{c.desc}</p>
                <button className="mt-3 text-xs font-bold" style={{ color: ORANGE, fontFamily: "'Cairo', sans-serif" }}>
                  عرض التفاصيل ←
                </button>
              </div>
            ))}

            {/* Empty encouragement */}
            <div className="text-center py-4">
              <div className="text-4xl mb-2">😊</div>
              <div className="text-sm font-semibold" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>
                لا شكاوى مفتوحة حالياً
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
