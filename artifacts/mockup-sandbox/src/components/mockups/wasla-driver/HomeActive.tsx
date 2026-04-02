const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

function BottomNav() {
  const tabs = ["خط السير","رئيسية","حسابي","محطاتي","مجتمع"];
  return (
    <div className="flex bg-white border-t" style={{ borderColor: "#F0F0F0", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)", height: 70 }}>
      {tabs.map((t, i) => (
        <button key={i} className="flex-1 flex flex-col items-center justify-center gap-0.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: i === 1 ? "#FFF4EC" : "transparent" }}>
            {i === 0 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h5M14 7l5 5"/></svg>}
            {i === 1 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>}
            {i === 2 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
            {i === 3 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
            {i === 4 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
          </div>
          <span style={{ color: i === 1 ? ORANGE : "#9CA3AF", fontSize: 10, fontFamily: "'Cairo', sans-serif" }}>{t}</span>
          {i === 1 && <div className="w-1 h-1 rounded-full" style={{ background: ORANGE }} />}
        </button>
      ))}
    </div>
  );
}

type SeatState = "booked" | "paid" | "available" | "driver";
const seatLayout: SeatState[][] = [
  ["driver", "available"],
  ["booked", "paid"],
  ["booked", "available"],
  ["paid", "booked"],
  ["available", "booked"],
  ["paid", "available"],
  ["booked", "available"],
];

function Seat({ state }: { state: SeatState }) {
  const colors: Record<SeatState, string> = {
    booked: ORANGE,
    paid: "#28C76F",
    available: "#F0F2F8",
    driver: NAVY,
  };
  return (
    <div className="w-10 h-11 rounded-lg flex items-center justify-center" style={{ background: colors[state] }}>
      {state === "driver" && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>}
      {state === "booked" && <div className="w-2 h-2 rounded-full bg-white opacity-80" />}
      {state === "paid" && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>}
    </div>
  );
}

const bookingRequests = [
  { name: "مجهول", from: "فيصل", to: "رمسيس", seats: 2, payment: "محفظة" },
  { name: "مجهول", from: "الهرم", to: "العتبة", seats: 1, payment: "بنك" },
];

export function HomeActive() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Active status banner */}
      <div className="flex items-center justify-center gap-2 py-3 px-4 pt-12" style={{ background: "#28C76F" }}>
        <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
        <span className="text-white font-bold text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>الرحلة نشطة — تستقبل حجوزات</span>
      </div>

      {/* Seat map */}
      <div className="bg-white px-4 py-4" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div className="text-sm font-bold mb-3" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>خريطة المقاعد</div>
        <div className="flex justify-center">
          <div className="relative">
            {/* Bus outline */}
            <div className="relative px-4 py-3 rounded-3xl" style={{ background: "#F5F6FA", border: "2px solid #E5E7EB", minWidth: 130 }}>
              {seatLayout.map((row, ri) => (
                <div key={ri} className="flex gap-2 mb-1.5 justify-center">
                  {row.map((seat, si) => (
                    <Seat key={si} state={seat} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-3 mt-3 flex-wrap">
          {[
            { color: ORANGE, label: "محجوزة ٦" },
            { color: "#28C76F", label: "مدفوعة ٣" },
            { color: "#F0F2F8", label: "متاحة ٥" },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded" style={{ background: l.color, border: i === 2 ? "1px solid #E5E7EB" : "none" }} />
              <span className="text-xs" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Booking requests */}
      <div className="flex-1 overflow-y-auto px-4 pt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-base font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>طلبات الحجز الجديدة</div>
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: ORANGE }}>٢</div>
        </div>

        {bookingRequests.map((req, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 mb-3" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ background: NAVY }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{req.name}</div>
                <div className="text-xs" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>{req.seats} مقعد · {req.payment}</div>
              </div>
              <div className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: "#FFF4EC", color: ORANGE }}>
                {req.seats === 2 ? "💰" : "🏦"} {req.payment}
              </div>
            </div>
            <div className="flex items-center gap-2 mb-3 p-2 rounded-xl" style={{ background: "#F5F6FA" }}>
              <div className="flex-1 text-center">
                <div className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>من</div>
                <div className="text-sm font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{req.from}</div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              <div className="flex-1 text-center">
                <div className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>إلى</div>
                <div className="text-sm font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{req.to}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2.5 rounded-full text-sm font-bold text-white" style={{ background: "#28C76F", fontFamily: "'Cairo', sans-serif" }}>
                ✓ قبول
              </button>
              <button className="flex-1 py-2.5 rounded-full text-sm font-bold border" style={{ borderColor: "#EA5455", color: "#EA5455", fontFamily: "'Cairo', sans-serif" }}>
                ✗ رفض
              </button>
            </div>
          </div>
        ))}

        {/* End trip */}
        <button
          className="w-full py-3.5 font-bold rounded-2xl border mb-6"
          style={{ borderColor: "#EA5455", color: "#EA5455", fontFamily: "'Cairo', sans-serif" }}
        >
          إنهاء الرحلة
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
