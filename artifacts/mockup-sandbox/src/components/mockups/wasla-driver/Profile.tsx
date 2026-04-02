import { useState } from "react";

const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

const fields = [
  { label: "الاسم الرباعي", value: "محمد أحمد السيد علي", icon: "person", editable: true },
  { label: "رقم الموبايل", value: "+20 010 1234 5678", icon: "phone", editable: false },
  { label: "رقم الرخصة", value: "١٢-٣٤٥٦٧٨٩", icon: "card", editable: false },
  { label: "المحافظة", value: "الجيزة", icon: "location", editable: true },
  { label: "تاريخ الميلاد", value: "١ يناير ١٩٩٠", icon: "calendar", editable: true },
];

const vehicleFields = [
  { label: "رقم اللوحة", value: "أ ب ج ١٢٣٤" },
  { label: "موديل الميكروباص", value: "تويوتا هاياس ٢٠٢٠" },
  { label: "سنة الصنع", value: "٢٠٢٠" },
  { label: "عدد المقاعد", value: "١٤ مقعد" },
];

function FieldIcon({ type }: { type: string }) {
  const stroke = "#9CA3AF";
  if (type === "person") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
  if (type === "phone") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 012 2.18 2 2 0 013.96 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>;
  if (type === "card") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>;
  if (type === "location") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}

export function Profile() {
  const [editing, setEditing] = useState(false);

  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-5" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M15 18l6-6-6-6"/></svg>
            </button>
            <span className="text-white text-lg font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>بياناتي</span>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="px-3 py-1.5 rounded-full text-sm font-bold"
            style={{ background: editing ? ORANGE : "rgba(255,255,255,0.15)", color: "white", fontFamily: "'Cairo', sans-serif" }}
          >
            {editing ? "حفظ" : "✏️ تعديل"}
          </button>
        </div>

        {/* Profile avatar */}
        <div className="flex flex-col items-center">
          <div className="relative mb-2">
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl" style={{ background: "rgba(255,255,255,0.15)", border: "3px solid rgba(255,255,255,0.3)" }}>
              👨
            </div>
            {editing && (
              <div className="absolute bottom-0 left-0 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: ORANGE, border: "2px solid white" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </div>
            )}
          </div>
          <div className="text-white font-bold text-lg" style={{ fontFamily: "'Cairo', sans-serif" }}>محمد أحمد السيد</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="w-2 h-2 rounded-full" style={{ background: "#28C76F" }} />
            <span className="text-sm" style={{ color: "#28C76F", fontFamily: "'Cairo', sans-serif" }}>سائق معتمد</span>
          </div>
          <div className="text-xs mt-0.5" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>عضو منذ يناير ٢٠٢٤</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Personal info */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>المعلومات الشخصية</div>
          {fields.map((f, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <label className="block text-xs font-semibold mb-1" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>{f.label}</label>
              <div
                className="flex items-center border rounded-xl px-3 py-2.5"
                style={{
                  borderColor: editing && f.editable ? ORANGE : "#E5E7EB",
                  boxShadow: editing && f.editable ? `0 0 0 2px rgba(244,124,26,0.15)` : "0 1px 4px rgba(0,0,0,0.04)",
                  background: editing && f.editable ? "white" : "#FAFAFA",
                }}
              >
                <div className="ml-2"><FieldIcon type={f.icon} /></div>
                <span className="flex-1 text-sm" style={{ color: "#374151", fontFamily: "'Cairo', sans-serif" }}>{f.value}</span>
                {!f.editable && (
                  <div className="mr-auto">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Vehicle info */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>بيانات المركبة</div>
            <span className="text-xs font-semibold" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>تعديل يتطلب مراجعة</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {vehicleFields.map((vf, i) => (
              <div key={i} className="p-3 rounded-xl" style={{ background: "#F9FAFB" }}>
                <div style={{ fontSize: 10, color: "#9CA3AF", fontFamily: "'Cairo', sans-serif", marginBottom: 2 }}>{vf.label}</div>
                <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{vf.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white rounded-2xl p-4 mb-6" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>الوثائق والمستندات</div>
          {[
            { label: "صورة الرخصة", status: "مُعتمدة", color: "#28C76F" },
            { label: "صورة البطاقة الشخصية", status: "مُعتمدة", color: "#28C76F" },
            { label: "استمارة السيارة", status: "تنتهي خلال ٣٠ يوم", color: ORANGE },
          ].map((doc, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b last:border-b-0" style={{ borderColor: "#F0F0F0" }}>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
                </svg>
                <span className="text-sm" style={{ color: "#374151", fontFamily: "'Cairo', sans-serif" }}>{doc.label}</span>
              </div>
              <span className="text-xs font-bold" style={{ color: doc.color, fontFamily: "'Cairo', sans-serif" }}>{doc.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
