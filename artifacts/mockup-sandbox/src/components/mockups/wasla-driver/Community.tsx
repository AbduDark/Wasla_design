const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";

const categories = ["الكل", "إعلانات", "نصائح", "أسئلة", "تقارير الطريق"];

const posts = [
  {
    author: "أحمد محمود",
    badge: "سائق معتمد",
    time: "منذ ٣٠ د",
    text: "تحذير: ازدحام شديد على كوبري أكتوبر الآن 🚧 يُنصح بالمرور من طريق الهرم البديل",
    likes: "٤٥",
    comments: "١٢",
    tag: "تقارير الطريق",
    tagColor: "#EA5455",
  },
  {
    author: "محمود علي",
    badge: "سائق معتمد",
    time: "منذ ٢ س",
    text: "نصيحة: أفضل وقت لرحلة الجيزة-رمسيس ٦ الصبح. الطريق هادي والزبائن كتير وبيدفعوا بسرعة 👍",
    likes: "٨٩",
    comments: "٢٤",
    tag: "نصائح",
    tagColor: "#28C76F",
  },
  {
    author: "عمر حسن",
    badge: "سائق معتمد",
    time: "منذ ٥ س",
    text: "سؤال: هل فيه تغيير في جدول خط الهرم اليومين دول؟ محتاج أعرف المواعيد الجديدة",
    likes: "١٥",
    comments: "٨",
    tag: "أسئلة",
    tagColor: "#3B82F6",
  },
];

function BottomNav() {
  const tabs = ["خط السير","رئيسية","حسابي","محطاتي","مجتمع"];
  return (
    <div className="flex bg-white border-t" style={{ borderColor: "#F0F0F0", boxShadow: "0 -2px 12px rgba(0,0,0,0.08)", height: 70 }}>
      {tabs.map((t, i) => (
        <button key={i} className="flex-1 flex flex-col items-center justify-center gap-0.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: i === 4 ? "#FFF4EC" : "transparent" }}>
            {i === 0 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h5M14 7l5 5"/></svg>}
            {i === 1 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>}
            {i === 2 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
            {i === 3 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
            {i === 4 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
          </div>
          <span style={{ color: i === 4 ? ORANGE : "#9CA3AF", fontSize: 10, fontFamily: "'Cairo', sans-serif" }}>{t}</span>
          {i === 4 && <div className="w-1 h-1 rounded-full" style={{ background: ORANGE }} />}
        </button>
      ))}
    </div>
  );
}

export function Community() {
  return (
    <div dir="rtl" className="w-full h-screen flex flex-col overflow-hidden relative" style={{ fontFamily: "'Cairo', sans-serif", background: "#F5F6FA" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white" style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div className="text-lg font-bold" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>مجتمع السائقين</div>
        <div className="relative">
          <button className="p-2 rounded-full" style={{ background: "#F5F6FA" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
          </button>
          <div className="absolute -top-1 -left-1 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold" style={{ background: ORANGE, fontSize: 9 }}>٢</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Featured banner */}
        <div className="mx-4 mt-4 rounded-2xl overflow-hidden" style={{ background: `linear-gradient(135deg, ${NAVY}, #243A7A)` }}>
          <div className="px-4 py-4 flex items-center gap-3">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "rgba(255,255,255,0.15)" }}>
              👨
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{ background: ORANGE }}>🏆 سائق الأسبوع</div>
              </div>
              <div className="text-white font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>أحمد محمود</div>
              <div className="flex items-center gap-0.5 mt-1">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#F59E0B"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ))}
                <span className="text-xs mr-1" style={{ color: "#9BA8CC", fontFamily: "'Cairo', sans-serif" }}>٥.٠ | ٣٢٠ رحلة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat, i) => (
            <button
              key={i}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-semibold transition-all"
              style={{
                background: i === 0 ? ORANGE : "white",
                color: i === 0 ? "white" : "#6B7280",
                fontFamily: "'Cairo', sans-serif",
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="px-4 pb-4">
          {posts.map((post, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 mb-3" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: "#F5F6FA" }}>
                  👨
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm" style={{ color: NAVY, fontFamily: "'Cairo', sans-serif" }}>{post.author}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: "#EEF2FF", color: "#4F46E5", fontFamily: "'Cairo', sans-serif" }}>{post.badge}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs" style={{ color: "#9CA3AF", fontFamily: "'Cairo', sans-serif" }}>{post.time}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: `${post.tagColor}15`, color: post.tagColor, fontFamily: "'Cairo', sans-serif" }}>{post.tag}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ color: "#374151", fontFamily: "'Cairo', sans-serif" }}>{post.text}</p>
              <div className="flex items-center gap-4 pt-2 border-t" style={{ borderColor: "#F5F6FA" }}>
                <button className="flex items-center gap-1.5 text-xs" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>
                  {post.likes}
                </button>
                <button className="flex items-center gap-1.5 text-xs" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                  {post.comments}
                </button>
                <button className="flex items-center gap-1.5 text-xs mr-auto" style={{ color: "#6B7280", fontFamily: "'Cairo', sans-serif" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
                  مشاركة
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating add button */}
      <button
        className="absolute left-4 bottom-20 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg"
        style={{ background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`, boxShadow: "0 4px 16px rgba(244,124,26,0.5)" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>

      <BottomNav />
    </div>
  );
}
