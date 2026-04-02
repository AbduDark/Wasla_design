import { useState } from "react";

const NAVY = "#1A2B5F";
const ORANGE = "#F47C1A";
const DARK = "#0A1628";

function Logo() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2">
        <svg width="28" height="20" viewBox="0 0 36 24" fill="none">
          <circle cx="6" cy="12" r="5.5" fill={ORANGE}/>
          <circle cx="30" cy="12" r="5.5" fill={ORANGE}/>
          <rect x="10" y="10.5" width="16" height="3" rx="1.5" fill={ORANGE}/>
          <circle cx="6" cy="12" r="3" fill="white"/>
          <circle cx="30" cy="12" r="3" fill="white"/>
        </svg>
        <span style={{ fontFamily:"'Cairo',sans-serif", fontWeight:900, fontSize:38, color:"white", letterSpacing:"-1px", textShadow:`0 2px 24px rgba(244,124,26,0.35)` }}>
          وصلة
        </span>
      </div>
      <div style={{ color:ORANGE, fontSize:11, letterSpacing:"0.35em", fontWeight:700, marginTop:-2 }}>W A S L A</div>
    </div>
  );
}

/* ══════════ SLIDE 1 — Eagle ══════════ */
function EagleSVG() {
  return (
    <svg width="340" height="310" viewBox="0 0 340 310" fill="none">
      {/* Orange radial glow */}
      <radialGradient id="glow" cx="50%" cy="48%" r="50%">
        <stop offset="0%" stopColor="#F47C1A" stopOpacity="0.35"/>
        <stop offset="100%" stopColor="#F47C1A" stopOpacity="0"/>
      </radialGradient>
      <ellipse cx="170" cy="148" rx="140" ry="130" fill="url(#glow)"/>

      {/* ── LEFT WING layers ── */}
      {/* Outer primary feathers */}
      <path d="M170 148 Q140 118 100 100 Q68 86 32 90 Q18 92 20 104 Q38 108 58 110 Q36 120 30 136 Q50 128 72 130 Q50 144 50 160 Q70 148 92 152 Q74 168 78 182 Q96 166 114 162 Q102 178 110 188 Q124 170 140 164 Z" fill="#1E3A8A"/>
      <path d="M170 148 Q144 120 106 102 Q74 88 42 92 Q28 95 32 106 Q50 110 70 114 Q48 124 44 140 Q64 132 86 136 Q64 150 66 166 Q86 152 106 156 Q90 170 96 184 Q114 168 130 164 Z" fill="#2850B0" opacity="0.5"/>
      {/* Orange primary feather tips left */}
      <path d="M32 92 Q16 100 20 114 Q28 103 44 100 Z" fill={ORANGE} opacity="0.95"/>
      <path d="M30 114 Q14 124 22 138 Q32 126 48 124 Z" fill={ORANGE} opacity="0.85"/>
      <path d="M44 132 Q28 144 36 158 Q48 144 66 142 Z" fill={ORANGE} opacity="0.75"/>
      <path d="M58 152 Q44 166 54 178 Q64 162 82 158 Z" fill={ORANGE} opacity="0.65"/>
      <path d="M76 170 Q64 184 76 194 Q84 178 100 172 Z" fill={ORANGE} opacity="0.5"/>
      {/* Feather shafts */}
      <path d="M170 148 Q140 124 106 108" stroke="#4A6ED0" strokeWidth="1.2" opacity="0.5"/>
      <path d="M168 154 Q136 134 96 122" stroke="#4A6ED0" strokeWidth="1" opacity="0.4"/>
      <path d="M166 162 Q136 146 92 138" stroke="#4A6ED0" strokeWidth="1" opacity="0.3"/>
      <path d="M164 170 Q138 158 92 155" stroke="#4A6ED0" strokeWidth="1" opacity="0.25"/>

      {/* ── RIGHT WING layers ── */}
      <path d="M170 148 Q200 118 240 100 Q272 86 308 90 Q322 92 320 104 Q302 108 282 110 Q304 120 310 136 Q290 128 268 130 Q290 144 290 160 Q270 148 248 152 Q266 168 262 182 Q244 166 226 162 Q238 178 230 188 Q216 170 200 164 Z" fill="#1E3A8A"/>
      <path d="M170 148 Q196 120 234 102 Q266 88 298 92 Q312 95 308 106 Q290 110 270 114 Q292 124 296 140 Q276 132 254 136 Q276 150 274 166 Q254 152 234 156 Q250 170 244 184 Q226 168 210 164 Z" fill="#2850B0" opacity="0.5"/>
      {/* Orange feather tips right */}
      <path d="M308 92 Q324 100 320 114 Q312 103 296 100 Z" fill={ORANGE} opacity="0.95"/>
      <path d="M310 114 Q326 124 318 138 Q308 126 292 124 Z" fill={ORANGE} opacity="0.85"/>
      <path d="M296 132 Q312 144 304 158 Q292 144 274 142 Z" fill={ORANGE} opacity="0.75"/>
      <path d="M282 152 Q296 166 286 178 Q276 162 258 158 Z" fill={ORANGE} opacity="0.65"/>
      <path d="M264 170 Q276 184 264 194 Q256 178 240 172 Z" fill={ORANGE} opacity="0.5"/>
      {/* Feather shafts right */}
      <path d="M170 148 Q200 124 234 108" stroke="#4A6ED0" strokeWidth="1.2" opacity="0.5"/>
      <path d="M172 154 Q204 134 244 122" stroke="#4A6ED0" strokeWidth="1" opacity="0.4"/>
      <path d="M174 162 Q204 146 248 138" stroke="#4A6ED0" strokeWidth="1" opacity="0.3"/>
      <path d="M176 170 Q202 158 248 155" stroke="#4A6ED0" strokeWidth="1" opacity="0.25"/>

      {/* ── TAIL feathers ── */}
      <path d="M148 218 Q156 235 170 240 Q184 235 192 218 Q182 228 170 232 Q158 228 148 218 Z" fill="#1A2B5F"/>
      <path d="M144 212 Q154 232 170 238 Q186 232 196 212 Q184 224 170 228 Q156 224 144 212 Z" fill="#2A4FAA" opacity="0.7"/>
      <path d="M154 234 Q161 248 170 252 Q179 248 186 234 Q178 242 170 245 Q162 242 154 234 Z" fill={ORANGE} opacity="0.7"/>

      {/* ── BODY ── */}
      <ellipse cx="170" cy="178" rx="36" ry="50" fill={NAVY}/>
      <ellipse cx="170" cy="172" rx="28" ry="42" fill="#243A7A"/>

      {/* ── EGYPT FLAG SHIELD — larger, more prominent ── */}
      {/* Shield background */}
      <path d="M151 153 Q151 146 170 143 Q189 146 189 153 L189 186 Q189 197 170 202 Q151 197 151 186 Z" fill="#CE1126"/>
      {/* White stripe */}
      <rect x="151" y="163" width="38" height="13" fill="white"/>
      {/* Black stripe */}
      <rect x="151" y="176" width="38" height="10" rx="0" fill="#000"/>
      {/* Bottom shield curve */}
      <path d="M151 186 Q151 197 170 202 Q189 197 189 186 L189 176 L151 176 Z" fill="#000"/>
      <path d="M151 186 Q151 197 170 202 Q189 197 189 186" fill="#000"/>
      {/* Eagle emblem in white stripe */}
      <ellipse cx="170" cy="169" rx="5" ry="4" fill="#C09300"/>
      <path d="M165 166 Q167 164 170 163 Q173 164 175 166 L173 170 Q170 172 167 170 Z" fill="#C09300" opacity="0.9"/>
      {/* Shield gold border */}
      <path d="M151 153 Q151 146 170 143 Q189 146 189 153 L189 186 Q189 197 170 202 Q151 197 151 186 Z" fill="none" stroke="#F5D06A" strokeWidth="2.5"/>

      {/* ── NECK ── */}
      <path d="M155 140 Q158 130 170 127 Q182 130 185 140 L183 155 Q176 148 170 146 Q164 148 157 155 Z" fill={NAVY}/>
      <path d="M157 139 Q160 131 170 129 Q180 131 183 139 L181 153 Q175 147 170 146 Q165 147 159 153 Z" fill="#243A7A"/>

      {/* ── HEAD — proper eagle shape ── */}
      <path d="M147 105 Q147 80 170 74 Q193 80 193 105 Q193 124 183 131 Q177 136 170 137 Q163 136 157 131 Q147 124 147 105 Z" fill={NAVY}/>
      <path d="M150 105 Q150 83 170 78 Q190 83 190 105 Q190 122 181 129 Q176 133 170 134 Q164 133 159 129 Q150 122 150 105 Z" fill="#243A7A"/>

      {/* ── CROWN feathers (top of head) ── */}
      <path d="M157 78 L160 64 L163 78 Z" fill={ORANGE} opacity="0.9"/>
      <path d="M165 76 L168 60 L171 76 Z" fill="#F5D06A" opacity="0.95"/>
      <path d="M172 76 L175 64 L178 78 Z" fill={ORANGE} opacity="0.9"/>
      <path d="M160 78 L162 68 L165 78 Z" fill="#F5D06A" opacity="0.7"/>
      <path d="M175 78 L177 68 L180 78 Z" fill="#F5D06A" opacity="0.7"/>

      {/* ── EYES — fierce, eagle ── */}
      {/* Eye sockets */}
      <ellipse cx="160" cy="105" rx="10" ry="9" fill="#0A1222"/>
      <ellipse cx="180" cy="105" rx="10" ry="9" fill="#0A1222"/>
      {/* Iris */}
      <circle cx="160" cy="105" r="8" fill="#F59E0B"/>
      <circle cx="180" cy="105" r="8" fill="#F59E0B"/>
      {/* Pupil */}
      <circle cx="160" cy="105" r="4.5" fill="#0A0400"/>
      <circle cx="180" cy="105" r="4.5" fill="#0A0400"/>
      {/* Shine */}
      <circle cx="162" cy="102.5" r="1.8" fill="white" opacity="0.95"/>
      <circle cx="182" cy="102.5" r="1.8" fill="white" opacity="0.95"/>
      {/* Eye highlight ring */}
      <circle cx="160" cy="105" r="7" fill="none" stroke="#FBBF24" strokeWidth="1"/>
      <circle cx="180" cy="105" r="7" fill="none" stroke="#FBBF24" strokeWidth="1"/>
      {/* Fierce brow — angled sharply inward */}
      <path d="M150 96 Q160 90 168 96" stroke="#0A1222" strokeWidth="4" strokeLinecap="round"/>
      <path d="M172 96 Q180 90 190 96" stroke="#0A1222" strokeWidth="4" strokeLinecap="round"/>
      <path d="M152 97 Q160 92 167 97" stroke={ORANGE} strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <path d="M173 97 Q180 92 188 97" stroke={ORANGE} strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>

      {/* ── BEAK — hooked, powerful ── */}
      <path d="M163 116 Q170 113 177 116 Q180 124 175 132 Q170 138 165 132 Q160 124 163 116 Z" fill="#F5D06A"/>
      <path d="M163 116 Q170 114 177 116 Q179 123 175 129 Q170 134 165 129 Q161 123 163 116 Z" fill={ORANGE}/>
      {/* Beak ridge */}
      <path d="M165 119 Q170 116 175 119" stroke="#C09300" strokeWidth="1.2" strokeLinecap="round"/>
      {/* Hook tip */}
      <path d="M165 130 Q168 136 170 132 Q172 136 175 130" fill="#D4830A" opacity="0.9"/>
      {/* Nostril */}
      <ellipse cx="168" cy="120" rx="2" ry="1.2" fill="#C09300" opacity="0.5"/>
      <ellipse cx="172" cy="120" rx="2" ry="1.2" fill="#C09300" opacity="0.5"/>

      {/* ── LEGS / TALONS ── */}
      <rect x="157" y="220" width="9" height="16" rx="3" fill={ORANGE} opacity="0.9"/>
      <rect x="174" y="220" width="9" height="16" rx="3" fill={ORANGE} opacity="0.9"/>
      {/* Left talons */}
      <path d="M153 236 Q147 242 144 239 Q148 235 153 236 Z" fill={ORANGE} opacity="0.85"/>
      <path d="M156 237 Q153 244 149 243 Q153 238 156 237 Z" fill={ORANGE} opacity="0.75"/>
      <path d="M160 237 Q158 245 154 244 Q157 239 160 237 Z" fill={ORANGE} opacity="0.7"/>
      {/* Right talons */}
      <path d="M187 236 Q193 242 196 239 Q192 235 187 236 Z" fill={ORANGE} opacity="0.85"/>
      <path d="M184 237 Q187 244 191 243 Q187 238 184 237 Z" fill={ORANGE} opacity="0.75"/>
      <path d="M180 237 Q182 245 186 244 Q183 239 180 237 Z" fill={ORANGE} opacity="0.7"/>

      {/* ── GOLD SCROLL BANNER ── */}
      <path d="M104 258 Q107 250 124 248 L216 248 Q233 250 236 258 Q233 266 216 268 L124 268 Q107 266 104 258 Z" fill="#F5D06A" opacity="0.97"/>
      <path d="M104 258 Q107 250 124 248 L216 248 Q233 250 236 258 Q233 266 216 268 L124 268 Q107 266 104 258 Z" fill="none" stroke="#C09300" strokeWidth="1.5"/>
      {/* Scroll curls */}
      <path d="M104 258 Q98 252 101 246 Q106 244 109 249 Q106 249 106 258 Z" fill="#C09300" opacity="0.8"/>
      <path d="M236 258 Q242 252 239 246 Q234 244 231 249 Q234 249 234 258 Z" fill="#C09300" opacity="0.8"/>
      {/* Divider lines */}
      <line x1="120" y1="253" x2="220" y2="253" stroke="#C09300" strokeWidth="0.5" opacity="0.6"/>
      <line x1="120" y1="263" x2="220" y2="263" stroke="#C09300" strokeWidth="0.5" opacity="0.6"/>
      {/* Text */}
      <text x="170" y="262" textAnchor="middle" fill="#5A3800" fontSize="11" fontFamily="Cairo,sans-serif" fontWeight="800" letterSpacing="2">
        وصلة • اكسب • انطلق
      </text>

      {/* Sparkle dots */}
      {[[28,68],[310,72],[18,190],[326,185],[80,270],[256,275],[170,30]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r={i%3===0?2:1.2} fill={i%2===0?"#F47C1A":"#F5D06A"} opacity={0.3+i*0.06}/>
      ))}
      {/* Star sparkles */}
      {[[295,45],[42,45],[316,240]].map(([x,y],i)=>(
        <g key={`s${i}`}>
          <line x1={x} y1={y-5} x2={x} y2={y+5} stroke="#F5D06A" strokeWidth="1.2" opacity="0.6"/>
          <line x1={x-5} y1={y} x2={x+5} y2={y} stroke="#F5D06A" strokeWidth="1.2" opacity="0.6"/>
        </g>
      ))}
    </svg>
  );
}

/* ══════════ SLIDE 2 — Control Hub ══════════ */
function HubSlide() {
  return (
    <div className="flex flex-col items-center justify-center w-full" style={{ height: 460 }}>
      <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
        {/* Background city silhouette */}
        <rect x="0" y="260" width="340" height="80" fill="#0D1A3A" opacity="0.6"/>
        {[20,55,90,130,160,200,230,265,295].map((x,i)=>(
          <rect key={i} x={x} y={260 - (i%3===0?60:i%3===1?40:25)} width={i%2===0?20:14} height={i%3===0?60:i%3===1?40:25}
            fill="#0D1A3A" opacity={0.4+i*0.05}/>
        ))}

        {/* Road at bottom */}
        <rect x="0" y="280" width="340" height="40" fill="#111827"/>
        {[0,1,2,3,4,5].map(i=>(
          <rect key={i} x={i*60+10} y={296} width={36} height={8} rx={4} fill={ORANGE} opacity="0.8"/>
        ))}

        {/* Connection lines from hub to locations */}
        <line x1="170" y1="110" x2="80" y2="190" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6"/>
        <line x1="170" y1="110" x2="140" y2="210" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6"/>
        <line x1="170" y1="110" x2="200" y2="210" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6"/>
        <line x1="170" y1="110" x2="255" y2="185" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6"/>
        <line x1="170" y1="110" x2="60" y2="160" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5"/>
        <line x1="170" y1="110" x2="280" y2="160" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5"/>

        {/* Hub circle */}
        <circle cx="170" cy="85" r="52" fill="#0D1A3A" stroke={ORANGE} strokeWidth="2"/>
        <circle cx="170" cy="85" r="44" fill="#142240" stroke={ORANGE} strokeWidth="1" opacity="0.5"/>
        {/* Tower icon */}
        <path d="M170 55 L158 95 L182 95 Z" fill={ORANGE} opacity="0.9"/>
        <rect x="168" y="95" width="4" height="14" rx="2" fill={ORANGE}/>
        <path d="M155 62 Q162 68 170 65 Q178 68 185 62" stroke={ORANGE} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M150 56 Q160 64 170 60 Q180 64 190 56" stroke={ORANGE} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7"/>
        <text x="170" y="122" textAnchor="middle" fill="white" fontSize="9" fontFamily="Cairo,sans-serif" fontWeight="700">Control Hub</text>

        {/* Passenger avatars with location pins */}
        {[
          {x:60,y:150,label:"Passenger\nlocation"},
          {x:140,y:200,label:""},
          {x:200,y:200,label:""},
          {x:280,y:155,label:"Passenger\nlocation"},
        ].map((p,i)=>(
          <g key={i}>
            {/* Location pin */}
            <path d={`M${p.x} ${p.y-24} Q${p.x-12} ${p.y-40} ${p.x} ${p.y-48} Q${p.x+12} ${p.y-40} ${p.x} ${p.y-24} Z`}
              fill={i===0||i===3?"#EA5455":ORANGE}/>
            <circle cx={p.x} cy={p.y-42} r="5" fill="white" opacity="0.9"/>
            {/* Person icon */}
            <circle cx={p.x} cy={p.y-10} r="12" fill="#1E3A8A" stroke={ORANGE} strokeWidth="1.5"/>
            <circle cx={p.x} cy={p.y-13} r="5" fill="white" opacity="0.8"/>
            <path d={`M${p.x-7} ${p.y-2} Q${p.x} ${p.y+4} ${p.x+7} ${p.y-2}`} fill="white" opacity="0.7"/>
            {p.label && (
              <text x={p.x} y={p.y+14} textAnchor="middle" fill="white" fontSize="8" fontFamily="Cairo,sans-serif" opacity="0.7">
                {p.label.split("\n")[0]}
              </text>
            )}
            {p.label && (
              <text x={p.x} y={p.y+24} textAnchor="middle" fill="white" fontSize="8" fontFamily="Cairo,sans-serif" opacity="0.7">
                {p.label.split("\n")[1]}
              </text>
            )}
          </g>
        ))}

        {/* Speeding microbus */}
        <g transform="translate(40, 275)">
          <rect x="0" y="0" width="80" height="40" rx="6" fill={ORANGE}/>
          <rect x="2" y="3" width="28" height="20" rx="3" fill="white" opacity="0.5"/>
          <rect x="33" y="3" width="44" height="20" rx="3" fill="white" opacity="0.5"/>
          <rect x="0" y="37" width="80" height="3" rx="1" fill="#E8700F"/>
          <circle cx="18" cy="44" r="8" fill={NAVY}/>
          <circle cx="18" cy="44" r="4" fill="#374151"/>
          <circle cx="62" cy="44" r="8" fill={NAVY}/>
          <circle cx="62" cy="44" r="4" fill="#374151"/>
          <rect x="-6" y="10" width="7" height="10" rx="2" fill="#FEF3C7" opacity="0.9"/>
          {/* Speed lines */}
          <line x1="-14" y1="12" x2="-28" y2="12" stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
          <line x1="-14" y1="20" x2="-32" y2="20" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
          <line x1="-14" y1="28" x2="-24" y2="28" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
        </g>
      </svg>
    </div>
  );
}

/* ══════════ SLIDE 3 — Van CTA ══════════ */
function VanSlide() {
  return (
    <div className="flex flex-col items-center justify-center w-full" style={{ height: 460 }}>
      <svg width="340" height="300" viewBox="0 0 340 300" fill="none">
        {/* Ground shadow */}
        <ellipse cx="170" cy="268" rx="110" ry="16" fill="#000" opacity="0.3"/>

        {/* TOYOTA HIACE — 3/4 front view */}
        {/* Body */}
        <path d="M60 160 Q65 90 100 75 L240 75 Q275 90 280 160 L280 240 Q280 256 264 256 L76 256 Q60 256 60 240 Z" fill={ORANGE}/>
        {/* Roof curve */}
        <path d="M100 75 Q170 62 240 75" fill="none" stroke="#E8700F" strokeWidth="3"/>
        {/* Body shadow bottom */}
        <rect x="60" y="220" width="220" height="36" rx="0" fill="#E8700F"/>

        {/* Windshield */}
        <path d="M108 80 Q170 68 232 80 L228 148 Q170 158 112 148 Z" fill="#1A3A6A" opacity="0.85"/>
        <path d="M112 84 Q170 73 228 84 L224 144 Q170 153 116 144 Z" fill="#1E4A8A" opacity="0.6"/>
        {/* Windshield reflections */}
        <path d="M118 90 Q140 80 160 88" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
        <path d="M122 105 Q145 95 168 102" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.2"/>
        {/* Wipers */}
        <path d="M140 148 Q155 140 170 148" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        <path d="M200 148 Q215 140 230 148" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>

        {/* Left side windows */}
        <rect x="65" y="110" width="36" height="52" rx="4" fill="#1A3A6A" opacity="0.7"/>
        {/* Right side windows */}
        <rect x="239" y="110" width="36" height="52" rx="4" fill="#1A3A6A" opacity="0.7"/>

        {/* Headlights */}
        <rect x="64" y="155" width="28" height="22" rx="4" fill="#FEF9C3" opacity="0.9"/>
        <rect x="248" y="155" width="28" height="22" rx="4" fill="#FEF9C3" opacity="0.9"/>
        {/* Headlight glow */}
        <ellipse cx="78" cy="166" rx="22" ry="14" fill="#FEF3C7" opacity="0.35"/>
        <ellipse cx="262" cy="166" rx="22" ry="14" fill="#FEF3C7" opacity="0.35"/>

        {/* Grille */}
        <rect x="98" y="205" width="144" height="34" rx="6" fill="#0D1A3A"/>
        {[0,1,2,3].map(i=>(
          <rect key={i} x={102+i*36} y="209" width="28" height="26" rx="3" fill="#162440"/>
        ))}
        {/* Toyota logo badge */}
        <ellipse cx="170" cy="222" rx="12" ry="8" fill="white" opacity="0.15"/>
        <text x="170" y="225" textAnchor="middle" fill="white" fontSize="8" fontFamily="sans-serif" fontWeight="700" opacity="0.5">TOYOTA</text>

        {/* Front bumper */}
        <rect x="80" y="240" width="180" height="16" rx="6" fill="#E8700F"/>

        {/* Wheels */}
        <circle cx="105" cy="258" r="22" fill="#1A1A2E"/>
        <circle cx="105" cy="258" r="16" fill="#0D0D1A"/>
        <circle cx="105" cy="258" r="10" fill="#2A2A4A"/>
        {[0,1,2,3,4].map(i=>(
          <line key={i} x1={105+10*Math.cos(i*Math.PI*2/5)} y1={258+10*Math.sin(i*Math.PI*2/5)}
            x2={105+16*Math.cos(i*Math.PI*2/5)} y2={258+16*Math.sin(i*Math.PI*2/5)}
            stroke="#9CA3AF" strokeWidth="2" opacity="0.6"/>
        ))}
        <circle cx="235" cy="258" r="22" fill="#1A1A2E"/>
        <circle cx="235" cy="258" r="16" fill="#0D0D1A"/>
        <circle cx="235" cy="258" r="10" fill="#2A2A4A"/>
        {[0,1,2,3,4].map(i=>(
          <line key={i} x1={235+10*Math.cos(i*Math.PI*2/5)} y1={258+10*Math.sin(i*Math.PI*2/5)}
            x2={235+16*Math.cos(i*Math.PI*2/5)} y2={258+16*Math.sin(i*Math.PI*2/5)}
            stroke="#9CA3AF" strokeWidth="2" opacity="0.6"/>
        ))}

        {/* Key icon */}
        <g transform="translate(270, 90)">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#F5D06A" strokeWidth="2.5"/>
          <circle cx="12" cy="12" r="5" fill="none" stroke="#F5D06A" strokeWidth="2"/>
          <line x1="20" y1="20" x2="34" y2="34" stroke="#F5D06A" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="28" y1="34" x2="28" y2="40" stroke="#F5D06A" strokeWidth="2" strokeLinecap="round"/>
          <line x1="32" y1="36" x2="36" y2="36" stroke="#F5D06A" strokeWidth="2" strokeLinecap="round"/>
        </g>

        {/* Sparkles */}
        {[[295,50],[36,80],[308,175],[28,175]].map(([x,y],i)=>(
          <g key={i}>
            <line x1={x} y1={y-6} x2={x} y2={y+6} stroke="#F5D06A" strokeWidth="1.5" opacity="0.7"/>
            <line x1={x-6} y1={y} x2={x+6} y2={y} stroke="#F5D06A" strokeWidth="1.5" opacity="0.7"/>
            <line x1={x-4} y1={y-4} x2={x+4} y2={y+4} stroke="#F5D06A" strokeWidth="1" opacity="0.4"/>
            <line x1={x+4} y1={y-4} x2={x-4} y2={y+4} stroke="#F5D06A" strokeWidth="1" opacity="0.4"/>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ══════════ DOT INDICATOR ══════════ */
function Dots({ current, total, onDot }: { current: number; total: number; onDot: (i: number) => void }) {
  return (
    <div className="flex items-center gap-2 justify-center">
      {Array.from({ length: total }).map((_, i) => (
        <button key={i} onClick={() => onDot(i)}
          style={{
            width: i === current ? 22 : 8,
            height: 8,
            borderRadius: 4,
            background: i === current ? ORANGE : "rgba(255,255,255,0.3)",
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s",
            padding: 0,
          }}
        />
      ))}
    </div>
  );
}

/* ══════════ MAIN COMPONENT ══════════ */
export function Onboarding() {
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      hero: <EagleSVG />,
      title: "وصّل. اكسب. انطلق.",
      subtitle: "التطبيق الأول للسائق المصري المحترف",
    },
    {
      hero: <HubSlide />,
      title: "نظّم رحلتك. استقبل طلبات الركاب. وفّر وقتك.",
      subtitle: "",
    },
    {
      hero: <VanSlide />,
      title: "انضم لأسرة وصلة وابدأ رحلتك الآن.",
      subtitle: "",
      cta: true,
    },
  ];

  const cur = slides[slide];

  return (
    <div
      dir="rtl"
      className="relative w-full h-screen overflow-hidden flex flex-col"
      style={{ fontFamily: "'Cairo',sans-serif", background: `linear-gradient(170deg, ${DARK} 0%, ${NAVY} 50%, #0D1A3A 100%)` }}
    >
      {/* Diagonal speed lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid slice">
        {[...Array(14)].map((_,i) => (
          <line key={i} x1={`${-8+i*9}%`} y1="0%" x2={`${i*9+4}%`} y2="100%"
            stroke="rgba(244,124,26,0.05)" strokeWidth="1"/>
        ))}
      </svg>

      {/* Logo */}
      <div className="relative z-10 pt-11 flex justify-center">
        <Logo />
      </div>

      {/* Hero area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-between px-4 pb-2">

        {/* Slide hero */}
        <div className="flex items-center justify-center w-full" style={{ flex: 1 }}>
          {cur.hero}
        </div>

        {/* Text */}
        <div className="text-center w-full px-4 mb-4">
          <p
            className="font-black leading-tight"
            style={{
              fontFamily: "'Cairo',sans-serif",
              color: "white",
              fontSize: slide === 0 ? 28 : 22,
              textShadow: "0 2px 16px rgba(0,0,0,0.5)",
              marginBottom: 6,
            }}
          >
            {cur.title}
          </p>
          {cur.subtitle && (
            <p className="text-sm" style={{ color: "#7B8EBE", fontFamily:"'Cairo',sans-serif" }}>
              {cur.subtitle}
            </p>
          )}
        </div>

        {/* Dots */}
        <div className="mb-4">
          <Dots current={slide} total={3} onDot={setSlide} />
        </div>

        {/* CTA buttons */}
        {cur.cta ? (
          <div className="w-full px-5 pb-10 flex flex-col gap-3">
            <button
              className="w-full py-4 text-white text-lg font-black rounded-full"
              style={{
                background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`,
                fontFamily: "'Cairo',sans-serif",
                boxShadow: "0 6px 28px rgba(244,124,26,0.5), inset 0 1px 0 rgba(255,255,255,0.2)",
              }}
            >
              ابدأ التسجيل كسائق
            </button>
            <button
              className="w-full py-3.5 font-bold text-lg rounded-full"
              style={{
                background: "transparent",
                border: "2px solid rgba(255,255,255,0.3)",
                color: "white",
                fontFamily: "'Cairo',sans-serif",
              }}
            >
              سجّل دخول
            </button>
          </div>
        ) : (
          <div className="w-full px-5 pb-10">
            <button
              onClick={() => setSlide(s => Math.min(s + 1, 2))}
              className="w-full py-4 text-white text-lg font-black rounded-full"
              style={{
                background: `linear-gradient(135deg, ${ORANGE}, #E8700F)`,
                fontFamily: "'Cairo',sans-serif",
                boxShadow: "0 6px 28px rgba(244,124,26,0.5)",
              }}
            >
              {slide === 0 ? "🚌 ابدأ رحلتك" : "التالي →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
