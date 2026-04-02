const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

function InputField({ label, icon, type = "text", placeholder = "" }: { label: string; icon: React.ReactNode; type?: string; placeholder?: string }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold mb-1" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>
        {label}
      </label>
      <div
        className="flex items-center border rounded-xl px-3 py-3 bg-white"
        style={{ borderColor: "#E5E7EB", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
      >
        <div className="ml-2 text-gray-400">{icon}</div>
        <input
          type={type}
          placeholder={placeholder}
          readOnly
          className="flex-1 text-sm outline-none bg-transparent text-right"
          style={{ fontFamily: "'Cairo', sans-serif", color: "#374151" }}
        />
      </div>
    </div>
  );
}

export function Registration() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="relative flex items-center justify-between px-4 pt-12 pb-5" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        <button className="p-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M15 18l6-6-6-6"/>
          </svg>
        </button>
        <div className="text-center">
          <div className="text-white font-bold text-lg" style={{ fontFamily: "'Cairo', sans-serif" }}>إنشاء حساب سائق</div>
          <div className="text-xs mt-0.5" style={{ color: "#9BA8CC" }}>الخطوة ١ من ٣</div>
        </div>
        <div className="w-9" />
      </div>

      {/* Progress bar */}
      <div className="flex gap-1.5 px-4 py-3" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
        {[0, 1, 2].map(i => (
          <div key={i} className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: i === 0 ? "100%" : "0%", background: ORANGE }} />
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-4">
        {/* Avatar upload */}
        <div className="flex justify-center mb-6">
          <div
            className="w-24 h-24 rounded-full flex flex-col items-center justify-center border-2 border-dashed"
            style={{ borderColor: ORANGE, background: "#FFF4EC" }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.8">
              <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            <span className="text-xs mt-1 font-semibold" style={{ color: ORANGE, fontFamily: "'Cairo', sans-serif" }}>صورة شخصية</span>
          </div>
        </div>

        {/* Step 1 card */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: ORANGE }}>١</div>
            <span className="font-bold text-base" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>المعلومات الشخصية</span>
          </div>

          <InputField
            label="الاسم الرباعي"
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            }
            placeholder="محمد أحمد السيد علي"
          />

          <div className="mb-4">
            <label className="block text-xs font-semibold mb-1" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>رقم الموبايل</label>
            <div className="flex items-center border rounded-xl px-3 py-3 bg-white" style={{ borderColor: ORANGE, boxShadow: "0 0 0 2px rgba(244,124,26,0.15)" }}>
              <div className="flex items-center gap-1 border-l pl-2 ml-2" style={{ borderColor: "#E5E7EB" }}>
                <span className="text-base">🇪🇬</span>
                <span className="text-xs font-bold" style={{ color: NAVY }}>+20</span>
              </div>
              <input readOnly placeholder="01xxxxxxxxx" className="flex-1 text-sm outline-none bg-transparent text-right" style={{ fontFamily: "'Cairo', sans-serif", color: "#374151" }}/>
              <svg className="ml-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 012 2.18 2 2 0 013.96 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
              </svg>
            </div>
          </div>

          <InputField
            label="رقم الرخصة"
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="5" width="20" height="14" rx="2"/>
                <path d="M16 10h2M16 14h2M6 10h6"/>
              </svg>
            }
            placeholder="12-3456789"
          />

          <div className="mb-2">
            <label className="block text-xs font-semibold mb-1" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>المحافظة</label>
            <div className="flex items-center border rounded-xl px-3 py-3 bg-white justify-between" style={{ borderColor: "#E5E7EB", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
              <span className="text-sm" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>اختر المحافظة</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Step 2 preview (collapsed) */}
        <div className="bg-white rounded-2xl p-4 mb-4 opacity-60" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "#F5F6FA", color: "#9CA3AF" }}>٢</div>
            <span className="font-bold text-sm" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>بيانات المركبة</span>
            <div className="mr-auto">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>
            <span>• رقم اللوحة</span>
            <span>• موديل الميكروباص</span>
            <span>• سنة الصنع</span>
            <span>• عدد المقاعد</span>
          </div>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: ORANGE }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#E5E7EB" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#E5E7EB" }} />
        </div>
      </div>

      {/* Next button */}
      <div className="px-4 pb-8">
        <button
          className="w-full py-4 text-white text-lg font-bold rounded-full transition-transform active:scale-95"
          style={{ background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`, fontFamily: "'Cairo', sans-serif", boxShadow: "0 4px 16px rgba(244,124,26,0.4)" }}
        >
          التالي ←
        </button>
      </div>
    </div>
  );
}
