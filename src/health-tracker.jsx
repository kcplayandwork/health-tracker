import { useState, useEffect, useRef } from "react";

// ── Google Font ───────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel  = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&display=swap";
document.head.appendChild(fontLink);

// ── Palette ───────────────────────────────────────────────
const C = {
  pink:   "#F4BFBF", peach:  "#FFD9C0", cream:  "#FAF0D7", blue:   "#8CC0DE",
  pinkD:  "#C88E8E", peachD: "#D4976A", blueD:  "#4A8AB5",
  green:  "#7BBF9C", greenL: "#EEF8F3",
  orange: "#E8855A", orangeL:"#FEF3EE",
  bg:     "#FFFBF5", text:   "#4A3F3A", muted:  "#B5A8A4",
};
const FONT = "'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif";

// ── SVG Icons ─────────────────────────────────────────────
const Icon = {
  Sunrise: ({ size=28, color=C.peachD }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 20 Q16 9 24 20" stroke={color} strokeWidth="1.8" fill={`${color}22`}/>
      <line x1="16" y1="6" x2="16" y2="9" stroke={color} strokeWidth="1.8"/>
      <line x1="7" y1="10" x2="9.5" y2="12" stroke={color} strokeWidth="1.8"/>
      <line x1="25" y1="10" x2="22.5" y2="12" stroke={color} strokeWidth="1.8"/>
      <line x1="5" y1="20" x2="27" y2="20" stroke={color} strokeWidth="1.8"/>
      <line x1="3" y1="24" x2="29" y2="24" stroke={color} strokeWidth="1.6" strokeDasharray="2 2"/>
    </svg>
  ),
  Onigiri: ({ size=28, color=C.pinkD }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 6 Q8 10 8 20 Q8 25 16 26 Q24 25 24 20 Q24 10 16 6Z" stroke={color} strokeWidth="1.8" fill={`${color}18`}/>
      <path d="M11 22 Q16 24 21 22" stroke={color} strokeWidth="1.8" fill={`${color}55`}/>
      <circle cx="16" cy="15" r="2.5" stroke={color} strokeWidth="1.6" fill={`${color}33`}/>
    </svg>
  ),
  Moon: ({ size=28, color=C.blueD }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 7 Q12 9 12 16 Q12 23 20 25 Q11 27 7 19 Q4 11 12 7 Q16 5 20 7Z" stroke={color} strokeWidth="1.8" fill={`${color}22`}/>
      <circle cx="24" cy="9" r="1.2" fill={color}/>
      <circle cx="27" cy="14" r="0.9" fill={color}/>
      <circle cx="22" cy="16" r="0.7" fill={color}/>
    </svg>
  ),
  Scale: ({ size=28, color=C.blueD }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="10" width="24" height="16" rx="3" stroke={color} strokeWidth="1.8" fill={`${color}15`}/>
      <path d="M10 10 Q16 4 22 10" stroke={color} strokeWidth="1.8" fill="none"/>
      <line x1="16" y1="10" x2="16" y2="13" stroke={color} strokeWidth="1.5"/>
      <circle cx="16" cy="19" r="4" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="16" y1="19" x2="18.5" y2="16.5" stroke={color} strokeWidth="1.5"/>
    </svg>
  ),
  Notebook: ({ size=28, color=C.peachD }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="4" width="18" height="24" rx="2" stroke={color} strokeWidth="1.8" fill={`${color}18`}/>
      <line x1="11" y1="4" x2="11" y2="28" stroke={color} strokeWidth="1.5"/>
      <line x1="14" y1="10" x2="22" y2="10" stroke={color} strokeWidth="1.4"/>
      <line x1="14" y1="14" x2="22" y2="14" stroke={color} strokeWidth="1.4"/>
      <line x1="14" y1="18" x2="19" y2="18" stroke={color} strokeWidth="1.4"/>
      <circle cx="9" cy="10" r="1" fill={color}/>
      <circle cx="9" cy="14" r="1" fill={color}/>
      <circle cx="9" cy="18" r="1" fill={color}/>
    </svg>
  ),
  Stethoscope: ({ size=26, color=C.green }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 6 Q8 10 8 14 Q8 20 14 22 Q20 24 22 20 Q24 16 20 14" stroke={color} strokeWidth="1.8" fill="none"/>
      <circle cx="22" cy="22" r="4" stroke={color} strokeWidth="1.8" fill={`${color}22`}/>
      <line x1="10" y1="6" x2="14" y2="6" stroke={color} strokeWidth="1.8"/>
      <circle cx="10" cy="6" r="1.5" fill={color}/>
      <circle cx="14" cy="6" r="1.5" fill={color}/>
    </svg>
  ),
  Fire: ({ size=22, color=C.orange }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4 Q18 9 22 10 Q20 6 22 4 Q26 10 26 16 Q26 23 16 28 Q6 23 6 16 Q6 10 12 6 Q10 12 14 14 Q12 9 16 4Z"
        stroke={color} strokeWidth="1.6" fill={`${color}25`}/>
      <path d="M16 18 Q18 15 17 12 Q20 15 19 20 Q18 24 16 24 Q12 23 13 19 Q14 16 16 18Z"
        stroke={color} strokeWidth="1.2" fill={`${color}45`}/>
    </svg>
  ),
  Settings: ({ size=28, color=C.muted }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="16" r="4" stroke={color} strokeWidth="1.8"/>
      <path d="M16 4 L16 8 M16 24 L16 28 M4 16 L8 16 M24 16 L28 16 M7 7 L10 10 M22 22 L25 25 M25 7 L22 10 M10 22 L7 25"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Flower: ({ size=36 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="20" r="4" fill={C.peach} stroke={C.peachD} strokeWidth="1.2"/>
      {[0,60,120,180,240,300].map((deg,i) => {
        const r=Math.PI*deg/180, x=20+Math.cos(r)*9, y=20+Math.sin(r)*9;
        return <ellipse key={i} cx={x} cy={y} rx="4.5" ry="3"
          transform={`rotate(${deg} ${x} ${y})`}
          fill={i%2===0?C.pink:C.cream} stroke={C.pinkD} strokeWidth="1"/>;
      })}
    </svg>
  ),
};

// ── Helpers ───────────────────────────────────────────────
const toDateStr   = (d=new Date()) => d.toISOString().split("T")[0];
const toTimeStr   = (d=new Date()) => d.toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"});
const toDateLabel = (s) => { const[,m,d]=s.split("-"); return `${+m}/${+d}`; };
const toFriendly  = (s) => {
  const[y,m,d]=s.split("-"), days=["日","一","二","三","四","五","六"];
  return `${y}年 ${+m}月${+d}日（週${days[new Date(s).getDay()]}）`;
};
const load = (key,fb) => {
  try{ const r=localStorage.getItem(key); return r?JSON.parse(r):fb; }catch{ return fb; }
};

const MEAL_TYPES    = ["早餐","午餐","晚餐"];
const MEAL_ICON_CMP = { 早餐:Icon.Sunrise, 午餐:Icon.Onigiri, 晚餐:Icon.Moon };
const MEAL_COLOR    = {
  早餐:{ accent:C.peachD, light:"#FFF8F0" },
  午餐:{ accent:C.pinkD,  light:"#FDE8E8" },
  晚餐:{ accent:C.blueD,  light:"#EBF4FA" },
};

// ── Step 1: Claude translates Chinese food names → English ─
async function translateFoodsToEnglish(foodNames) {
  const prompt = `將以下台灣/中文食物名稱翻譯成最適合查詢 USDA 美國農業部食品資料庫的英文關鍵字。
規則：
- 優先使用通用食材英文（例如「雞胸肉」→「chicken breast」）
- 台灣特色料理找最接近的英文（例如「滷肉飯」→「braised pork rice」）
- 飲料、甜點也要翻（例如「珍珠奶茶」→「bubble milk tea」）
- 只回傳 JSON，不要加任何說明或 markdown

食物清單（JSON 陣列）：${JSON.stringify(foodNames)}

回傳格式：{"translations": {"食物中文名": "english keyword", ...}}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 600,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  const raw  = data.content?.map(b=>b.text||"").join("").trim()
    .replace(/^```json\s*/,"").replace(/```$/,"").trim();
  const parsed = JSON.parse(raw);
  return parsed.translations || {};
}

// ── Step 2: Search USDA with English name ────────────────
async function searchUSDA(englishName, apiKey) {
  const key = apiKey || "DEMO_KEY";
  const url  = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${key}&query=${encodeURIComponent(englishName)}&dataType=Foundation,SR%20Legacy,Survey%20(FNDDS)&pageSize=3`;
  const res  = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const food = data.foods?.[0];
  if (!food) return null;
  const energy = food.foodNutrients?.find(n =>
    n.nutrientName?.toLowerCase().includes("energy") && n.unitName === "KCAL"
  );
  if (!energy?.value) return null;
  return { usdaName: food.description, kcalPer100g: energy.value, fdcId: food.fdcId };
}

// ── Step 3: Claude estimates with USDA data + AI fallback ─
async function estimateCalories(allMeals, usdaKey) {
  const allFoodNames = MEAL_TYPES.flatMap(m => (allMeals[m]||[]).map(x=>x.name));
  if (allFoodNames.length === 0) return null;

  // Step 1: translate all food names to English in one Claude call
  const translations = await translateFoodsToEnglish(allFoodNames);

  // Step 2: query USDA for each food using translated English name
  const usdaResults = {};
  await Promise.allSettled(
    allFoodNames.map(async (zhName) => {
      const enName = translations[zhName];
      if (!enName) return;
      try {
        const r = await searchUSDA(enName, usdaKey);
        if (r) usdaResults[zhName] = { ...r, enName };
      } catch(e) { /* silently skip */ }
    })
  );

  // Step 3: build context for Claude final estimation
  const usdaContext = Object.entries(usdaResults)
    .map(([zh, r]) => `「${zh}」（英文：${r.enName} → USDA：${r.usdaName}）每 100g = ${r.kcalPer100g} kcal`)
    .join("\n") || "（查無 USDA 資料）";

  const lines = MEAL_TYPES
    .map(m => `${m}：${(allMeals[m]||[]).map(x=>x.name).join("、") || "（無）"}`)
    .join("\n");

  const hasUsda = Object.keys(usdaResults).length > 0;
  const prompt = `你是一位台灣的營養師。以下是某人今天的飲食紀錄，請估算每一道食物的熱量（kcal）及三餐小計和全日總計。

${hasUsda
  ? "以下食物已從 USDA FoodData Central 取得每 100g 的真實熱量數據，請以台灣常見份量換算實際攝取熱量，並在 note 欄說明換算假設（例如：一碗飯約 200g）。查無 USDA 資料的食物請用台灣常見份量直接估算。"
  : "查無 USDA 資料，請以台灣常見份量全部估算。"}

USDA 資料：
${usdaContext}

今日飲食：
${lines}

請用繁體中文，以 JSON 格式回覆：
{
  "meals": {
    "早餐": [ { "name": "食物中文名", "kcal": 數字, "note": "換算說明", "source": "USDA換算" 或 "AI估算" }, ... ],
    "午餐": [ ... ],
    "晚餐": [ ... ]
  },
  "subtotals": { "早餐": 數字, "午餐": 數字, "晚餐": 數字 },
  "total": 數字,
  "comment": "一句整體評語（50字內）"
}
只回傳 JSON，不要加說明文字或 markdown。`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1200,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  const raw  = data.content?.map(b=>b.text||"").join("").trim()
    .replace(/^```json\s*/,"").replace(/```$/,"").trim();
  const result = JSON.parse(raw);
  result._usdaCount   = Object.keys(usdaResults).length;
  result._totalCount  = allFoodNames.length;
  result._translations = translations;
  return result;
}

// ── Weight Chart ──────────────────────────────────────────
function WeightChart({ data }) {
  const W=340,H=180,PX=36,PYT=22,PYB=30;
  if(data.length<2) return null;
  const vals=data.map(d=>d.weight), minV=Math.min(...vals), maxV=Math.max(...vals), range=maxV-minV||1;
  const cx=(i)=>PX+(i/(data.length-1))*(W-PX*2);
  const cy=(w)=>PYT+((maxV-w)/range)*(H-PYT-PYB);
  const pts=data.map((d,i)=>`${cx(i)},${cy(d.weight)}`).join(" ");
  const area=`${cx(0)},${H-PYB} ${pts} ${cx(data.length-1)},${H-PYB}`;
  return(
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{overflow:"visible",display:"block"}}>
      <defs>
        <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.blue} stopOpacity="0.38"/>
          <stop offset="100%" stopColor={C.blue} stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      {[minV,(minV+maxV)/2,maxV].map((v,i)=>(
        <g key={i}>
          <line x1={PX} y1={cy(v)} x2={W-PX} y2={cy(v)} stroke={C.muted} strokeWidth="0.7" strokeDasharray="4 3" strokeOpacity="0.5"/>
          <text x={PX-6} y={cy(v)+4} textAnchor="end" fontSize="10" fill={C.muted} fontFamily={FONT}>{v.toFixed(1)}</text>
        </g>
      ))}
      <polygon points={area} fill="url(#wg)"/>
      <polyline points={pts} fill="none" stroke={`${C.blue}55`} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
      <polyline points={pts} fill="none" stroke={C.blue} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/>
      {data.map((d,i)=>{
        const x=cx(i),y=cy(d.weight);
        const show=data.length<=10||i===0||i===data.length-1||i%Math.ceil(data.length/7)===0;
        return(
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill="#fff" stroke={C.blue} strokeWidth="2.2"/>
            <circle cx={x} cy={y} r="2.5" fill={C.blue}/>
            {show&&<text x={x} y={y-11} textAnchor="middle" fontSize="10" fill={C.blueD} fontWeight="700" fontFamily={FONT}>{d.weight}</text>}
            <text x={x} y={H-6} textAnchor="middle" fontSize="10" fill={C.muted} fontFamily={FONT}>{toDateLabel(d.date)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── API: 拍照辨識熱量 ────────────────────────────────────
async function estimateCaloriesFromPhoto(base64, mealType) {
  const prompt = `你是一位台灣的營養師。請仔細看這張食物照片，辨識出所有可見的食物，並以台灣常見份量估算每樣食物的熱量。
這是「${mealType}」的照片。
請用繁體中文，以 JSON 格式回覆，結構如下：
{
  "foods": [ { "name": "食物名稱", "kcal": 數字, "note": "份量假設說明" }, ... ],
  "total": 數字,
  "comment": "一句整體評語（50字內）"
}
只回傳 JSON，不要加任何說明文字或 markdown。`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: base64 } },
          { type: "text",  text: prompt },
        ],
      }],
    }),
  });
  const data = await res.json();
  const raw  = data.content?.map(b=>b.text||"").join("").trim()
    .replace(/^```json\s*/,"").replace(/```$/,"").trim();
  return JSON.parse(raw);
}

// ── 拍照估算 Modal ────────────────────────────────────────
function PhotoCalorieModal({ meal, onClose, onAdd }) {
  const [phase,    setPhase]    = useState("pick");   // pick | preview | loading | done | error
  const [imgSrc,   setImgSrc]   = useState(null);
  const [b64,      setB64]      = useState(null);
  const [result,   setResult]   = useState(null);
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setImgSrc(dataUrl);
      setB64(dataUrl.split(",")[1]);
      setPhase("preview");
    };
    reader.readAsDataURL(file);
  };

  const analyse = async () => {
    setPhase("loading");
    try {
      const res = await estimateCaloriesFromPhoto(b64, meal);
      setResult(res);
      setPhase("done");
    } catch(e) {
      console.error(e);
      setPhase("error");
    }
  };

  const confirm = () => {
    if (result?.foods) onAdd(result.foods.map(f=>f.name), result);
    onClose();
  };

  return (
    <div style={ms.overlay} onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={ms.modal}>
        {/* title bar */}
        <div style={ms.titleBar}>
          <div style={{ fontWeight:700, fontSize:16, color:C.text }}>📷 拍照估算熱量</div>
          <button onClick={onClose} style={ms.closeBtn}>✕</button>
        </div>

        {phase==="pick" && (
          <div style={ms.body}>
            <div style={ms.uploadArea} onClick={()=>fileRef.current.click()}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect x="4" y="12" width="40" height="28" rx="4" stroke={C.blue} strokeWidth="2" fill={`${C.blue}15`}/>
                <circle cx="34" cy="22" r="4" stroke={C.blue} strokeWidth="2" fill={`${C.blue}30`}/>
                <path d="M4 32 L14 22 L22 30 L30 24 L44 36" stroke={C.blue} strokeWidth="2" strokeLinejoin="round" fill="none"/>
                <circle cx="16" cy="8" r="3" stroke={C.peachD} strokeWidth="2" fill={`${C.peachD}30`}/>
                <line x1="16" y1="2" x2="16" y2="5" stroke={C.peachD} strokeWidth="2" strokeLinecap="round"/>
                <line x1="10" y1="4" x2="12" y2="6" stroke={C.peachD} strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="22" y1="4" x2="20" y2="6" stroke={C.peachD} strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <div style={{ fontSize:15, color:C.text, fontWeight:600, marginTop:12 }}>點擊選擇食物照片</div>
              <div style={{ fontSize:13, color:C.muted, marginTop:4 }}>支援相機拍照或相簿選取</div>
            </div>
            <input ref={fileRef} type="file" accept="image/*" capture="environment"
              onChange={handleFile} style={{ display:"none" }}/>
          </div>
        )}

        {phase==="preview" && (
          <div style={ms.body}>
            <img src={imgSrc} alt="food" style={ms.preview}/>
            <div style={{ fontSize:13, color:C.muted, textAlign:"center", marginBottom:14 }}>
              這是「{meal}」的照片，確認後 AI 將辨識食物並估算熱量
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>{ setPhase("pick"); setImgSrc(null); }}
                style={{ ...ms.btn, background:"#fff", color:C.muted, border:`1.5px solid ${C.cream}`, flex:1 }}>
                重新選擇
              </button>
              <button onClick={analyse} style={{ ...ms.btn, background:C.orange, flex:2 }}>
                <Icon.Fire size={18} color="#fff"/> 開始分析
              </button>
            </div>
          </div>
        )}

        {phase==="loading" && (
          <div style={{ ...ms.body, textAlign:"center", padding:"40px 20px" }}>
            <div style={s.spinner}/>
            <div style={{ marginTop:14, fontSize:15, color:C.orange, fontWeight:600 }}>AI 正在辨識食物中…</div>
            <div style={{ fontSize:13, color:C.muted, marginTop:4 }}>通常需要 5–10 秒</div>
          </div>
        )}

        {phase==="error" && (
          <div style={{ ...ms.body, textAlign:"center" }}>
            <div style={{ fontSize:15, color:C.pinkD, marginBottom:14 }}>辨識失敗，請再試一次</div>
            <button onClick={()=>setPhase("preview")} style={{ ...ms.btn, background:C.pinkD }}>重試</button>
          </div>
        )}

        {phase==="done" && result && (
          <div style={ms.body}>
            <img src={imgSrc} alt="food" style={{ ...ms.preview, marginBottom:14 }}/>
            {/* Result */}
            <div style={ms.resultBox}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <div style={{ fontSize:13, color:C.muted }}>辨識結果・{meal}</div>
                <div style={{ fontSize:20, fontWeight:900, color:C.orange }}>{result.total} <span style={{ fontSize:12, fontWeight:400 }}>kcal</span></div>
              </div>
              {result.foods.map((f,i)=>(
                <div key={i} style={ms.foodRow}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, color:C.text, fontWeight:600 }}>{f.name}</div>
                    {f.note && <div style={{ fontSize:11, color:C.muted }}>{f.note}</div>}
                  </div>
                  <div style={{ fontSize:14, fontWeight:700, color:C.orange, flexShrink:0 }}>{f.kcal} kcal</div>
                </div>
              ))}
              {result.comment && (
                <div style={{ fontSize:12, color:C.text, marginTop:10, padding:"8px 10px",
                  background:"#fff", borderRadius:8, lineHeight:1.6, border:`1px solid ${C.orange}33` }}>
                  💬 {result.comment}
                </div>
              )}
            </div>
            <div style={{ fontSize:12, color:C.muted, textAlign:"center", margin:"10px 0" }}>
              確認後食物將自動加入今日{meal}紀錄
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={onClose}
                style={{ ...ms.btn, background:"#fff", color:C.muted, border:`1.5px solid ${C.cream}`, flex:1 }}>
                取消
              </button>
              <button onClick={confirm} style={{ ...ms.btn, background:C.green, flex:2 }}>
                ✓ 加入紀錄
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Modal styles
const ms = {
  overlay:{ position:"fixed", inset:0, background:"rgba(74,63,58,0.45)", zIndex:100,
    display:"flex", alignItems:"flex-end", justifyContent:"center" },
  modal:{ background:"#fff", borderRadius:"20px 20px 0 0", width:"100%", maxWidth:480,
    maxHeight:"92vh", overflowY:"auto", fontFamily:FONT },
  titleBar:{ display:"flex", justifyContent:"space-between", alignItems:"center",
    padding:"18px 20px 12px", borderBottom:`1.5px solid ${C.cream}` },
  closeBtn:{ background:"none", border:"none", fontSize:18, cursor:"pointer", color:C.muted,
    fontFamily:FONT, padding:"2px 6px" },
  body:{ padding:"20px" },
  uploadArea:{ border:`2px dashed ${C.blue}`, borderRadius:16, padding:"32px 20px",
    textAlign:"center", cursor:"pointer", background:`${C.blue}08`, marginBottom:16,
    display:"flex", flexDirection:"column", alignItems:"center" },
  preview:{ width:"100%", borderRadius:12, objectFit:"cover", maxHeight:220, marginBottom:12 },
  btn:{ padding:"12px 0", borderRadius:12, border:"none", fontFamily:FONT, fontSize:15,
    fontWeight:700, cursor:"pointer", color:"#fff", display:"flex", alignItems:"center",
    justifyContent:"center", gap:8 },
  resultBox:{ background:C.orangeL, borderRadius:12, padding:"14px", marginBottom:4,
    border:`1px solid ${C.orange}33` },
  foodRow:{ display:"flex", alignItems:"flex-start", gap:10, padding:"7px 0",
    borderBottom:`1px solid ${C.orange}22` },
};

// ── Calorie Panel ─────────────────────────────────────────
function CaloriePanel({ date, meal, mealLogs, calorieLogs, setCalorieLogs, onPhotoAdd, usdaKey }) {
  const [status,     setStatus]     = useState("idle");
  const [showPhoto,  setShowPhoto]  = useState(false);
  const cached = calorieLogs[date];

  useEffect(() => {
    if (cached) setStatus("done");
    else setStatus("idle");
  }, [date, cached]);

  const allMeals = {};
  MEAL_TYPES.forEach(m => { allMeals[m] = mealLogs?.[date]?.[m] || []; });
  const totalFoods = MEAL_TYPES.reduce((a,m)=>a+(allMeals[m].length),0);

  const run = async () => {
    if (totalFoods === 0) return;
    setStatus("loading");
    try {
      const result = await estimateCalories(allMeals, usdaKey);
      setCalorieLogs(prev => ({ ...prev, [date]: result }));
      setStatus("done");
    } catch(e) {
      console.error(e);
      setStatus("error");
    }
  };

  const clear = () => {
    setCalorieLogs(prev => { const n={...prev}; delete n[date]; return n; });
    setStatus("idle");
  };

  const total     = cached?.total || 0;
  const kcalColor = total < 1200 ? C.blueD : total < 1800 ? C.green : total < 2200 ? C.peachD : C.orange;

  return (
    <>
    {showPhoto && (
      <PhotoCalorieModal
        meal={meal}
        onClose={()=>setShowPhoto(false)}
        onAdd={onPhotoAdd}
      />
    )}
    <div style={{ ...s.card, background:C.orangeL, border:`1.5px solid ${C.orange}44` }}>
      {/* Header row */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
        <div style={{ ...s.cardLabel, color:C.orange, marginBottom:0, display:"flex", alignItems:"center", gap:6 }}>
          <Icon.Fire size={18} color={C.orange}/> AI 熱量估算
        </div>
        {status==="done" && (
          <button onClick={clear} style={{ background:"none", border:"none", cursor:"pointer",
            color:C.muted, fontSize:12, fontFamily:FONT, padding:"2px 6px" }}>重新估算</button>
        )}
      </div>

      {status==="idle" && (
        <div>
          {/* 拍照按鈕永遠顯示 */}
          <button onClick={()=>setShowPhoto(true)}
            style={{ ...s.estimateBtn, background:C.blueD, marginBottom:totalFoods>0?10:0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            拍照辨識食物熱量
          </button>
          {totalFoods===0
            ? <div style={{ color:C.muted, fontSize:13, textAlign:"center", padding:"6px 0 2px" }}>
                或先輸入食物後點下方文字估算
              </div>
            : <>
                <div style={{ color:C.text, fontSize:14, marginBottom:10, lineHeight:1.7 }}>
                  已記錄 <b>{totalFoods}</b> 項食物，也可直接用文字估算：<br/>
                  <span style={{ color:C.muted, fontSize:12 }}>⚠️ 僅供參考，數值以台灣常見份量推算</span>
                </div>
                <button onClick={run} style={{ ...s.estimateBtn, background:C.orange }}>
                  <Icon.Fire size={18} color="#fff"/> 用文字記錄估算熱量
                </button>
              </>
          }
        </div>
      )}

      {status==="loading" && (
        <div style={{ textAlign:"center", padding:"20px 0", color:C.orange }}>
          <div style={s.spinner}/>
          <div style={{ marginTop:10, fontSize:14, fontWeight:700 }}>分析中，請稍候…</div>
          <div style={{ marginTop:6, fontSize:12, color:C.muted, lineHeight:1.8 }}>
            <div>① Claude 將食物名稱翻譯成英文</div>
            <div>② 查詢 USDA 真實資料庫</div>
            <div>③ AI 換算台灣份量 + 填補缺漏</div>
          </div>
        </div>
      )}

      {status==="error" && (
        <div style={{ textAlign:"center", padding:"12px 0" }}>
          <div style={{ color:C.pinkD, fontSize:14, marginBottom:10 }}>估算失敗，請稍後再試</div>
          <button onClick={run} style={{ ...s.estimateBtn, background:C.pinkD }}>重試</button>
        </div>
      )}

      {status==="done" && cached && (
        <div>
          <div style={s.kcalTotal}>
            <div style={{ fontSize:13, color:C.muted, marginBottom:2 }}>今日總熱量</div>
            <div style={{ fontSize:36, fontWeight:900, color:kcalColor, lineHeight:1 }}>
              {cached.total.toLocaleString()}
            </div>
            <div style={{ fontSize:14, color:C.muted, marginTop:2 }}>kcal</div>
            {cached.comment && (
              <div style={{ fontSize:13, color:C.text, marginTop:8, padding:"8px 12px",
                background:"#fff", borderRadius:10, lineHeight:1.6, border:`1px solid ${C.orange}33` }}>
                💬 {cached.comment}
              </div>
            )}
            {cached._totalCount > 0 && (
              <div style={{ fontSize:11, color:C.muted, marginTop:8, display:"flex", alignItems:"center", gap:4, justifyContent:"center" }}>
                {cached._usdaCount > 0
                  ? <><span style={{ color:C.blueD, fontWeight:700 }}>USDA</span> 資料庫驗證 {cached._usdaCount}/{cached._totalCount} 項・其餘 AI 估算</>
                  : <>⚠️ 全部為 AI 估算・建議輸入 USDA API Key 提升準確度</>
                }
              </div>
            )}
          </div>
          {MEAL_TYPES.map(m => {
            const items = cached.meals?.[m] || [];
            const sub   = cached.subtotals?.[m] || 0;
            const ac    = MEAL_COLOR[m].accent;
            const MIcon = MEAL_ICON_CMP[m];
            if (items.length === 0) return null;
            return (
              <div key={m} style={s.kcalMealBlock}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:5, color:ac, fontSize:14, fontWeight:700 }}>
                    <MIcon size={18} color={ac}/>{m}
                  </div>
                  <div style={{ fontSize:14, fontWeight:700, color:ac }}>{sub} kcal</div>
                </div>
                {items.map((item,i) => (
                  <div key={i} style={s.kcalItem}>
                    <div style={{ flex:1 }}>
                      <span style={{ fontSize:14, color:C.text }}>{item.name}</span>
                      {(item.source==="USDA" || item.source==="USDA換算") && (
                        <span style={{ fontSize:10, color:C.blueD, background:`${C.blue}22`,
                          borderRadius:4, padding:"1px 5px", marginLeft:5, fontWeight:700 }}>USDA</span>
                      )}
                      {item.note && <div style={{ fontSize:11, color:C.muted, marginTop:1 }}>（{item.note}）</div>}
                    </div>
                    <div style={{ fontSize:14, fontWeight:600, color:C.text, flexShrink:0 }}>
                      {item.kcal} <span style={{ fontSize:11, color:C.muted }}>kcal</span>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
          <div style={s.kcalBar}>
            {MEAL_TYPES.filter(m=>(cached.subtotals?.[m]||0)>0).map(m => (
              <div key={m} title={m}
                style={{ flex:cached.subtotals[m], background:MEAL_COLOR[m].accent, height:"100%", borderRadius:4 }}/>
            ))}
          </div>
          <div style={{ display:"flex", gap:12, marginTop:6, justifyContent:"center", flexWrap:"wrap" }}>
            {MEAL_TYPES.filter(m=>(cached.subtotals?.[m]||0)>0).map(m=>(
              <div key={m} style={{ fontSize:12, color:MEAL_COLOR[m].accent, display:"flex", alignItems:"center", gap:4 }}>
                <div style={{ width:8, height:8, borderRadius:2, background:MEAL_COLOR[m].accent }}/>
                {m} {cached.subtotals[m]} kcal
              </div>
            ))}
          </div>
          {/* 拍照按鈕也在 done 狀態顯示 */}
          <button onClick={()=>setShowPhoto(true)}
            style={{ ...s.estimateBtn, background:C.blueD, marginTop:14 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            再拍一張追加估算
          </button>
        </div>
      )}
    </div>
    </>
  );
}

// ── Nutritionist Note ─────────────────────────────────────
function NutritionistNote({ date, notes, setNotes }) {
  const val=notes[date]||"", edited=useRef(false);
  const [local,setLocal]=useState(val);
  useEffect(()=>{ setLocal(notes[date]||""); edited.current=false; },[date,notes]);
  const save=()=>{ if(!edited.current)return; setNotes(p=>({...p,[date]:local})); edited.current=false; };
  return(
    <div style={{ ...s.card, background:C.greenL, border:`1.5px solid ${C.green}55` }}>
      <div style={{ ...s.cardLabel, color:C.green, display:"flex", alignItems:"center", gap:6 }}>
        <Icon.Stethoscope size={18} color={C.green}/> 營養師評論
      </div>
      <textarea rows={3} placeholder="營養師可在此留下今日飲食的建議、觀察或評語…"
        value={local} onChange={e=>{setLocal(e.target.value);edited.current=true;}} onBlur={save}
        style={s.noteArea}/>
      <div style={s.noteMeta}>
        {val
          ? <span style={{color:C.green,fontSize:13}}>✓ 已儲存</span>
          : <span style={{color:C.muted,fontSize:13}}>輸入後點擊空白處自動儲存</span>
        }
      </div>
    </div>
  );
}

// ── Logbook Entry ─────────────────────────────────────────
function LogbookEntry({ date, mealLogs, notes, calorieLogs }) {
  const [open,setOpen]=useState(false);
  const dayMeals=mealLogs[date]||{};
  const hasNote=!!notes[date];
  const totalFoods=MEAL_TYPES.reduce((a,m)=>a+(dayMeals[m]?.length||0),0);
  const cal=calorieLogs?.[date];
  return(
    <div style={s.logEntry}>
      <button onClick={()=>setOpen(o=>!o)} style={s.logHeader}>
        <div style={{flex:1}}>
          <div style={s.logDate}>{toFriendly(date)}</div>
          <div style={s.logMeta}>
            {totalFoods} 項飲食紀錄
            {cal && <span style={{...s.logNoteTag,background:`${C.orange}22`,color:C.orange}}>🔥 {cal.total} kcal</span>}
            {hasNote && <span style={s.logNoteTag}><Icon.Stethoscope size={12} color={C.green}/> 有評論</span>}
          </div>
        </div>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
          style={{transform:open?"rotate(90deg)":"rotate(0deg)",transition:"transform 0.2s",flexShrink:0}}>
          <path d="M7 5 L13 10 L7 15" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && (
        <div style={s.logBody}>
          {MEAL_TYPES.map(m=>{
            const items=dayMeals[m]||[], ac=MEAL_COLOR[m].accent, MIcon=MEAL_ICON_CMP[m];
            const calItems=cal?.meals?.[m]||[];
            return(
              <div key={m} style={{marginBottom:12}}>
                <div style={{...s.logMealTitle,color:ac,display:"flex",alignItems:"center",gap:6}}>
                  <MIcon size={20} color={ac}/>{m}
                  {cal?.subtotals?.[m] && (
                    <span style={{fontSize:12,color:C.orange,fontWeight:700,marginLeft:"auto"}}>
                      🔥 {cal.subtotals[m]} kcal
                    </span>
                  )}
                </div>
                {items.length===0
                  ? <div style={s.logEmpty}>未記錄</div>
                  : <div style={s.logChips}>
                      {items.map((it,i)=>{
                        const ci=calItems.find(c=>c.name===it.name);
                        return(
                          <span key={i} style={{...s.chip,background:`${ac}18`,color:ac}}>
                            {it.name}
                            {ci && <span style={{fontSize:11,marginLeft:4,opacity:0.8}}>· {ci.kcal} kcal</span>}
                          </span>
                        );
                      })}
                    </div>
                }
              </div>
            );
          })}
          {hasNote&&(
            <div style={s.logNoteBox}>
              <div style={{fontSize:13,fontWeight:700,color:C.green,marginBottom:6,display:"flex",alignItems:"center",gap:5}}>
                <Icon.Stethoscope size={15} color={C.green}/> 營養師評論
              </div>
              <div style={s.logNoteText}>{notes[date]}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Shared UI ─────────────────────────────────────────────
const Card      = ({children,style}) => <div style={{...s.card,...style}}>{children}</div>;
const CardLabel = ({children,color,icon}) => (
  <div style={{...s.cardLabel,...(color?{color}:{}),display:"flex",alignItems:"center",gap:6}}>
    {icon}{children}
  </div>
);
const SecTitle  = ({children}) => <div style={s.secTitle}>{children}</div>;
const PlusBtn   = ({onClick,color}) => (
  <button onClick={onClick} style={{...s.plusBtn,background:color}}>
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <line x1="9" y1="3" x2="9" y2="15" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="3" y1="9" x2="15" y2="9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  </button>
);
const DelBtn = ({onClick}) => (
  <button onClick={onClick} style={s.delBtn}>
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <line x1="2" y1="2" x2="10" y2="10" stroke={C.muted} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="10" y1="2" x2="2" y2="10" stroke={C.muted} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  </button>
);

// ── App ───────────────────────────────────────────────────
export default function App() {
  const [tab,         setTab]         = useState("meals");
  const [weightLogs,  setWeightLogs]  = useState(()=>load("ht5_weight",[]));
  const [mealLogs,    setMealLogs]    = useState(()=>load("ht5_meals",{}));
  const [notes,       setNotes]       = useState(()=>load("ht5_notes",{}));
  const [calorieLogs, setCalorieLogs] = useState(()=>load("ht5_calories",{}));
  const [appTitle,    setAppTitle]    = useState(()=>load("ht5_title","我的體重飲食管理"));
  const [usdaKey,     setUsdaKey]     = useState(()=>load("ht5_usdakey",""));
  const [editingTitle,setEditingTitle]= useState(false);
  const [titleDraft,  setTitleDraft]  = useState("");
  const titleInputRef = useRef(null);

  const [wInput,setWInput]=useState(""), [wDate,setWDate]=useState(toDateStr());
  const [mDate, setMDate] =useState(toDateStr());
  const [meal,  setMeal]  =useState("早餐");
  const [fInput,setFInput]=useState("");

  useEffect(()=>{ localStorage.setItem("ht5_weight",   JSON.stringify(weightLogs));  },[weightLogs]);
  useEffect(()=>{ localStorage.setItem("ht5_meals",    JSON.stringify(mealLogs));    },[mealLogs]);
  useEffect(()=>{ localStorage.setItem("ht5_notes",    JSON.stringify(notes));       },[notes]);
  useEffect(()=>{ localStorage.setItem("ht5_calories", JSON.stringify(calorieLogs)); },[calorieLogs]);
  useEffect(()=>{ localStorage.setItem("ht5_title",    JSON.stringify(appTitle));    },[appTitle]);
  useEffect(()=>{ localStorage.setItem("ht5_usdakey", JSON.stringify(usdaKey));    },[usdaKey]);

  const startEditTitle = () => {
    setTitleDraft(appTitle);
    setEditingTitle(true);
    setTimeout(()=>titleInputRef.current?.select(), 30);
  };
  const commitTitle = () => {
    const t = titleDraft.trim();
    if (t) setAppTitle(t);
    setEditingTitle(false);
  };

  const addWeight=()=>{
    const w=parseFloat(wInput); if(isNaN(w)||w<=0)return;
    const now=new Date();
    setWeightLogs(p=>[...p.filter(l=>l.date!==wDate),{date:wDate,weight:w,time:toTimeStr(now)}]
      .sort((a,b)=>a.date.localeCompare(b.date)));
    setWInput("");
  };
  const delWeight=(date)=>setWeightLogs(p=>p.filter(l=>l.date!==date));

  const getMeals=(date,m)=>mealLogs?.[date]?.[m]||[];
  const addFood=()=>{
    const food=fInput.trim(); if(!food)return;
    const now=new Date();
    setMealLogs(prev=>{ const dl=prev[mDate]||{},ml=dl[meal]||[];
      return{...prev,[mDate]:{...dl,[meal]:[...ml,{name:food,time:toTimeStr(now)}]}}; });
    // invalidate cached calorie for this date when food changes
    setCalorieLogs(prev=>{ const n={...prev}; delete n[mDate]; return n; });
    setFInput("");
  };
  const delFood=(date,m,idx)=>{
    setMealLogs(prev=>({...prev,[date]:{...(prev[date]||{}),[m]:(prev[date]?.[m]||[]).filter((_,i)=>i!==idx)}}));
    setCalorieLogs(prev=>{ const n={...prev}; delete n[date]; return n; });
  };

  const allDates=Array.from(new Set([
    ...Object.keys(mealLogs).filter(d=>MEAL_TYPES.some(m=>(mealLogs[d]?.[m]||[]).length>0)),
    ...Object.keys(notes).filter(d=>notes[d]),
  ])).sort((a,b)=>b.localeCompare(a));

  const latest=weightLogs[weightLogs.length-1];
  const first=weightLogs.length>1?weightLogs[0]:null;
  const diff=latest&&first?(latest.weight-first.weight).toFixed(1):null;

  const TABS=[
    {key:"meals",   label:"飲食",  Icon:Icon.Onigiri},
    {key:"weight",  label:"體重",  Icon:Icon.Scale},
    {key:"logbook", label:"記錄簿", Icon:Icon.Notebook},
    {key:"settings",label:"設定",  Icon:Icon.Settings},
  ];

  return(
    <div style={s.root}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.headerTop}>
          <Icon.Flower size={44}/>
          <div style={{flex:1, minWidth:0}}>
            {editingTitle
              ? <input
                  ref={titleInputRef}
                  value={titleDraft}
                  onChange={e=>setTitleDraft(e.target.value)}
                  onBlur={commitTitle}
                  onKeyDown={e=>{ if(e.key==="Enter") commitTitle(); if(e.key==="Escape") setEditingTitle(false); }}
                  style={s.titleInput}
                  maxLength={24}
                />
              : <div style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}} onClick={startEditTitle}>
                  <div style={s.title}>{appTitle}</div>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{flexShrink:0,opacity:0.4,marginTop:2}}>
                    <path d="M11 2 L14 5 L5 14 L2 14 L2 11 Z" stroke={C.text} strokeWidth="1.5" strokeLinejoin="round"/>
                    <line x1="9" y1="4" x2="12" y2="7" stroke={C.text} strokeWidth="1.5"/>
                  </svg>
                </div>
            }
            <div style={s.sub}>飲食・體重・日誌</div>
          </div>
        </div>
        <div style={s.tabs}>
          {TABS.map(({key,label,Icon:TI})=>(
            <button key={key} style={{...s.tab,...(tab===key?s.tabOn:{})}} onClick={()=>setTab(key)}>
              <TI size={20} color={tab===key?C.pinkD:C.muted}/>
              <span style={{fontSize:13,marginTop:2}}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={s.body}>

        {/* ══ MEALS ══ */}
        {tab==="meals"&&(
          <>
            <Card>
              <CardLabel>日期</CardLabel>
              <input type="date" value={mDate} onChange={e=>setMDate(e.target.value)} style={s.dateIn}/>
            </Card>

            <div style={s.mealBar}>
              {MEAL_TYPES.map(m=>{
                const on=meal===m,ac=MEAL_COLOR[m].accent,MIcon=MEAL_ICON_CMP[m];
                return(
                  <button key={m} onClick={()=>setMeal(m)} style={{...s.mealBtn,
                    background:on?ac:"#fff",color:on?"#fff":C.muted,
                    border:`2px solid ${on?ac:C.cream}`,boxShadow:on?`0 3px 10px ${ac}44`:"none"}}>
                    <MIcon size={22} color={on?"#fff":ac}/>
                    <span style={{marginTop:3}}>{m}</span>
                  </button>
                );
              })}
            </div>

            <Card style={{background:MEAL_COLOR[meal].light,border:`1.5px solid ${MEAL_COLOR[meal].accent}44`}}>
              <CardLabel color={MEAL_COLOR[meal].accent}
                icon={<>{(() => { const MI=MEAL_ICON_CMP[meal]; return <MI size={18} color={MEAL_COLOR[meal].accent}/>; })()}</>}>
                {meal}・新增食物
              </CardLabel>
              <div style={s.inputRow}>
                <input placeholder="記錄吃了什麼…" value={fInput}
                  onChange={e=>setFInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addFood()}
                  style={s.textIn}/>
                <PlusBtn onClick={addFood} color={MEAL_COLOR[meal].accent}/>
              </div>
              <div style={s.foodList}>
                {getMeals(mDate,meal).length===0
                  ? <div style={s.hint}>還沒有紀錄喔，加入今天吃的食物吧！</div>
                  : getMeals(mDate,meal).map((item,i)=>(
                    <div key={i} style={s.foodRow}>
                      <svg width="8" height="8" viewBox="0 0 8 8" style={{flexShrink:0}}>
                        <circle cx="4" cy="4" r="3.5" fill={MEAL_COLOR[meal].accent} opacity="0.7"/>
                      </svg>
                      <span style={s.foodName}>{item.name}</span>
                      <span style={s.foodTime}>{item.time}</span>
                      <DelBtn onClick={()=>delFood(mDate,meal,i)}/>
                    </div>
                  ))
                }
              </div>
            </Card>

            {/* 🔥 Calorie Panel */}
            <CaloriePanel
              date={mDate}
              meal={meal}
              mealLogs={mealLogs}
              calorieLogs={calorieLogs}
              setCalorieLogs={setCalorieLogs}
              usdaKey={usdaKey}
              onPhotoAdd={(foodNames, photoResult) => {
                const now = new Date();
                setMealLogs(prev => {
                  const dl = prev[mDate] || {}, ml = dl[meal] || [];
                  const newItems = foodNames.map(name => ({ name, time: toTimeStr(now) }));
                  return { ...prev, [mDate]: { ...dl, [meal]: [...ml, ...newItems] } };
                });
                // merge photo result into calorie log
                setCalorieLogs(prev => {
                  const existing = prev[mDate];
                  if (!existing) {
                    // build a fresh calorie log from photo result
                    const meals = { 早餐:[], 午餐:[], 晚餐:[] };
                    meals[meal] = photoResult.foods;
                    const subtotals = { 早餐:0, 午餐:0, 晚餐:0 };
                    subtotals[meal] = photoResult.total;
                    return { ...prev, [mDate]: { meals, subtotals, total: photoResult.total, comment: photoResult.comment } };
                  }
                  // append to existing
                  const meals = { ...existing.meals };
                  meals[meal] = [...(meals[meal]||[]), ...photoResult.foods];
                  const subtotals = { ...existing.subtotals };
                  subtotals[meal] = (subtotals[meal]||0) + photoResult.total;
                  const total = Object.values(subtotals).reduce((a,b)=>a+b,0);
                  return { ...prev, [mDate]: { ...existing, meals, subtotals, total } };
                });
              }}
            />

            <NutritionistNote date={mDate} notes={notes} setNotes={setNotes}/>

            <SecTitle>今日總覽・{mDate}</SecTitle>
            {MEAL_TYPES.map(m=>{
              const items=getMeals(mDate,m),ac=MEAL_COLOR[m].accent,MIcon=MEAL_ICON_CMP[m];
              return(
                <div key={m} style={{...s.overCard,borderLeft:`4px solid ${ac}`}}>
                  <div style={{...s.overTitle,color:ac}}><MIcon size={18} color={ac}/> {m}</div>
                  {items.length===0
                    ? <div style={s.overEmpty}>尚未記錄</div>
                    : <div style={s.overItems}>
                        {items.map((it,i)=>(<span key={i} style={{...s.chip,background:`${ac}18`,color:ac}}>{it.name}</span>))}
                      </div>
                  }
                </div>
              );
            })}
          </>
        )}

        {/* ══ WEIGHT ══ */}
        {tab==="weight"&&(
          <>
            {latest&&(
              <div style={s.statsRow}>
                <div style={{...s.stat,background:C.cream}}>
                  <Icon.Scale size={30} color={C.blueD}/>
                  <div style={s.statBig}>{latest.weight}<span style={s.statUnit}> kg</span></div>
                  <div style={s.statLabel}>最新體重</div>
                  <div style={s.statSub}>{latest.date}{latest.time?` · ${latest.time}`:""}</div>
                </div>
                {diff!==null&&(
                  <div style={{...s.stat,background:parseFloat(diff)<=0?"#E8F6EF":"#FDE8E8"}}>
                    <div style={{fontSize:28}}>{parseFloat(diff)<=0?"📉":"📈"}</div>
                    <div style={{...s.statBig,color:parseFloat(diff)<=0?"#3DAA6A":C.pinkD}}>
                      {parseFloat(diff)>0?"+":""}{diff}<span style={s.statUnit}> kg</span>
                    </div>
                    <div style={s.statLabel}>變化量</div>
                    <div style={s.statSub}>vs 最早紀錄</div>
                  </div>
                )}
              </div>
            )}
            <Card>
              <CardLabel icon={<Icon.Scale size={18} color={C.blueD}/>}>新增體重紀錄</CardLabel>
              <div style={s.inputRow}>
                <input type="date" value={wDate} onChange={e=>setWDate(e.target.value)}
                  style={{...s.dateIn,flex:"0 0 auto",width:"auto"}}/>
                <input type="number" placeholder="kg" value={wInput} step="0.1" min="20" max="300"
                  onChange={e=>setWInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addWeight()}
                  style={{...s.textIn,width:72,textAlign:"center"}}/>
                <PlusBtn onClick={addWeight} color={C.blue}/>
              </div>
            </Card>
            {weightLogs.length>=2
              ? <Card><CardLabel icon={<Icon.Scale size={18} color={C.blueD}/>}>體重趨勢折線圖</CardLabel><WeightChart data={weightLogs}/></Card>
              : weightLogs.length===1
                ? <div style={{...s.card,textAlign:"center",color:C.muted,padding:24,fontSize:15}}>再記錄一筆就會出現折線圖 ✏️</div>
                : null
            }
            <SecTitle>歷史紀錄</SecTitle>
            {weightLogs.length===0
              ? <Card style={{textAlign:"center",color:C.muted,padding:36}}>還沒有體重紀錄，開始記錄吧！</Card>
              : [...weightLogs].reverse().map(log=>(
                <div key={log.date} style={s.wRow}>
                  <svg width="10" height="10" viewBox="0 0 10 10" style={{flexShrink:0}}>
                    <circle cx="5" cy="5" r="4.5" fill={C.blue} opacity="0.8"/>
                  </svg>
                  <div style={{flex:1}}>
                    <div style={s.wDate}>{log.date}{log.time&&<span style={s.wTime}> · {log.time}</span>}</div>
                    <div style={s.wVal}>{log.weight} kg</div>
                  </div>
                  <DelBtn onClick={()=>delWeight(log.date)}/>
                </div>
              ))
            }
          </>
        )}

        {/* ══ LOGBOOK ══ */}
        {tab==="logbook"&&(
          <>
            <div style={s.logbookBanner}>
              <Icon.Notebook size={40} color={C.peachD}/>
              <div>
                <div style={s.logbookTitle}>飲食記錄簿</div>
                <div style={s.logbookSub}>共 {allDates.length} 天的紀錄</div>
              </div>
            </div>
            {allDates.length===0
              ? <Card style={{textAlign:"center",color:C.muted,padding:48}}>
                  <Icon.Flower size={48}/>
                  <div style={{marginTop:12,fontSize:16}}>還沒有任何紀錄</div>
                  <div style={{fontSize:13,marginTop:6}}>前往「飲食」頁面開始記錄吧！</div>
                </Card>
              : allDates.map(date=>(
                <LogbookEntry key={date} date={date} mealLogs={mealLogs}
                  notes={notes} calorieLogs={calorieLogs}/>
              ))
            }
          </>
        )}

        {/* ══ SETTINGS ══ */}
        {tab==="settings"&&(
          <>
            {/* USDA API Key */}
            <div style={{ ...s.card, border:`1.5px solid ${C.blue}44`, background:`${C.blue}08` }}>
              <div style={{ ...s.cardLabel, color:C.blueD, display:"flex", alignItems:"center", gap:6 }}>
                <Icon.Settings size={18} color={C.blueD}/> USDA FoodData Central API Key
              </div>
              <div style={{ fontSize:13, color:C.text, lineHeight:1.7, marginBottom:12 }}>
                串接 USDA 真實資料庫，讓熱量計算更精準。<br/>
                <span style={{ color:C.muted }}>免費申請，每小時 1,000 次查詢。</span>
              </div>
              <input
                type="text"
                placeholder="貼上你的 API Key，例如：abcd1234efgh5678..."
                value={usdaKey}
                onChange={e=>setUsdaKey(e.target.value.trim())}
                style={{ ...s.textIn, fontSize:13, fontFamily:"monospace", letterSpacing:0.3 }}
              />
              {usdaKey
                ? <div style={{ fontSize:12, color:C.green, marginTop:8, display:"flex", alignItems:"center", gap:4 }}>
                    ✓ 已設定 API Key，熱量估算將優先查詢 USDA 資料庫
                  </div>
                : <div style={{ fontSize:12, color:C.muted, marginTop:8 }}>
                    未設定時使用 DEMO_KEY（每小時限 30 次）
                  </div>
              }
              <div style={{ marginTop:14, padding:"12px 14px", background:"#fff",
                borderRadius:12, border:`1px solid ${C.cream}`, fontSize:13, lineHeight:1.8 }}>
                <div style={{ fontWeight:700, color:C.text, marginBottom:6 }}>如何申請免費 API Key：</div>
                <div style={{ color:C.text }}>
                  1. 前往{" "}
                  <a href="https://fdc.nal.usda.gov/api-key-signup/" target="_blank"
                    style={{ color:C.blueD, textDecoration:"underline" }}>
                    fdc.nal.usda.gov/api-key-signup
                  </a>
                </div>
                <div style={{ color:C.text }}>2. 填寫 Email、姓名、用途（personal app 即可）</div>
                <div style={{ color:C.text }}>3. Key 立刻寄到你的信箱，貼到上方欄位即可</div>
              </div>
            </div>

            {/* About data source */}
            <Card>
              <CardLabel icon={<Icon.Fire size={18} color={C.orange}/>} color={C.orange}>
                熱量資料來源說明
              </CardLabel>
              <div style={{ fontSize:14, color:C.text, lineHeight:1.9 }}>
                <div style={{ display:"flex", gap:8, marginBottom:8, alignItems:"flex-start" }}>
                  <span style={{ background:`${C.blue}22`, color:C.blueD, fontSize:11, fontWeight:700,
                    borderRadius:4, padding:"2px 6px", flexShrink:0, marginTop:2 }}>USDA</span>
                  <span>美國農業部 FoodData Central 資料庫，收錄 60 萬+ 筆食品真實營養數據，每 100g 的精確熱量。</span>
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
                  <span style={{ background:`${C.orange}22`, color:C.orange, fontSize:11, fontWeight:700,
                    borderRadius:4, padding:"2px 6px", flexShrink:0, marginTop:2 }}>AI估算</span>
                  <span>查無 USDA 資料時，由 Claude AI 根據台灣常見份量推算，誤差約 ±20–30%，僅供參考。</span>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────
const s = {
  root:{ fontFamily:FONT, background:C.bg, minHeight:"100vh", maxWidth:480, margin:"0 auto", paddingBottom:56 },
  header:{ background:"#fff", borderBottom:`1.5px solid ${C.cream}`, padding:"20px 20px 0",
    position:"sticky", top:0, zIndex:10, boxShadow:`0 2px 16px ${C.pink}35` },
  headerTop:{ display:"flex", alignItems:"center", gap:12, marginBottom:14 },
  title:{ fontSize:24, fontWeight:900, color:C.text, letterSpacing:-0.5 },
  titleInput:{ fontSize:22, fontWeight:900, color:C.text, letterSpacing:-0.5, border:"none",
    borderBottom:`2px solid ${C.pink}`, outline:"none", background:"transparent",
    fontFamily:FONT, width:"100%", padding:"0 2px", lineHeight:1.3 },
  sub:{ fontSize:13, color:C.muted, marginTop:2 },
  tabs:{ display:"flex" },
  tab:{ flex:1, padding:"10px 0", border:"none", background:"transparent", color:C.muted, cursor:"pointer",
    fontFamily:FONT, borderBottom:"2.5px solid transparent", transition:"all 0.2s",
    display:"flex", flexDirection:"column", alignItems:"center", gap:2 },
  tabOn:{ color:C.text, fontWeight:700, borderBottom:`2.5px solid ${C.pink}` },

  body:{ padding:"16px 14px 0" },
  card:{ background:"#fff", borderRadius:18, padding:"16px 18px", marginBottom:12,
    border:`1.5px solid ${C.cream}`, boxShadow:`0 1px 8px ${C.pink}18` },
  cardLabel:{ fontSize:12, fontWeight:700, color:C.muted, letterSpacing:0.5, marginBottom:12 },

  dateIn:{ border:`1.5px solid ${C.cream}`, borderRadius:12, padding:"10px 12px",
    fontSize:15, color:C.text, fontFamily:FONT, width:"100%", boxSizing:"border-box", outline:"none" },
  textIn:{ flex:1, border:`1.5px solid ${C.cream}`, borderRadius:12, padding:"10px 14px",
    fontSize:16, fontFamily:FONT, outline:"none", color:C.text, background:"#fff" },
  inputRow:{ display:"flex", gap:10, alignItems:"center" },
  plusBtn:{ width:44, height:44, borderRadius:12, border:"none", cursor:"pointer",
    display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 },
  delBtn:{ background:"none", border:"none", cursor:"pointer", padding:4, borderRadius:6, display:"flex" },

  mealBar:{ display:"flex", gap:8, marginBottom:12 },
  mealBtn:{ flex:1, padding:"10px 4px", borderRadius:14, fontSize:14, fontWeight:700,
    cursor:"pointer", transition:"all 0.18s", fontFamily:FONT,
    display:"flex", flexDirection:"column", alignItems:"center", gap:3 },

  foodList:{ marginTop:12 },
  foodRow:{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:`1px solid ${C.cream}66` },
  foodName:{ flex:1, fontSize:16, color:C.text },
  foodTime:{ fontSize:12, color:C.muted, flexShrink:0 },
  hint:{ color:C.muted, fontSize:14, textAlign:"center", padding:"16px 0" },

  estimateBtn:{ width:"100%", padding:"12px", borderRadius:12, border:"none", fontFamily:FONT,
    background:C.orange, color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer",
    display:"flex", alignItems:"center", justifyContent:"center", gap:8 },

  spinner:{ width:32, height:32, border:`3px solid ${C.orange}33`, borderTop:`3px solid ${C.orange}`,
    borderRadius:"50%", animation:"spin 0.8s linear infinite", margin:"0 auto",
    "@keyframes spin":{ to:{ transform:"rotate(360deg)" } } },

  kcalTotal:{ textAlign:"center", padding:"12px 0 16px", borderBottom:`1px dashed ${C.orange}44`, marginBottom:14 },
  kcalMealBlock:{ marginBottom:12, paddingBottom:12, borderBottom:`1px solid ${C.cream}` },
  kcalItem:{ display:"flex", alignItems:"baseline", gap:8, padding:"5px 0",
    borderBottom:`1px solid ${C.cream}55` },
  kcalBar:{ display:"flex", gap:3, height:8, borderRadius:4, overflow:"hidden", marginTop:14 },

  noteArea:{ width:"100%", boxSizing:"border-box", border:`1.5px solid ${C.green}55`, borderRadius:12,
    padding:"12px 14px", fontSize:15, fontFamily:FONT, color:C.text, background:"#fff",
    outline:"none", resize:"vertical", lineHeight:1.8, minHeight:80 },
  noteMeta:{ marginTop:8, textAlign:"right" },

  secTitle:{ fontSize:12, fontWeight:700, color:C.muted, letterSpacing:1.5,
    margin:"16px 0 8px", paddingLeft:2, textTransform:"uppercase" },
  overCard:{ background:"#fff", borderRadius:14, padding:"14px 16px", marginBottom:10,
    border:`1.5px solid ${C.cream}`, boxShadow:`0 1px 4px ${C.pink}10` },
  overTitle:{ fontSize:15, fontWeight:700, marginBottom:8, display:"flex", alignItems:"center", gap:6 },
  overEmpty:{ fontSize:14, color:C.muted },
  overItems:{ display:"flex", flexWrap:"wrap", gap:6 },
  chip:{ fontSize:13, borderRadius:20, padding:"4px 12px", fontWeight:500 },

  statsRow:{ display:"flex", gap:12, marginBottom:12 },
  stat:{ flex:1, borderRadius:18, padding:"16px 12px", textAlign:"center",
    border:`1.5px solid ${C.cream}`, boxShadow:`0 1px 6px ${C.pink}18`,
    display:"flex", flexDirection:"column", alignItems:"center", gap:4 },
  statBig:{ fontSize:28, fontWeight:900, color:C.text, lineHeight:1.1 },
  statUnit:{ fontSize:14, fontWeight:500, color:C.muted },
  statLabel:{ fontSize:12, color:C.muted },
  statSub:{ fontSize:11, color:C.muted },

  wRow:{ background:"#fff", border:`1.5px solid ${C.cream}`, borderRadius:14,
    padding:"13px 16px", marginBottom:10, display:"flex", alignItems:"center", gap:12,
    boxShadow:`0 1px 5px ${C.blue}14` },
  wDate:{ fontSize:13, color:C.muted },
  wTime:{ color:`${C.muted}88` },
  wVal:{ fontSize:20, fontWeight:900, color:C.text, marginTop:2 },

  logbookBanner:{ display:"flex", alignItems:"center", gap:14, background:C.cream, borderRadius:18,
    padding:"16px 18px", marginBottom:14, border:`1.5px solid ${C.peach}` },
  logbookTitle:{ fontSize:18, fontWeight:900, color:C.text },
  logbookSub:{ fontSize:13, color:C.muted, marginTop:3 },

  logEntry:{ background:"#fff", border:`1.5px solid ${C.cream}`, borderRadius:16,
    marginBottom:10, overflow:"hidden", boxShadow:`0 1px 6px ${C.pink}14` },
  logHeader:{ width:"100%", background:"none", border:"none", cursor:"pointer",
    padding:"15px 18px", display:"flex", justifyContent:"space-between",
    alignItems:"center", fontFamily:FONT, textAlign:"left" },
  logDate:{ fontSize:15, fontWeight:700, color:C.text },
  logMeta:{ fontSize:12, color:C.muted, marginTop:4, display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" },
  logNoteTag:{ background:`${C.green}22`, color:C.green, fontSize:12, borderRadius:20,
    padding:"2px 10px", fontWeight:700, display:"inline-flex", alignItems:"center", gap:4 },
  logBody:{ padding:"4px 18px 16px", borderTop:`1px solid ${C.cream}` },
  logMealTitle:{ fontSize:14, fontWeight:700, margin:"12px 0 6px", display:"flex", alignItems:"center", gap:6 },
  logEmpty:{ fontSize:13, color:C.muted },
  logChips:{ display:"flex", flexWrap:"wrap", gap:6 },
  logNoteBox:{ marginTop:14, background:C.greenL, borderRadius:12, padding:"12px 14px",
    border:`1px solid ${C.green}44` },
  logNoteText:{ fontSize:14, color:C.text, lineHeight:1.8, whiteSpace:"pre-wrap" },
};

// CSS animation for spinner
const styleEl = document.createElement("style");
styleEl.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(styleEl);
