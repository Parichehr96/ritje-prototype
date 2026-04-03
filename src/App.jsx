import { useState, useEffect, useCallback, createContext, useContext, useRef } from "react";

// ─── THEMES ───
const THEMES = {
  dark: {
    id:"dark", label:"Midnight",
    accent:"#06C167", bg:"#000000", card:"#1A1A1A", card2:"#252525",
    gray:"#8E8E93", text:"#FFFFFF", textInvert:"#000000", danger:"#FF6B6B", blue:"#4A9EFF",
    mapBg:"#0D1117", mapGrid:"#1a2332", mapRoad:"#2a3a4a", mapWater:"#111d2b",
    gradientFrom:"#0a2e1a", border:"#222", navBg:"#1A1A1A", navBorder:"#2a2a2a",
    accentSoft:"rgba(6,193,103,0.12)", accentFaint:"rgba(6,193,103,0.08)",
    accentBorder:"rgba(6,193,103,0.2)", accentOverlay:"rgba(0,0,0,0.15)",
    subtleBorder:"#1a1a1a", subtleLine:"#1f1f1f", outerBg:"#111",
    rideSubtext:"rgba(0,0,0,0.55)", shadow:"rgba(0,0,0,0.5)",
  },
  light: {
    id:"light", label:"Daylight",
    accent:"#06C167", bg:"#F7F7F8", card:"#FFFFFF", card2:"#F0F0F2",
    gray:"#6B6B76", text:"#111111", textInvert:"#FFFFFF", danger:"#E5484D", blue:"#3B82F6",
    mapBg:"#E4EAF0", mapGrid:"#D0D8E2", mapRoad:"#B0BCC8", mapWater:"#BDD4EA",
    gradientFrom:"#E6F7EE", border:"#E4E4E7", navBg:"#FFF", navBorder:"#E4E4E7",
    accentSoft:"rgba(6,193,103,0.10)", accentFaint:"rgba(6,193,103,0.06)",
    accentBorder:"rgba(6,193,103,0.25)", accentOverlay:"rgba(255,255,255,0.35)",
    subtleBorder:"#EBEBEB", subtleLine:"#F0F0F0", outerBg:"#EBEBEE",
    rideSubtext:"rgba(0,0,0,0.5)", shadow:"rgba(0,0,0,0.12)",
  },
  ocean: {
    id:"ocean", label:"Ocean",
    accent:"#0EA5E9", bg:"#0B1120", card:"#131B2E", card2:"#1A2540",
    gray:"#7B8BA5", text:"#E8EDF5", textInvert:"#0B1120", danger:"#F87171", blue:"#38BDF8",
    mapBg:"#0A0F1E", mapGrid:"#151E35", mapRoad:"#1E2D50", mapWater:"#0E1A32",
    gradientFrom:"#0B1A30", border:"#1E2D4A", navBg:"#131B2E", navBorder:"#1E2D4A",
    accentSoft:"rgba(14,165,233,0.14)", accentFaint:"rgba(14,165,233,0.07)",
    accentBorder:"rgba(14,165,233,0.25)", accentOverlay:"rgba(0,0,0,0.2)",
    subtleBorder:"#1A2540", subtleLine:"#1E2D4A", outerBg:"#070D18",
    rideSubtext:"rgba(0,0,0,0.55)", shadow:"rgba(0,0,0,0.5)",
  },
  sunset: {
    id:"sunset", label:"Sunset",
    accent:"#F97316", bg:"#1A0F0A", card:"#261810", card2:"#302018",
    gray:"#9A8578", text:"#FAF0E8", textInvert:"#1A0F0A", danger:"#EF4444", blue:"#FB923C",
    mapBg:"#140C08", mapGrid:"#2A1C14", mapRoad:"#3A2A20", mapWater:"#1E1510",
    gradientFrom:"#2A1808", border:"#3A2818", navBg:"#261810", navBorder:"#3A2818",
    accentSoft:"rgba(249,115,22,0.14)", accentFaint:"rgba(249,115,22,0.07)",
    accentBorder:"rgba(249,115,22,0.25)", accentOverlay:"rgba(0,0,0,0.2)",
    subtleBorder:"#302018", subtleLine:"#3A2818", outerBg:"#100A06",
    rideSubtext:"rgba(0,0,0,0.55)", shadow:"rgba(0,0,0,0.5)",
  },
};

const ThemeContext = createContext(THEMES.dark);
const useTheme = () => useContext(ThemeContext);

// ─── ICONS (theme-aware hook) ───
function useIcons() {
  const t = useTheme();
  return {
    home:(a)=><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={a?t.accent:t.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1"/></svg>,
    wallet:(a)=><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={a?t.accent:t.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h.01M2 10h20"/></svg>,
    profile:(a)=><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={a?t.accent:t.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-7 8-7s8 3 8 7"/></svg>,
    close:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={t.text} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    search:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.gray} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    arrow:(c)=><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c||t.textInvert} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
    car:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17h2m10 0h2M3 11l1.5-5A2 2 0 016.4 4h11.2a2 2 0 011.9 1.5L21 11M3 11h18v5a1 1 0 01-1 1H4a1 1 0 01-1-1v-5z"/><circle cx="7" cy="17" r="1"/><circle cx="17" cy="17" r="1"/></svg>,
    phone:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.textInvert} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
    star:<svg width="12" height="12" viewBox="0 0 24 24" fill={t.accent} stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    pin:(c)=><svg width="16" height="16" viewBox="0 0 24 24" fill={c||t.accent} stroke="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>,
    clock:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.gray} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    back:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={t.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
    credit:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 10h8M8 14h8"/></svg>,
    chevron:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
    palette:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="7" r="1.2" fill="#06C167"/><circle cx="7" cy="12" r="1.2" fill="#0EA5E9"/><circle cx="17" cy="12" r="1.2" fill="#F97316"/><circle cx="12" cy="17" r="1.2" fill="#8B5CF6"/></svg>,
    check:(c)=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    clearX:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.gray} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    locate:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.text} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/></svg>,
  };
}

// ─── LOCATIONS DB ───
const LOCATIONS = [
  { name:"Goes, Zeeland", x:245, y:315 },
  { name:"Rotterdam Centraal", x:200, y:125 },
  { name:"Middelburg", x:145, y:340 },
  { name:"Zierikzee", x:210, y:290 },
  { name:"Collijnsplaat", x:225, y:275 },
  { name:"Amsterdam Centraal", x:215, y:35 },
  { name:"Vlissingen", x:115, y:370 },
  { name:"Bergen op Zoom", x:295, y:290 },
  { name:"Breda", x:335, y:230 },
  { name:"Dordrecht", x:245, y:160 },
  { name:"Delft", x:175, y:130 },
  { name:"Den Haag", x:155, y:100 },
  { name:"Utrecht", x:275, y:55 },
  { name:"Terneuzen", x:155, y:405 },
  { name:"Roosendaal", x:310, y:265 },
];

const USER_LOC = { x: 225, y: 275, name: "Collijnsplaat" }; // default user location

// ─── INTERACTIVE MAP ───
function InteractiveMap({ pins, userLoc, onTap, style: extraStyle }) {
  const t = useTheme();
  const ux = userLoc?.x ?? USER_LOC.x;
  const uy = userLoc?.y ?? USER_LOC.y;
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef(null);
  const lastOffset = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    setDragging(true);
    dragStart.current = { x: e.clientX - lastOffset.current.x, y: e.clientY - lastOffset.current.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e) => {
    if (!dragging || !dragStart.current) return;
    const nx = e.clientX - dragStart.current.x;
    const ny = e.clientY - dragStart.current.y;
    setOffset({ x: nx, y: ny });
  };
  const handlePointerUp = (e) => {
    if (!dragging) return;
    lastOffset.current = { ...offset };
    setDragging(false);
    dragStart.current = null;
  };

  const handleClick = (e) => {
    if (!onTap) return;
    // ignore if user dragged more than 6px
    if (Math.abs(offset.x - lastOffset.current.x) > 6 || Math.abs(offset.y - lastOffset.current.y) > 6) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const scaleX = 500 / rect.width;
    const scaleY = 450 / rect.height;
    const rawX = (e.clientX - rect.left) * scaleX - offset.x * scaleX;
    const rawY = (e.clientY - rect.top) * scaleY - offset.y * scaleY;
    // snap to nearby location
    let best = null, bestD = 28;
    for (const loc of LOCATIONS) {
      const d = Math.hypot(loc.x - rawX, loc.y - rawY);
      if (d < bestD) { bestD = d; best = loc; }
    }
    if (best) onTap({ x: best.x, y: best.y, name: best.name });
    else onTap({ x: Math.round(rawX), y: Math.round(rawY), name: "" });
  };

  // pin renderer
  const renderPin = (p, color, key) => (
    <g key={key}>
      <ellipse cx={p.x} cy={p.y + 3} rx="7" ry="2.5" fill="black" opacity="0.2"/>
      <path d={`M${p.x} ${p.y} l0 -22`} stroke={color} strokeWidth="3" strokeLinecap="round"/>
      <circle cx={p.x} cy={p.y - 22} r="10" fill={color}/>
      <circle cx={p.x} cy={p.y - 22} r="4" fill={t.id === "light" ? "#fff" : t.text}/>
    </g>
  );

  return (
    <div style={{ width: "100%", height: "100%", background: t.mapBg, overflow: "hidden", touchAction: "none", cursor: dragging ? "grabbing" : "grab", ...extraStyle }}>
      <svg width="100%" height="100%" viewBox="0 0 500 450" preserveAspectRatio="xMidYMid slice"
        onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}
        onClick={handleClick}
        style={{ display: "block", userSelect: "none" }}>
        <g transform={`translate(${offset.x * 1.2},${offset.y * 1.2})`}>
          <rect x="-200" y="-200" width="900" height="900" fill={t.mapBg}/>

          {/* grid */}
          {[...Array(40)].map((_, i) => <line key={`h${i}`} x1="-200" y1={i * 25 - 200} x2="700" y2={i * 25 - 200} stroke={t.mapGrid} strokeWidth="0.4"/>)}
          {[...Array(40)].map((_, i) => <line key={`v${i}`} x1={i * 25 - 200} y1="-200" x2={i * 25 - 200} y2="700" stroke={t.mapGrid} strokeWidth="0.4"/>)}

          {/* water (Zeeland estuary) */}
          <path d="M0 250 Q60 240 130 260 Q180 275 200 265 Q220 255 260 270 Q310 285 350 268 Q400 250 500 260 L500 450 L0 450 Z" fill={t.mapWater} opacity="0.45"/>
          <path d="M100 290 Q150 280 190 295 Q220 305 250 295 L250 340 Q220 350 190 340 Q150 330 100 340 Z" fill={t.mapWater} opacity="0.3"/>
          <path d="M0 380 Q80 370 160 385 Q240 400 320 385 Q400 370 500 380 L500 450 L0 450 Z" fill={t.mapWater} opacity="0.5"/>

          {/* highways */}
          <path d="M215 0 Q210 50 215 110 Q220 170 225 230 Q228 270 235 320 Q238 360 230 450" stroke={t.mapRoad} strokeWidth="5" fill="none"/>
          <path d="M0 120 Q80 115 160 125 Q240 135 320 120 Q400 105 500 115" stroke={t.mapRoad} strokeWidth="5" fill="none"/>
          <path d="M0 220 Q80 210 160 225 Q200 232 250 225 Q340 210 500 215" stroke={t.mapRoad} strokeWidth="4" fill="none"/>

          {/* secondary roads */}
          <path d="M155 100 Q165 170 150 240 Q140 300 145 340 Q148 380 155 450" stroke={t.mapRoad} strokeWidth="2.5" fill="none"/>
          <path d="M310 0 Q305 80 315 160 Q320 220 310 280 Q305 330 310 400" stroke={t.mapRoad} strokeWidth="2.5" fill="none"/>
          <path d="M0 50 Q100 45 200 55 Q300 65 400 50 L500 48" stroke={t.mapRoad} strokeWidth="3" fill="none"/>
          <path d="M0 330 Q100 320 200 335 Q300 345 400 330 L500 325" stroke={t.mapRoad} strokeWidth="2.5" fill="none"/>

          {/* minor roads */}
          <path d="M80 0 Q85 80 90 160 Q95 240 88 320 Q82 380 85 450" stroke={t.mapRoad} strokeWidth="1.5" fill="none" opacity="0.6"/>
          <path d="M400 0 Q395 100 405 200 Q410 300 400 450" stroke={t.mapRoad} strokeWidth="1.5" fill="none" opacity="0.6"/>
          <path d="M0 170 Q120 160 240 175 Q360 190 500 170" stroke={t.mapRoad} strokeWidth="1.5" fill="none" opacity="0.5"/>
          <path d="M180 280 Q220 275 260 285 Q300 295 340 280" stroke={t.mapRoad} strokeWidth="1.5" fill="none" opacity="0.5"/>
          <path d="M100 350 Q170 340 230 355 Q300 365 370 350" stroke={t.mapRoad} strokeWidth="1.2" fill="none" opacity="0.4"/>

          {/* location dots + labels */}
          {LOCATIONS.map((loc, i) => (
            <g key={i} opacity="0.55">
              <circle cx={loc.x} cy={loc.y} r="3" fill={t.gray}/>
              <text x={loc.x + 8} y={loc.y + 4} fill={t.gray} fontSize="9" fontFamily="-apple-system, sans-serif" fontWeight="500">{loc.name.split(",")[0]}</text>
            </g>
          ))}

          {/* route lines between pins */}
          {pins.length === 2 && (
            <path d={`M${pins[0].x} ${pins[0].y} Q${(pins[0].x + pins[1].x) / 2} ${Math.min(pins[0].y, pins[1].y) - 30} ${pins[1].x} ${pins[1].y}`}
              stroke={t.accent} strokeWidth="3" fill="none" strokeDasharray="8 4" opacity="0.75"/>
          )}
          {pins.length === 1 && pins[0].routeFrom && (
            <path d={`M${pins[0].routeFrom.x} ${pins[0].routeFrom.y} Q${(pins[0].routeFrom.x + pins[0].x) / 2} ${Math.min(pins[0].routeFrom.y, pins[0].y) - 30} ${pins[0].x} ${pins[0].y}`}
              stroke={t.accent} strokeWidth="3" fill="none" strokeDasharray="8 4" opacity="0.75"/>
          )}

          {/* user location pulsing dot */}
          <circle cx={ux} cy={uy} r="16" fill={t.blue} opacity="0.1">
            <animate attributeName="r" values="12;22;12" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.15;0.03;0.15" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx={ux} cy={uy} r="7" fill={t.blue} opacity="0.25"/>
          <circle cx={ux} cy={uy} r="4.5" fill={t.blue} stroke={t.text} strokeWidth="2"/>

          {/* pins */}
          {pins.map((p, i) => renderPin(p, p.color || t.accent, `pin-${i}`))}
        </g>
      </svg>
    </div>
  );
}

// ─── SHARED UI ───
function PhoneFrame({ children }) {
  const t = useTheme();
  return <div style={{ width:390, maxWidth:"100%", height:844, maxHeight:"100dvh", background:t.bg, display:"flex", flexDirection:"column", overflow:"hidden", position:"relative", fontFamily:"'SF Pro Display',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", margin:"0 auto", transition:"background 0.35s" }}>{children}</div>;
}

function BottomNav({ active, onNav }) {
  const t = useTheme(); const I = useIcons();
  const items = [{id:"wallet",label:"Wallet",icon:I.wallet},{id:"home",label:"Home",icon:I.home},{id:"profile",label:"Profile",icon:I.profile}];
  return (
    <div style={{ display:"flex", justifyContent:"space-around", alignItems:"center", padding:"12px 0 28px", background:t.navBg, borderTop:`1px solid ${t.navBorder}`, flexShrink:0, transition:"background 0.35s" }}>
      {items.map(it=><button key={it.id} onClick={()=>onNav(it.id)} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:4, padding:"4px 20px" }}>{it.icon(active===it.id)}<span style={{ fontSize:11, color:active===it.id?t.accent:t.gray, fontWeight:500 }}>{it.label}</span></button>)}
    </div>
  );
}

function Btn({ children, onClick, green, style: s }) {
  const t = useTheme();
  return <button onClick={onClick} style={{ background:green?t.accent:t.card2, color:green?t.textInvert:t.text, border:"none", borderRadius:12, padding:"16px 24px", fontSize:16, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, width:"100%", letterSpacing:-0.2, transition:"background 0.35s, color 0.35s", ...s }}>{children}</button>;
}

function FloatingBtn({ children, onClick, style: s }) {
  const t = useTheme();
  return <button onClick={onClick} style={{ background:t.card, border:"none", borderRadius:"50%", width:40, height:40, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", boxShadow:`0 2px 12px ${t.shadow}`, flexShrink:0, ...s }}>{children}</button>;
}

// ─── SIMPLE MAP (non-interactive, for searching/match screens) ───
function MapPlaceholder({ variant = "region" }) {
  const t = useTheme();
  return (
    <div style={{ width:"100%", height:"100%", background:t.mapBg, borderRadius:12, overflow:"hidden" }}>
      <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {[...Array(16)].map((_,i)=><line key={`h${i}`} x1="0" y1={i*20} x2="400" y2={i*20} stroke={t.mapGrid} strokeWidth="0.5"/>)}
        {[...Array(16)].map((_,i)=><line key={`v${i}`} x1={i*25} y1="0" x2={i*25} y2="300" stroke={t.mapGrid} strokeWidth="0.5"/>)}
        <path d="M0 150Q100 140 200 120T400 100" stroke={t.mapRoad} strokeWidth="3" fill="none"/>
        <path d="M50 0Q60 100 80 200T100 300" stroke={t.mapRoad} strokeWidth="2" fill="none"/>
        <path d="M200 0Q210 80 240 160T280 300" stroke={t.mapRoad} strokeWidth="2" fill="none"/>
        <path d="M0 220Q150 200 300 240T400 230" stroke={t.mapRoad} strokeWidth="2" fill="none"/>
        <path d="M0 240Q100 230 200 245Q300 260 400 240L400 300L0 300Z" fill={t.mapWater} opacity="0.35"/>
        {variant==="route"&&<><path d="M80 200Q120 180 180 140Q240 100 320 80" stroke={t.accent} strokeWidth="3" fill="none" strokeDasharray="8 4" opacity=".8"/><circle cx="80" cy="200" r="8" fill={t.accent} opacity=".3"/><circle cx="80" cy="200" r="4" fill={t.accent}/><circle cx="320" cy="80" r="8" fill={t.danger} opacity=".3"/><circle cx="320" cy="80" r="4" fill={t.danger}/></>}
        {variant==="searching"&&<><path d="M80 200Q120 180 180 140Q240 100 320 80" stroke={t.accent} strokeWidth="3" fill="none"/><circle cx="80" cy="200" r="6" fill={t.accent}/><circle cx="320" cy="80" r="6" fill={t.danger}/><circle cx="200" cy="140" r="30" fill="none" stroke={t.accent} strokeWidth="1.5" opacity=".4" strokeDasharray="4 3"><animateTransform attributeName="transform" type="rotate" from="0 200 140" to="360 200 140" dur="3s" repeatCount="indefinite"/></circle><circle cx="200" cy="140" r="20" fill="none" stroke={t.accent} strokeWidth="1" opacity=".25" strokeDasharray="3 5"><animateTransform attributeName="transform" type="rotate" from="360 200 140" to="0 200 140" dur="4s" repeatCount="indefinite"/></circle></>}
        {variant==="overlap"&&<><path d="M60 220Q130 170 200 140Q270 110 340 70" stroke={t.accent} strokeWidth="2.5" fill="none" opacity=".5"/><path d="M100 240Q160 180 200 140Q260 100 300 60" stroke={t.blue} strokeWidth="2.5" fill="none" opacity=".5"/><path d="M130 200Q165 170 200 140Q250 110 300 80" stroke={t.text} strokeWidth="2" fill="none" opacity=".6"/><circle cx="130" cy="200" r="4" fill={t.accent}/><circle cx="300" cy="80" r="4" fill={t.danger}/></>}
        {variant==="driver"&&<><path d="M80 200Q120 180 180 140Q240 100 320 80" stroke={t.blue} strokeWidth="3" fill="none"/><circle cx="80" cy="200" r="5" fill={t.blue}/><circle cx="320" cy="80" r="5" fill={t.blue}/><rect x="185" y="125" width="30" height="30" rx="6" fill={t.card2} stroke={t.blue} strokeWidth="1.5"/><text x="200" y="145" textAnchor="middle" fontSize="14">🚗</text></>}
      </svg>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RIDER STEP 1: SELECT DESTINATION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function RiderStep1({ onNext, onClose }) {
  const t = useTheme(); const I = useIcons();
  const [query, setQuery] = useState("");
  const [showSugs, setShowSugs] = useState(false);
  const inputRef = useRef(null);

  const filtered = query.length > 0
    ? LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const selectLoc = (loc) => {
    onNext({ x: loc.x, y: loc.y, name: loc.name });
  };

  const handleMapTap = (p) => {
    onNext(p);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
      <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
        <InteractiveMap pins={[]} userLoc={USER_LOC} onTap={handleMapTap} />

        {/* TOP OVERLAY */}
        <div style={{ position:"absolute", top:0, left:0, right:0, zIndex:10, padding:"14px 16px 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div style={{ color:t.text, fontSize:18, fontWeight:700 }}>Where to?</div>
            <FloatingBtn onClick={onClose}>{I.close}</FloatingBtn>
          </div>
          <div style={{ position:"relative" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, background:t.card, borderRadius:14, padding:"14px 16px", boxShadow:`0 4px 24px ${t.shadow}`, border:`1px solid ${t.border}` }}>
              {I.search}
              <input ref={inputRef} value={query}
                onChange={e => { setQuery(e.target.value); setShowSugs(e.target.value.length > 0); }}
                onFocus={() => query.length > 0 && setShowSugs(true)}
                placeholder="Search destination…"
                style={{ background:"none", border:"none", outline:"none", color:t.text, fontSize:15, flex:1, fontFamily:"inherit" }}
              />
              {query && <button onClick={() => { setQuery(""); setShowSugs(false); }} style={{ background:"none", border:"none", cursor:"pointer", padding:2 }}>{I.clearX}</button>}
            </div>
            {showSugs && filtered.length > 0 && (
              <div style={{ position:"absolute", top:"100%", left:0, right:0, marginTop:6, background:t.card, borderRadius:14, overflow:"hidden", boxShadow:`0 8px 30px ${t.shadow}`, border:`1px solid ${t.border}`, maxHeight:240, overflowY:"auto", zIndex:20 }}>
                {filtered.map((loc, i) => (
                  <button key={i} onClick={() => selectLoc(loc)} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", width:"100%", background:"none", border:"none", cursor:"pointer", borderBottom: i < filtered.length - 1 ? `1px solid ${t.subtleLine}` : "none" }}>
                    {I.pin(t.danger)}
                    <div style={{ textAlign:"left" }}>
                      <div style={{ color:t.text, fontSize:15, fontWeight:500 }}>{loc.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RIDER STEP 2: SELECT PICKUP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function RiderStep2({ destPin, onBook, onSchedule, onBack, onClose }) {
  const t = useTheme(); const I = useIcons();
  const [query, setQuery] = useState("");
  const [pin, setPin] = useState(null);
  const [showSugs, setShowSugs] = useState(false);

  const filtered = query.length > 0
    ? LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const selectLoc = (loc) => {
    setPin({ x: loc.x, y: loc.y, name: loc.name, color: t.accent });
    setQuery(loc.name);
    setShowSugs(false);
  };

  const handleMapTap = (p) => {
    setPin({ ...p, color: t.accent });
    setQuery(p.name || "Dropped pin");
    setShowSugs(false);
  };

  // build pins array: always show dest (red), optionally pickup (green)
  const mapPins = [{ x: destPin.x, y: destPin.y, name: destPin.name, color: t.danger }];
  if (pin) mapPins.push({ ...pin, color: t.accent });

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
      <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
        <InteractiveMap pins={mapPins} userLoc={USER_LOC} onTap={handleMapTap} />

        {/* TOP OVERLAY */}
        <div style={{ position:"absolute", top:0, left:0, right:0, zIndex:10, padding:"14px 16px 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, gap:12 }}>
            <FloatingBtn onClick={onBack}>{I.back}</FloatingBtn>
            <div style={{ color:t.text, fontSize:18, fontWeight:700, flex:1, textAlign:"center" }}>Pickup location</div>
            <FloatingBtn onClick={onClose}>{I.close}</FloatingBtn>
          </div>
          {/* search */}
          <div style={{ position:"relative" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, background:t.card, borderRadius:14, padding:"14px 16px", boxShadow:`0 4px 24px ${t.shadow}`, border:`1px solid ${t.border}` }}>
              {I.search}
              <input value={query}
                onChange={e => { setQuery(e.target.value); setShowSugs(e.target.value.length > 0); setPin(null); }}
                onFocus={() => query.length > 0 && setShowSugs(true)}
                placeholder="Search pickup location…"
                style={{ background:"none", border:"none", outline:"none", color:t.text, fontSize:15, flex:1, fontFamily:"inherit" }}
              />
              {query && <button onClick={() => { setQuery(""); setPin(null); setShowSugs(false); }} style={{ background:"none", border:"none", cursor:"pointer", padding:2 }}>{I.clearX}</button>}
            </div>
            {showSugs && filtered.length > 0 && (
              <div style={{ position:"absolute", top:"100%", left:0, right:0, marginTop:6, background:t.card, borderRadius:14, overflow:"hidden", boxShadow:`0 8px 30px ${t.shadow}`, border:`1px solid ${t.border}`, maxHeight:240, overflowY:"auto", zIndex:20 }}>
                {filtered.map((loc, i) => (
                  <button key={i} onClick={() => selectLoc(loc)} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", width:"100%", background:"none", border:"none", cursor:"pointer", borderBottom: i < filtered.length - 1 ? `1px solid ${t.subtleLine}` : "none" }}>
                    {I.pin(t.accent)}
                    <div style={{ color:t.text, fontSize:15, fontWeight:500 }}>{loc.name}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM ROUTE CARD */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, zIndex:10, padding:"0 16px 14px" }}>
          <div style={{ background:t.card, borderRadius:16, padding:"14px 18px", boxShadow:`0 -2px 20px ${t.shadow}`, border:`1px solid ${t.border}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background: pin ? t.accent : t.gray, transition:"background 0.2s" }}/>
                <div style={{ width:1.5, height:22, background:t.border }}/>
                <div style={{ width:10, height:10, borderRadius:2, background:t.danger }}/>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ color: pin ? t.text : t.gray, fontSize:14, fontWeight: pin ? 600 : 400, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {pin ? (pin.name || "Dropped pin") : "Tap map to set pickup"}
                </div>
                <div style={{ height:1, background:t.subtleLine, margin:"8px 0" }}/>
                <div style={{ color:t.text, fontSize:14, fontWeight:500, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", opacity:0.7 }}>
                  {destPin.name || "Destination"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BUTTONS */}
      <div style={{ padding:"12px 20px 36px", display:"flex", gap:12, flexShrink:0, background:t.bg }}>
        <Btn onClick={() => pin && onSchedule()} style={{ flex:1 }}>Schedule</Btn>
        <Btn onClick={() => pin && onBook()} green={!!pin} style={{ flex:1.5 }}>Book now</Btn>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOME SCREEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HomeScreen({ onRide, onDrive, onNav }) {
  const t = useTheme(); const I = useIcons();
  return <>
    {/* STICKY HEADER */}
    <div style={{ padding:"52px 20px 12px", background:t.bg, flexShrink:0, zIndex:5, borderBottom:`1px solid ${t.subtleLine}`, transition:"background 0.35s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ width:44, height:44, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, border:`2px solid ${t.accent}` }}>👤</div>
        <div>
          <div style={{ color:t.gray, fontSize:13, fontWeight:500 }}>Good morning</div>
          <div style={{ color:t.text, fontSize:22, fontWeight:700, letterSpacing:-0.5 }}>Hello, Jack</div>
        </div>
      </div>
    </div>
    <div style={{ flex:1, overflow:"auto", padding:"0 20px" }}>
      <div style={{ marginTop:20 }}>
        <div style={{ color:t.text, fontSize:17, fontWeight:600, marginBottom:14, letterSpacing:-0.3 }}>How are you moving today?</div>
        <div style={{ display:"flex", gap:12 }}>
          <button onClick={onRide} style={{ flex:1, background:t.accent, border:"none", borderRadius:16, padding:"22px 16px", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"flex-start", gap:10, textAlign:"left" }}>
            <div style={{ width:40, height:40, borderRadius:12, background:t.accentOverlay, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.textInvert} strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
            </div>
            <div style={{ textAlign:"left" }}>
              <div style={{ color:t.textInvert, fontSize:16, fontWeight:700 }}>I need a ride</div>
              <div style={{ color:t.rideSubtext, fontSize:12, marginTop:2 }}>Find a volunteer driver</div>
            </div>
          </button>
          <button onClick={onDrive} style={{ flex:1, background:t.card, border:`1.5px solid ${t.border}`, borderRadius:16, padding:"22px 16px", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"flex-start", gap:10, textAlign:"left", transition:"background 0.35s" }}>
            <div style={{ width:40, height:40, borderRadius:12, background:t.card2, display:"flex", alignItems:"center", justifyContent:"center" }}>{I.car}</div>
            <div style={{ textAlign:"left" }}>
              <div style={{ color:t.text, fontSize:16, fontWeight:700 }}>I am driving</div>
              <div style={{ color:t.gray, fontSize:12, marginTop:2 }}>Offer a ride to others</div>
            </div>
          </button>
        </div>
      </div>
      <div style={{ marginTop:32 }}>
        <div style={{ color:t.text, fontSize:17, fontWeight:600, marginBottom:14, letterSpacing:-0.3 }}>Favourite routes</div>
        {[{from:"Amsterdam",to:"Zwolle",via:"Via Almere",time:"10:30"},{from:"Collijnsplaat",to:"Goes",via:"Direct",time:"14:00"}].map((r,i)=>(
          <div key={i} style={{ background:t.card, borderRadius:14, padding:"16px 18px", marginBottom:10, display:"flex", alignItems:"center", justifyContent:"space-between", border:`1px solid ${t.border}`, transition:"background 0.35s" }}>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:t.accent }}/><div style={{ width:1.5, height:20, background:t.border }}/><div style={{ width:8, height:8, borderRadius:2, background:t.danger }}/>
              </div>
              <div><div style={{ color:t.text, fontSize:15, fontWeight:600 }}>{r.from} → {r.to}</div><div style={{ color:t.gray, fontSize:12, marginTop:2 }}>{r.via}</div></div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>{I.clock}<span style={{ color:t.gray, fontSize:13 }}>{r.time}</span></div>
          </div>
        ))}
      </div>
      <div style={{ background:`linear-gradient(135deg,${t.gradientFrom},${t.card})`, borderRadius:16, padding:"18px 20px", marginTop:20, marginBottom:24, border:`1px solid ${t.accentBorder}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ color:t.gray, fontSize:12, fontWeight:500, textTransform:"uppercase", letterSpacing:1 }}>Community Credits</div>
            <div style={{ color:t.text, fontSize:28, fontWeight:700, marginTop:4 }}>142</div>
          </div>
          <div style={{ width:48, height:48, borderRadius:"50%", background:t.accentSoft, display:"flex", alignItems:"center", justifyContent:"center" }}>{I.credit}</div>
        </div>
      </div>
    </div>
    <BottomNav active="home" onNav={onNav}/>
  </>;
}

// ━━━ SEARCHING ━━━
function SearchingScreen({ onCancel, onFound }) {
  const t = useTheme();
  useEffect(() => { const tm = setTimeout(onFound, 3500); return () => clearTimeout(tm); }, [onFound]);
  return <>
    <div style={{ display:"flex", alignItems:"center", justifyContent:"flex-end", padding:"16px 20px 12px" }}>
      <button onClick={onCancel} style={{ background:"none", border:"none", cursor:"pointer", padding:4 }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={t.text} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div style={{ flex:1, display:"flex", flexDirection:"column", padding:"0 20px" }}>
      <div style={{ textAlign:"center", marginBottom:20 }}>
        <div style={{ color:t.accent, fontSize:26, fontWeight:700, letterSpacing:-0.5 }}>Confirmed!</div>
        <div style={{ color:t.text, fontSize:15, marginTop:8, fontWeight:500 }}>Collijnsplaat → Rotterdam</div>
        <div style={{ color:t.gray, fontSize:13, marginTop:4 }}>Today at 10:30</div>
      </div>
      <div style={{ flex:1, borderRadius:16, overflow:"hidden", marginBottom:20 }}><MapPlaceholder variant="searching"/></div>
      <div style={{ textAlign:"center", marginBottom:24 }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:t.card, borderRadius:30, padding:"12px 24px" }}>
          <div style={{ width:10, height:10, borderRadius:"50%", background:t.accent, animation:"rPulse 1.5s ease-in-out infinite" }}/>
          <span style={{ color:t.text, fontSize:15, fontWeight:500 }}>Searching for a driver…</span>
        </div>
      </div>
    </div>
    <div style={{ padding:"0 20px 36px", display:"flex", gap:12, flexShrink:0 }}>
      <Btn onClick={onCancel} style={{ flex:1 }}>Cancel</Btn><Btn style={{ flex:1 }}>Reschedule</Btn>
    </div>
    <style>{`@keyframes rPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}`}</style>
  </>;
}

// ━━━ DRIVER MATCHED (Rider view) ━━━
function DriverMatchedScreen({ onCancel, onHome }) {
  const t = useTheme(); const I = useIcons();
  return <>
    <div style={{ display:"flex", alignItems:"center", justifyContent:"flex-end", padding:"16px 20px 12px" }}>
      <button onClick={onHome} style={{ background:"none", border:"none", cursor:"pointer", padding:4 }}>{I.close}</button>
    </div>
    <div style={{ flex:1, overflow:"auto", padding:"0 20px" }}>
      <div style={{ background:t.card, borderRadius:18, padding:20, marginBottom:16, border:`1px solid ${t.border}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div style={{ display:"flex", gap:14, alignItems:"center" }}>
            <div style={{ width:52, height:52, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, border:`2px solid ${t.accent}` }}>👩</div>
            <div>
              <div style={{ color:t.text, fontSize:18, fontWeight:700 }}>Marieke de Vor</div>
              <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:3 }}>{[1,2,3,4].map(i=><span key={i}>{I.star}</span>)}<span style={{ color:t.gray, fontSize:13, marginLeft:4 }}>4.6</span></div>
              <div style={{ color:t.gray, fontSize:13, marginTop:2 }}>Zeeland</div>
            </div>
          </div>
          <div style={{ background:t.accentSoft, borderRadius:10, padding:"8px 14px" }}><div style={{ color:t.accent, fontSize:20, fontWeight:700 }}>€1.50</div></div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:18 }}>
          <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px" }}><div style={{ color:t.gray, fontSize:11, textTransform:"uppercase", letterSpacing:.5 }}>Departure</div><div style={{ color:t.text, fontSize:16, fontWeight:600, marginTop:3 }}>10:45</div></div>
          <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px" }}><div style={{ color:t.gray, fontSize:11, textTransform:"uppercase", letterSpacing:.5 }}>Seats</div><div style={{ color:t.text, fontSize:16, fontWeight:600, marginTop:3 }}>1 open</div></div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:14, padding:"10px 14px", background:t.accentFaint, borderRadius:10 }}>{I.credit}<span style={{ color:t.accent, fontSize:14, fontWeight:500 }}>You earn 5 credits for this ride</span></div>
      </div>
      <div style={{ background:t.card, borderRadius:14, padding:"16px 18px", marginBottom:16, display:"flex", alignItems:"center", gap:14, border:`1px solid ${t.border}` }}>
        {I.car}<div><div style={{ color:t.text, fontSize:15, fontWeight:600 }}>Tesla Model 3 · Blue</div><div style={{ color:t.gray, fontSize:13 }}>515-3B2</div></div>
      </div>
      <div style={{ borderRadius:16, overflow:"hidden", height:180, marginBottom:16 }}><MapPlaceholder variant="route"/></div>
    </div>
    <div style={{ padding:"12px 20px 36px", display:"flex", gap:12, flexShrink:0 }}>
      <Btn onClick={onCancel} style={{ flex:1 }}>Cancel</Btn><Btn green style={{ flex:1.5 }}>{I.phone} Call driver</Btn>
    </div>
  </>;
}

// ━━━ DRIVER STEP 1: SELECT DESTINATION ━━━
function DriverStep1({ onNext, onClose }) {
  const t = useTheme(); const I = useIcons();
  const [query, setQuery] = useState("");
  const [showSugs, setShowSugs] = useState(false);

  const filtered = query.length > 0
    ? LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const selectLoc = (loc) => {
    onNext({ x: loc.x, y: loc.y, name: loc.name });
  };

  const handleMapTap = (p) => {
    onNext(p);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
      <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
        <InteractiveMap pins={[]} userLoc={USER_LOC} onTap={handleMapTap} />

        {/* TOP OVERLAY */}
        <div style={{ position:"absolute", top:0, left:0, right:0, zIndex:10, padding:"14px 16px 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div style={{ color:t.text, fontSize:18, fontWeight:700 }}>Driving to?</div>
            <FloatingBtn onClick={onClose}>{I.close}</FloatingBtn>
          </div>
          <div style={{ position:"relative" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, background:t.card, borderRadius:14, padding:"14px 16px", boxShadow:`0 4px 24px ${t.shadow}`, border:`1px solid ${t.border}` }}>
              {I.search}
              <input value={query}
                onChange={e => { setQuery(e.target.value); setShowSugs(e.target.value.length > 0); }}
                onFocus={() => query.length > 0 && setShowSugs(true)}
                placeholder="Search destination…"
                style={{ background:"none", border:"none", outline:"none", color:t.text, fontSize:15, flex:1, fontFamily:"inherit" }}
              />
              {query && <button onClick={() => { setQuery(""); setShowSugs(false); }} style={{ background:"none", border:"none", cursor:"pointer", padding:2 }}>{I.clearX}</button>}
            </div>
            {showSugs && filtered.length > 0 && (
              <div style={{ position:"absolute", top:"100%", left:0, right:0, marginTop:6, background:t.card, borderRadius:14, overflow:"hidden", boxShadow:`0 8px 30px ${t.shadow}`, border:`1px solid ${t.border}`, maxHeight:240, overflowY:"auto", zIndex:20 }}>
                {filtered.map((loc, i) => (
                  <button key={i} onClick={() => selectLoc(loc)} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", width:"100%", background:"none", border:"none", cursor:"pointer", borderBottom: i < filtered.length - 1 ? `1px solid ${t.subtleLine}` : "none" }}>
                    {I.pin(t.blue)}
                    <div style={{ color:t.text, fontSize:15, fontWeight:500 }}>{loc.name}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ━━━ DRIVER STEP 2: SELECT START POINT ━━━
function DriverStep2({ destPin, onSubmit, onSchedule, onBack, onClose }) {
  const t = useTheme(); const I = useIcons();
  const [query, setQuery] = useState("");
  const [pin, setPin] = useState(null);
  const [showSugs, setShowSugs] = useState(false);

  const filtered = query.length > 0
    ? LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const selectLoc = (loc) => {
    setPin({ x: loc.x, y: loc.y, name: loc.name, color: t.accent });
    setQuery(loc.name);
    setShowSugs(false);
  };

  const handleMapTap = (p) => {
    setPin({ ...p, color: t.accent });
    setQuery(p.name || "Dropped pin");
    setShowSugs(false);
  };

  const mapPins = [{ x: destPin.x, y: destPin.y, name: destPin.name, color: t.blue }];
  if (pin) mapPins.push({ ...pin, color: t.accent });

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
      <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
        <InteractiveMap pins={mapPins} userLoc={USER_LOC} onTap={handleMapTap} />

        {/* TOP OVERLAY */}
        <div style={{ position:"absolute", top:0, left:0, right:0, zIndex:10, padding:"14px 16px 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, gap:12 }}>
            <FloatingBtn onClick={onBack}>{I.back}</FloatingBtn>
            <div style={{ color:t.text, fontSize:18, fontWeight:700, flex:1, textAlign:"center" }}>Starting from?</div>
            <FloatingBtn onClick={onClose}>{I.close}</FloatingBtn>
          </div>
          <div style={{ position:"relative" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, background:t.card, borderRadius:14, padding:"14px 16px", boxShadow:`0 4px 24px ${t.shadow}`, border:`1px solid ${t.border}` }}>
              {I.search}
              <input value={query}
                onChange={e => { setQuery(e.target.value); setShowSugs(e.target.value.length > 0); setPin(null); }}
                onFocus={() => query.length > 0 && setShowSugs(true)}
                placeholder="Search start location…"
                style={{ background:"none", border:"none", outline:"none", color:t.text, fontSize:15, flex:1, fontFamily:"inherit" }}
              />
              {query && <button onClick={() => { setQuery(""); setPin(null); setShowSugs(false); }} style={{ background:"none", border:"none", cursor:"pointer", padding:2 }}>{I.clearX}</button>}
            </div>
            {showSugs && filtered.length > 0 && (
              <div style={{ position:"absolute", top:"100%", left:0, right:0, marginTop:6, background:t.card, borderRadius:14, overflow:"hidden", boxShadow:`0 8px 30px ${t.shadow}`, border:`1px solid ${t.border}`, maxHeight:240, overflowY:"auto", zIndex:20 }}>
                {filtered.map((loc, i) => (
                  <button key={i} onClick={() => selectLoc(loc)} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", width:"100%", background:"none", border:"none", cursor:"pointer", borderBottom: i < filtered.length - 1 ? `1px solid ${t.subtleLine}` : "none" }}>
                    {I.pin(t.accent)}
                    <div style={{ color:t.text, fontSize:15, fontWeight:500 }}>{loc.name}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM ROUTE CARD */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, zIndex:10, padding:"0 16px 14px" }}>
          <div style={{ background:t.card, borderRadius:16, padding:"14px 18px", boxShadow:`0 -2px 20px ${t.shadow}`, border:`1px solid ${t.border}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background: pin ? t.accent : t.gray, transition:"background 0.2s" }}/>
                <div style={{ width:1.5, height:22, background:t.border }}/>
                <div style={{ width:10, height:10, borderRadius:2, background:t.blue }}/>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ color: pin ? t.text : t.gray, fontSize:14, fontWeight: pin ? 600 : 400, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {pin ? (pin.name || "Dropped pin") : "Tap map to set start"}
                </div>
                <div style={{ height:1, background:t.subtleLine, margin:"8px 0" }}/>
                <div style={{ color:t.text, fontSize:14, fontWeight:500, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", opacity:0.7 }}>
                  → {destPin.name || "Destination"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding:"12px 20px 36px", display:"flex", gap:12, flexShrink:0, background:t.bg }}>
        <Btn onClick={() => pin && onSchedule()} style={{ flex:1 }}>Schedule</Btn>
        <Btn onClick={() => pin && onSubmit()} green={!!pin} style={{ flex:1.5 }}>Submit route</Btn>
      </div>
    </div>
  );
}

function DriverMatchesScreen({ onSelect, onClose }) {
  const t = useTheme(); const I = useIcons();
  const ps = [{name:"Jack Urban",rating:4.6,eta:"8 min",distance:"3.2km overlap"},{name:"Emma Doe",rating:4.8,eta:"12 min",distance:"5.1km overlap"}];
  return <>
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 20px 12px", flexShrink:0 }}><div style={{width:32}}/><span style={{ color:t.text, fontSize:18, fontWeight:600 }}>Passenger matches</span><button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", padding:4 }}>{I.close}</button></div>
    <div style={{ flex:1, overflow:"auto", padding:"0 20px" }}>
      <div style={{ color:t.gray, fontSize:13, marginBottom:16 }}>{ps.length} passengers match your route</div>
      {ps.map((p,i)=><button key={i} onClick={()=>onSelect(p)} style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:18, padding:0, marginBottom:14, cursor:"pointer", width:"100%", textAlign:"left", overflow:"hidden" }}>
        <div style={{ height:120 }}><MapPlaceholder variant="overlap"/></div>
        <div style={{ padding:"14px 18px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:40, height:40, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>👤</div>
              <div><div style={{ color:t.text, fontSize:16, fontWeight:600 }}>{p.name}</div><div style={{ display:"flex", alignItems:"center", gap:4, marginTop:2 }}>{I.star}<span style={{ color:t.gray, fontSize:13 }}>{p.rating}</span></div></div>
            </div>
            <div style={{ textAlign:"right" }}><div style={{ color:t.text, fontSize:13, fontWeight:500 }}>ETA {p.eta}</div><div style={{ color:t.gray, fontSize:12 }}>{p.distance}</div></div>
          </div>
        </div>
      </button>)}
    </div>
  </>;
}

function DriverPassengerScreen({ passenger, onCancel, onStart, onHome }) {
  const t = useTheme(); const I = useIcons();
  return <>
    <div style={{ display:"flex", alignItems:"center", justifyContent:"flex-end", padding:"16px 20px 12px" }}><button onClick={onHome} style={{ background:"none", border:"none", cursor:"pointer", padding:4 }}>{I.close}</button></div>
    <div style={{ flex:1, overflow:"auto", padding:"0 20px" }}>
      <div style={{ background:t.card, borderRadius:18, padding:20, marginBottom:16, border:`1px solid ${t.border}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div style={{ display:"flex", gap:14, alignItems:"center" }}>
            <div style={{ width:52, height:52, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, border:`2px solid ${t.blue}` }}>👤</div>
            <div><div style={{ color:t.text, fontSize:18, fontWeight:700 }}>{passenger?.name||"Jack Urban"}</div><div style={{ display:"flex", alignItems:"center", gap:4, marginTop:3 }}>{[1,2,3,4].map(i=><span key={i}>{I.star}</span>)}<span style={{ color:t.gray, fontSize:13, marginLeft:4 }}>{passenger?.rating||4.6}</span></div><div style={{ color:t.gray, fontSize:13, marginTop:2 }}>Zeeland</div></div>
          </div>
          <div style={{ background:t.accentSoft, borderRadius:10, padding:"8px 14px" }}><div style={{ color:t.accent, fontSize:20, fontWeight:700 }}>€1.50</div></div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:18 }}>
          <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px" }}><div style={{ color:t.gray, fontSize:11, textTransform:"uppercase", letterSpacing:.5 }}>Departure</div><div style={{ color:t.text, fontSize:16, fontWeight:600, marginTop:3 }}>10:45</div></div>
          <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px" }}><div style={{ color:t.gray, fontSize:11, textTransform:"uppercase", letterSpacing:.5 }}>Credits</div><div style={{ color:t.accent, fontSize:16, fontWeight:600, marginTop:3 }}>+50</div></div>
        </div>
      </div>
      <div style={{ borderRadius:16, overflow:"hidden", height:180, marginBottom:16 }}><MapPlaceholder variant="route"/></div>
    </div>
    <div style={{ padding:"12px 20px 8px", display:"flex", gap:12, flexShrink:0 }}>
      <Btn onClick={onCancel} style={{ flex:1 }}>Cancel</Btn>
      <Btn green style={{ flex:1.5 }}>{I.phone} Call passenger</Btn>
    </div>
    <div style={{ padding:"8px 20px 36px", flexShrink:0 }}>
      <Btn onClick={onStart} green>
        <svg width="18" height="18" viewBox="0 0 24 24" fill={t.textInvert} stroke="none"><path d="M8 5v14l11-7z"/></svg>
        Start ride
      </Btn>
    </div>
  </>;
}

// ━━━ RIDE ACTIVE — Live map for driver ━━━
function RideActiveScreen({ passenger, onFinish }) {
  const t = useTheme(); const I = useIcons();
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => { const iv = setInterval(() => setElapsed(s => s + 1), 1000); return () => clearInterval(iv); }, []);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const timeStr = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

  // Animated car position along route
  const progress = Math.min((elapsed % 60) / 40, 1);
  const carX = 80 + progress * 240;
  const carY = 200 - progress * 120;

  return <>
    {/* FULL SCREEN MAP */}
    <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
      <div style={{ width:"100%", height:"100%", background:t.mapBg }}>
        <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          {[...Array(16)].map((_,i)=><line key={`h${i}`} x1="0" y1={i*20} x2="400" y2={i*20} stroke={t.mapGrid} strokeWidth="0.5"/>)}
          {[...Array(16)].map((_,i)=><line key={`v${i}`} x1={i*25} y1="0" x2={i*25} y2="300" stroke={t.mapGrid} strokeWidth="0.5"/>)}
          <path d="M0 150Q100 140 200 120T400 100" stroke={t.mapRoad} strokeWidth="3" fill="none"/>
          <path d="M50 0Q60 100 80 200T100 300" stroke={t.mapRoad} strokeWidth="2" fill="none"/>
          <path d="M200 0Q210 80 240 160T280 300" stroke={t.mapRoad} strokeWidth="2" fill="none"/>
          <path d="M0 220Q150 200 300 240T400 230" stroke={t.mapRoad} strokeWidth="2" fill="none"/>
          <path d="M0 240Q100 230 200 245Q300 260 400 240L400 300L0 300Z" fill={t.mapWater} opacity="0.35"/>

          {/* Route line */}
          <path d="M80 200 Q160 160 240 130 Q300 105 320 80" stroke={t.accent} strokeWidth="4" fill="none" opacity="0.3"/>
          {/* Completed portion */}
          <path d="M80 200 Q160 160 240 130 Q300 105 320 80" stroke={t.accent} strokeWidth="4" fill="none"
            strokeDasharray={`${progress * 340} 400`}/>

          {/* Start pin */}
          <circle cx="80" cy="200" r="6" fill={t.accent} opacity="0.4"/>
          <circle cx="80" cy="200" r="3" fill={t.accent}/>

          {/* End pin */}
          <circle cx="320" cy="80" r="6" fill={t.danger} opacity="0.4"/>
          <circle cx="320" cy="80" r="3" fill={t.danger}/>

          {/* Moving car indicator */}
          <circle cx={carX} cy={carY} r="16" fill={t.accent} opacity="0.15">
            <animate attributeName="r" values="14;20;14" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx={carX} cy={carY} r="10" fill={t.card} stroke={t.accent} strokeWidth="2.5"/>
          <text x={carX} y={carY + 4} textAnchor="middle" fontSize="10">🚗</text>
        </svg>
      </div>

      {/* TOP: ride status bar */}
      <div style={{ position:"absolute", top:0, left:0, right:0, zIndex:10, padding:"14px 16px 0" }}>
        <div style={{ background:t.card, borderRadius:16, padding:"14px 18px", boxShadow:`0 4px 24px ${t.shadow}`, border:`1px solid ${t.border}`, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:10, height:10, borderRadius:"50%", background:t.accent, animation:"rPulse 1.5s ease-in-out infinite" }}/>
            <div>
              <div style={{ color:t.accent, fontSize:14, fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 }}>Ride in progress</div>
              <div style={{ color:t.gray, fontSize:12, marginTop:2 }}>Collijnsplaat → Goes</div>
            </div>
          </div>
          <div style={{ background:t.card2, borderRadius:10, padding:"8px 14px" }}>
            <div style={{ color:t.text, fontSize:20, fontWeight:700, fontVariantNumeric:"tabular-nums" }}>{timeStr}</div>
          </div>
        </div>
      </div>

      {/* BOTTOM: passenger mini-card */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, zIndex:10, padding:"0 16px 14px" }}>
        <div style={{ background:t.card, borderRadius:16, padding:"14px 18px", boxShadow:`0 -2px 20px ${t.shadow}`, border:`1px solid ${t.border}`, display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:42, height:42, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, border:`2px solid ${t.blue}`, flexShrink:0 }}>👤</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ color:t.text, fontSize:15, fontWeight:600 }}>{passenger?.name || "Jack Urban"}</div>
            <div style={{ color:t.gray, fontSize:12, marginTop:2 }}>Passenger on board</div>
          </div>
          <button style={{ background:t.card2, border:"none", borderRadius:10, padding:"8px 12px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </button>
        </div>
      </div>
    </div>

    {/* FINISH BUTTON */}
    <div style={{ padding:"12px 20px 36px", flexShrink:0, background:t.bg }}>
      <Btn onClick={onFinish} green>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.textInvert} strokeWidth="2.5" strokeLinecap="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Finish ride
      </Btn>
    </div>
    <style>{`@keyframes rPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}`}</style>
  </>;
}

// ━━━ RIDE COMPLETE — Rating + Credits + Payment ━━━
function RideCompleteScreen({ passenger, onDone }) {
  const t = useTheme(); const I = useIcons();
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating > 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"0 30px", textAlign:"center" }}>
        {/* Success animation */}
        <div style={{
          width:90, height:90, borderRadius:"50%", background:t.accentSoft,
          display:"flex", alignItems:"center", justifyContent:"center", marginBottom:28,
          animation:"rScaleIn 0.5s ease-out",
        }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <div style={{ color:t.text, fontSize:24, fontWeight:700, letterSpacing:-0.5, marginBottom:8 }}>Ride complete!</div>
        <div style={{ color:t.gray, fontSize:15, marginBottom:32, lineHeight:1.5 }}>
          Thank you for driving. Your credits and payment have been processed.
        </div>

        {/* Summary cards */}
        <div style={{ display:"flex", gap:12, width:"100%", marginBottom:32 }}>
          <div style={{ flex:1, background:t.card, borderRadius:16, padding:"18px 14px", textAlign:"center", border:`1px solid ${t.border}` }}>
            <div style={{ color:t.accent, fontSize:28, fontWeight:700 }}>+50</div>
            <div style={{ color:t.gray, fontSize:12, marginTop:4, textTransform:"uppercase", letterSpacing:0.5 }}>Credits earned</div>
          </div>
          <div style={{ flex:1, background:t.card, borderRadius:16, padding:"18px 14px", textAlign:"center", border:`1px solid ${t.border}` }}>
            <div style={{ color:t.accent, fontSize:28, fontWeight:700 }}>€1.50</div>
            <div style={{ color:t.gray, fontSize:12, marginTop:4, textTransform:"uppercase", letterSpacing:0.5 }}>Earned</div>
          </div>
        </div>

        <div style={{ width:"100%", padding:"0 0 36px" }}>
          <Btn onClick={onDone} green>Back to home</Btn>
        </div>

        <style>{`@keyframes rScaleIn{from{opacity:0;transform:scale(0.5)}to{opacity:1;transform:scale(1)}}`}</style>
      </div>
    );
  }

  return <>
    <div style={{ flex:1, overflow:"auto" }}>
      <div style={{ padding:"50px 20px 24px", textAlign:"center" }}>
        {/* Celebration header */}
        <div style={{
          width:80, height:80, borderRadius:"50%", background:t.accentSoft, margin:"0 auto 20px",
          display:"flex", alignItems:"center", justifyContent:"center",
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2" strokeLinecap="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <div style={{ color:t.text, fontSize:24, fontWeight:700, letterSpacing:-0.5 }}>Ride finished!</div>
        <div style={{ color:t.gray, fontSize:14, marginTop:6 }}>Rate your experience</div>

        {/* Passenger card */}
        <div style={{ background:t.card, borderRadius:18, padding:20, marginTop:24, border:`1px solid ${t.border}`, textAlign:"left" }}>
          <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
            <div style={{ width:52, height:52, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, border:`2px solid ${t.blue}` }}>👤</div>
            <div>
              <div style={{ color:t.text, fontSize:17, fontWeight:700 }}>{passenger?.name || "Jack Urban"}</div>
              <div style={{ color:t.gray, fontSize:13, marginTop:2 }}>Passenger</div>
            </div>
          </div>

          {/* Trip summary */}
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 0", borderTop:`1px solid ${t.subtleLine}`, borderBottom:`1px solid ${t.subtleLine}` }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:t.accent }}/>
              <div style={{ width:1.5, height:18, background:t.border }}/>
              <div style={{ width:8, height:8, borderRadius:2, background:t.danger }}/>
            </div>
            <div>
              <div style={{ color:t.text, fontSize:14 }}>Collijnsplaat</div>
              <div style={{ color:t.gray, fontSize:12, margin:"4px 0" }}>25 min · 18.3 km</div>
              <div style={{ color:t.text, fontSize:14 }}>Goes, Zeeland</div>
            </div>
          </div>

          {/* Earnings */}
          <div style={{ display:"flex", gap:10, marginTop:14 }}>
            <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px", textAlign:"center" }}>
              <div style={{ color:t.accent, fontSize:20, fontWeight:700 }}>+50</div>
              <div style={{ color:t.gray, fontSize:11, marginTop:2, textTransform:"uppercase", letterSpacing:0.5 }}>Credits</div>
            </div>
            <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px", textAlign:"center" }}>
              <div style={{ color:t.accent, fontSize:20, fontWeight:700 }}>€1.50</div>
              <div style={{ color:t.gray, fontSize:11, marginTop:2, textTransform:"uppercase", letterSpacing:0.5 }}>Payment</div>
            </div>
            <div style={{ flex:1, background:t.card2, borderRadius:12, padding:"12px 14px", textAlign:"center" }}>
              <div style={{ color:t.text, fontSize:20, fontWeight:700 }}>18.3</div>
              <div style={{ color:t.gray, fontSize:11, marginTop:2, textTransform:"uppercase", letterSpacing:0.5 }}>km</div>
            </div>
          </div>
        </div>

        {/* Star Rating */}
        <div style={{ marginTop:28 }}>
          <div style={{ color:t.text, fontSize:16, fontWeight:600, marginBottom:14 }}>How was your ride?</div>
          <div style={{ display:"flex", justifyContent:"center", gap:8 }}>
            {[1,2,3,4,5].map(star => (
              <button key={star} onClick={() => setRating(star)}
                style={{ background:"none", border:"none", cursor:"pointer", padding:4, transition:"transform 0.15s", transform: rating >= star ? "scale(1.15)" : "scale(1)" }}>
                <svg width="36" height="36" viewBox="0 0 24 24"
                  fill={rating >= star ? t.accent : "none"}
                  stroke={rating >= star ? t.accent : t.gray}
                  strokeWidth="1.5">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </button>
            ))}
          </div>
          {rating > 0 && (
            <div style={{ color:t.gray, fontSize:13, marginTop:8, animation:"rSlide 0.2s ease-out" }}>
              {rating <= 2 ? "We're sorry to hear that" : rating <= 4 ? "Thanks for your feedback!" : "Wonderful, glad you enjoyed it!"}
            </div>
          )}
        </div>
      </div>
    </div>

    <div style={{ padding:"12px 20px 36px", flexShrink:0 }}>
      <Btn onClick={handleSubmit} green={rating > 0}>
        {rating > 0 ? "Submit & finish" : "Select a rating"}
      </Btn>
    </div>
    <style>{`@keyframes rSlide{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}`}</style>
  </>;
}

// ━━━ PROFILE (with theme picker) ━━━
function ProfileScreen({ onNav, currentTheme, onThemeChange }) {
  const t = useTheme(); const I = useIcons();
  const [showThemes, setShowThemes] = useState(false);
  const menu = [{label:"Personal details",sub:"Name, phone, email"},{label:"Car details",sub:"License, model, color"},{label:"Ride history",sub:"Past trips & earnings"},{label:"Preferences",sub:"Language, accessibility"},{label:"Help",sub:"FAQ & support"}];
  return <>
    <div style={{ flex:1, overflow:"auto" }}>
      <div style={{ padding:"60px 20px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:28 }}>
          <div style={{ width:64, height:64, borderRadius:"50%", background:t.card2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, border:`2.5px solid ${t.accent}` }}>👤</div>
          <div>
            <div style={{ color:t.text, fontSize:22, fontWeight:700 }}>Jack van Dijk</div>
            <div style={{ color:t.gray, fontSize:14 }}>Member since 2024</div>
            <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:4 }}>{I.star}<span style={{ color:t.text, fontSize:14, fontWeight:500 }}>4.8</span><span style={{ color:t.gray, fontSize:13 }}> · 23 rides</span></div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, marginBottom:24 }}>
          {[{l:"Rides",v:"23"},{l:"Credits",v:"142"},{l:"km",v:"380"}].map((s,i)=><div key={i} style={{ flex:1, background:t.card, borderRadius:14, padding:"16px 12px", textAlign:"center", border:`1px solid ${t.border}` }}><div style={{ color:t.text, fontSize:22, fontWeight:700 }}>{s.v}</div><div style={{ color:t.gray, fontSize:12, marginTop:2 }}>{s.l}</div></div>)}
        </div>
        {/* THEME PICKER */}
        <button onClick={()=>setShowThemes(!showThemes)} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%", padding:"16px 0", background:"none", border:"none", cursor:"pointer", borderBottom:`1px solid ${t.subtleBorder}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>{I.palette}<div style={{ textAlign:"left" }}><div style={{ color:t.text, fontSize:16, fontWeight:500 }}>Theme</div><div style={{ color:t.gray, fontSize:13, marginTop:2 }}>{THEMES[currentTheme].label}</div></div></div>
          <div style={{ transform:showThemes?"rotate(90deg)":"none", transition:"transform 0.2s" }}>{I.chevron}</div>
        </button>
        {showThemes && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, padding:"16px 0", animation:"rSlide 0.25s ease-out" }}>
            {Object.entries(THEMES).map(([key,th])=>(
              <button key={key} onClick={()=>onThemeChange(key)} style={{ background:th.card, border:currentTheme===key?`2px solid ${th.accent}`:`1.5px solid ${th.border}`, borderRadius:14, padding:"14px 16px", cursor:"pointer", display:"flex", flexDirection:"column", gap:10, position:"relative", transition:"border-color 0.2s, transform 0.15s", transform:currentTheme===key?"scale(1.02)":"scale(1)" }}>
                <div style={{ display:"flex", gap:6 }}>
                  <div style={{ width:20, height:20, borderRadius:"50%", background:th.bg, border:`1px solid ${th.border}` }}/><div style={{ width:20, height:20, borderRadius:"50%", background:th.accent }}/><div style={{ width:20, height:20, borderRadius:"50%", background:th.card2, border:`1px solid ${th.border}` }}/>
                </div>
                <div style={{ color:th.text, fontSize:14, fontWeight:600 }}>{th.label}</div>
                {currentTheme===key && <div style={{ position:"absolute", top:10, right:12 }}>{I.check(th.accent)}</div>}
              </button>
            ))}
          </div>
        )}
        {menu.map((item,i)=><button key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%", padding:"16px 0", background:"none", border:"none", cursor:"pointer", borderBottom:i<menu.length-1?`1px solid ${t.subtleBorder}`:"none" }}><div><div style={{ color:t.text, fontSize:16, fontWeight:500, textAlign:"left" }}>{item.label}</div><div style={{ color:t.gray, fontSize:13, textAlign:"left", marginTop:2 }}>{item.sub}</div></div>{I.chevron}</button>)}
      </div>
    </div>
    <BottomNav active="profile" onNav={onNav}/>
    <style>{`@keyframes rSlide{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}`}</style>
  </>;
}

// ━━━ WALLET ━━━
function WalletScreen({ onNav }) {
  const t = useTheme();
  const txs = [{label:"Ride to Goes",credits:-5,date:"Today"},{label:"Drove Emma to Middelburg",credits:+12,date:"Yesterday"},{label:"Rode with Jan",credits:-8,date:"Mar 28"},{label:"Drove Jack to Rotterdam",credits:+20,date:"Mar 25"},{label:"Credits purchased",credits:+50,date:"Mar 20"}];
  return <>
    <div style={{ flex:1, overflow:"auto" }}>
      <div style={{ padding:"60px 20px 24px" }}>
        <div style={{ color:t.text, fontSize:22, fontWeight:700, marginBottom:20, letterSpacing:-0.5 }}>Wallet</div>
        <div style={{ background:`linear-gradient(145deg,${t.gradientFrom} 0%,${t.card} 100%)`, borderRadius:20, padding:"24px 22px", marginBottom:14, border:`1px solid ${t.accentBorder}` }}>
          <div style={{ color:t.gray, fontSize:12, textTransform:"uppercase", letterSpacing:1, fontWeight:500 }}>Community Credits</div>
          <div style={{ color:t.text, fontSize:42, fontWeight:700, margin:"8px 0 4px", letterSpacing:-1 }}>142</div>
          <div style={{ color:t.accent, fontSize:14 }}>+32 this month</div>
        </div>
        <div style={{ background:t.card, borderRadius:16, padding:"18px 20px", marginBottom:24, border:`1px solid ${t.border}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div><div style={{ color:t.gray, fontSize:12, textTransform:"uppercase", letterSpacing:.5 }}>Balance</div><div style={{ color:t.text, fontSize:26, fontWeight:700, marginTop:4 }}>€14.50</div></div>
            <button style={{ background:t.accent, border:"none", borderRadius:10, padding:"10px 18px", color:t.textInvert, fontSize:14, fontWeight:600, cursor:"pointer" }}>Top up</button>
          </div>
        </div>
        <div style={{ color:t.text, fontSize:16, fontWeight:600, marginBottom:14 }}>Recent activity</div>
        {txs.map((tx,i)=><div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:i<txs.length-1?`1px solid ${t.subtleBorder}`:"none" }}><div><div style={{ color:t.text, fontSize:15 }}>{tx.label}</div><div style={{ color:t.gray, fontSize:12, marginTop:2 }}>{tx.date}</div></div><div style={{ color:tx.credits>0?t.accent:t.danger, fontSize:16, fontWeight:600 }}>{tx.credits>0?"+":""}{tx.credits}</div></div>)}
      </div>
    </div>
    <BottomNav active="wallet" onNav={onNav}/>
  </>;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN APP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function RitjeApp() {
  const [screen, setScreen] = useState("home");
  const [destPin, setDestPin] = useState(null);
  const [driverDestPin, setDriverDestPin] = useState(null);
  const [selPax, setSelPax] = useState(null);
  const [themeId, setThemeId] = useState("dark");

  const theme = THEMES[themeId];
  const goHome = () => setScreen("home");
  const nav = (id) => setScreen(id === "home" ? "home" : id);

  const renderScreen = () => {
    switch (screen) {
      case "home": return <HomeScreen onRide={()=>setScreen("riderStep1")} onDrive={()=>setScreen("driverStep1")} onNav={nav}/>;
      case "riderStep1": return <RiderStep1 onNext={(pin)=>{setDestPin(pin);setScreen("riderStep2")}} onClose={goHome}/>;
      case "riderStep2": return <RiderStep2 destPin={destPin} onBook={()=>setScreen("searching")} onSchedule={()=>setScreen("searching")} onBack={()=>setScreen("riderStep1")} onClose={goHome}/>;
      case "searching": return <SearchingScreen onCancel={goHome} onFound={()=>setScreen("driverMatched")}/>;
      case "driverMatched": return <DriverMatchedScreen onCancel={goHome} onHome={goHome}/>;
      case "driverStep1": return <DriverStep1 onNext={(pin)=>{setDriverDestPin(pin);setScreen("driverStep2")}} onClose={goHome}/>;
      case "driverStep2": return <DriverStep2 destPin={driverDestPin} onSubmit={()=>setScreen("driverMatches")} onSchedule={()=>setScreen("driverMatches")} onBack={()=>setScreen("driverStep1")} onClose={goHome}/>;
      case "driverMatches": return <DriverMatchesScreen onSelect={(p)=>{setSelPax(p);setScreen("driverPax")}} onClose={goHome}/>;
      case "driverPax": return <DriverPassengerScreen passenger={selPax} onCancel={goHome} onStart={()=>setScreen("rideActive")} onHome={goHome}/>;
      case "rideActive": return <RideActiveScreen passenger={selPax} onFinish={()=>setScreen("rideComplete")}/>;
      case "rideComplete": return <RideCompleteScreen passenger={selPax} onDone={goHome}/>;
      case "profile": return <ProfileScreen onNav={nav} currentTheme={themeId} onThemeChange={setThemeId}/>;
      case "wallet": return <WalletScreen onNav={nav}/>;
      default: return <HomeScreen onRide={()=>setScreen("riderStep1")} onDrive={()=>setScreen("driverStep1")} onNav={nav}/>;
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ width:"100%", minHeight:"100vh", background:theme.outerBg, display:"flex", alignItems:"center", justifyContent:"center", padding:"20px 0", transition:"background 0.4s ease" }}>
        <PhoneFrame>{renderScreen()}</PhoneFrame>
      </div>
    </ThemeContext.Provider>
  );
}
