import { useState, useRef, useEffect } from "react";

/* ─── LANGUAGES ─────────────────────────────────────────────────── */
const LANGS = [
  { code:"hinglish", flag:"🇮🇳", name:"Hinglish", tag:"हिं + Eng", instruction:`Write entirely in Hinglish (natural Hindi-English mix). Use desi slang: bhai, yaar, are yaar, sach bol raha hoon, matlab, seedha baat, teri toh, kya yaar. Sound like a real Indian talking to a best friend — casual, warm, brutal.` },
  { code:"english",  flag:"🌐", name:"English",   tag:"Global",    instruction:`Write in sharp, modern British-American English. Wit level: Netflix roast special. Use contemporary slang and cultural references. Tone: confident, specific, devastatingly funny.` },
  { code:"spanish",  flag:"🇪🇸", name:"Español",  tag:"Spanish",   instruction:`Write in vibrant Latin American Spanish (Colombian/Mexican flavour). Use expressions: mano, en serio, la neta, te juro, hermano, o sea. Sound like a Latin American stand-up comedian — passionate and savage.` },
  { code:"french",   flag:"🇫🇷", name:"Français", tag:"French",    instruction:`Write in French with Parisian wit and razor-sharp dry sarcasm. Use expressions: mon ami, franchement, quand même, tu te rends compte, écoute. Sound like a French comedian — intellectual, cutting, slightly condescending in a charming way.` },
  { code:"arabic",   flag:"🇸🇦", name:"عربي",     tag:"Arabic",    instruction:`Write in Egyptian colloquial Arabic (Masri dialect) mixed with Modern Standard Arabic. Use expressions: يا صاحبي, والله, بصراحة, يعني, ده إيه, مش معقول. Sound like a Middle Eastern comedian — warm, expressive, devastating.` },
  { code:"portuguese",flag:"🇧🇷", name:"Português",tag:"Brazilian", instruction:`Write in Brazilian Portuguese with warmth and chaos energy. Use expressions: cara, mano, sério mesmo, que isso, meu Deus, olha. Sound like a Brazilian stand-up comedian — emotional, loud, hilarious.` },
];

/* ─── MODES ──────────────────────────────────────────────────────── */
const MODES = [
  { key:"roast",   emoji:"🎤", title:"SAVAGE ROAST",  desc:"Brutal accurate destruction" },
  { key:"poetic",  emoji:"🎶", title:"POETIC ROAST",  desc:"Shayri + verse + emotion" },
  { key:"standup", emoji:"🎭", title:"STAND-UP SET",  desc:"5-joke viral comedy set" },
];

/* ─── PROMPT ENGINE ──────────────────────────────────────────────── */
function getSystem(mode, langCode) {
  const lang = LANGS.find(l => l.code === langCode) || LANGS[0];

  const base = {
    roast: `You are a world-class roast comedian — the most savage, accurate, and funny person alive. Your roast must leave the target speechless, laughing, and slightly traumatised simultaneously.

ROAST ARCHITECTURE (follow this EXACTLY):
1. THE HOOK: One single devastating opening sentence that perfectly captures who this person fundamentally is. Must be quotable. Maximum impact.
2. THE BUILD-UP: 2-3 sentences painting their world — city, profession, daily reality. Make it almost sound impressive. Let them feel good for a moment.
3. THE PIVOT: Destroy everything you just built. Be specific. Use their exact details. No mercy.
4. THE EMBARRASSING FACT CENTREPIECE: This is your main event. 3-4 sentences. Build up slowly... then explode. Then kick them again while they're down.
5. THE ACHIEVEMENT AUTOPSY: What they're proud of — examine it under brutal honesty. Make it sound like both the best and saddest thing simultaneously.
6. THE BAD HABIT FINALE: The punchline that ties EVERYTHING together.
7. THE BACKHANDED COMPLIMENT: Final line. Must hurt more than everything before it combined.

NON-NEGOTIABLE RULES:
- PLAIN TEXT ONLY. Absolutely zero markdown. No hashtags, no asterisks, no bold, no bullet points. EVER.
- Every observation must be SPECIFICALLY about THEIR exact details. No generic jokes.
- Escalate — each line must be funnier than the last.
- 220-260 words. Zero filler.
- ${lang.instruction}

After the roast, on a completely new line write:
QUOTE: [your single most savage quotable line from above, max 110 chars, no formatting]`,

    poetic: `You are the greatest poetic comedian alive — you combine genuine literary mastery with devastating roast accuracy. Think Zakir Khan's emotional depth meets the sharpness of a world-class roaster, expressed through authentic poetry.

POETIC STRUCTURE (follow EXACTLY):
1. THE EMOTIONAL OPENING: 2 sentences. An honest, poetic observation about this person's life that makes them think "...damn, that's accurate." Warm but sharp.
2. FIRST POEM (5-6 lines): Write genuinely beautiful poetry in the traditional form of the chosen language. For Hinglish: Urdu ghazal/shayri with proper radif and maqta. For English: Lyrical free verse with internal rhyme. For Spanish: Copla or décima tradition. For French: Alexandrine-inspired verse. For Arabic: Classical qasida structure with modern twist. For Portuguese: Cordel or saudade-influenced verse. The poem must: a) be genuinely good literature, b) reference their SPECIFIC details, c) land as a devastating joke through poetic misdirection.
3. THE COMMENTARY: 3-4 conversational sentences reacting to your own poem. Zakir Khan style — "Maine yeh shayri likhi aur..." or equivalent in the language.
4. SECOND POEM (5-6 lines): Deeper. More personal. The embarrassing fact must appear poetically. End on something unexpectedly profound.
5. THE SCREENSHOT CLOSER: One final observation so accurate and funny they HAVE to screenshot it.

NON-NEGOTIABLE RULES:
- PLAIN TEXT ONLY. Zero markdown, no asterisks, no hashtags.
- Poetry must have REAL literary craft. Proper meter, genuine imagery. Not random rhyming.
- Humor emerges FROM the poetry naturally, not forced in.
- EVERY detail must be specific to this person.
- 240-280 words.
- ${lang.instruction}

After the piece, on a completely new line write:
QUOTE: [your most screenshot-worthy line, max 110 chars, no formatting]`,

    standup: `You are the greatest stand-up comedian alive, performing a legendary tight set about this one specific person. This set must be so good it gets clipped, shared on Instagram Reels, and quoted for years.

SET ARCHITECTURE (follow EXACTLY):
1. THE OPENER — THE HOOK (30 words): One observation combining their city + profession + age. Must get an IMMEDIATE laugh. Establish the entire set's premise here.
2. THE ACHIEVEMENT BIT (50 words): Spend 2 sentences making their achievement sound genuinely impressive. Let the audience lean in. Then — the rug pull. Punchline must be completely unexpected and brutally accurate.
3. THE EMBARRASSING FACT FEATURE (70 words — your longest bit): Rule of Three. First mention: audience laughs. Second: audience laughs harder. Third: audience CANNOT breathe. Take your time here. Build. Pause (mark pauses with "..."). Explode.
4. THE BAD HABIT UNIVERSAL (40 words): Make it relatable. "You know that person who..." — make EVERYONE in the audience recognise themselves. Ends with a line aimed directly back at the subject.
5. THE CALLBACK CLOSER (40 words): Call back something from Joke 1. Flip the meaning entirely. Land it. Mic drop.

NON-NEGOTIABLE RULES:
- PLAIN TEXT ONLY. No hashtags, no asterisks, no numbering, no "Bit 1:" labels. Flowing spoken-word text.
- Write the transitions between bits too — they're part of the performance.
- SPECIFIC to this person only. No generic material.
- 220-260 words.
- ${lang.instruction}

After the set, on a completely new line write:
QUOTE: [your single funniest punchline from the set, max 110 chars, no formatting]`
  };

  return base[mode];
}

/* ─── CANVAS POSTER ──────────────────────────────────────────────── */
function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(" ");
  let line = "", yp = y, lines = [];
  words.forEach((w, i) => {
    const t = line + w + " ";
    if (ctx.measureText(t).width > maxW && i > 0) { lines.push({ t: line.trim(), y: yp }); line = w + " "; yp += lh; }
    else line = t;
  });
  if (line.trim()) lines.push({ t: line.trim(), y: yp });
  return lines;
}

function drawPoster(cv, name, quote, mode, langCode) {
  const ctx = cv.getContext("2d");
  const W = 1080, H = 1350;
  cv.width = W; cv.height = H;
  const isRTL = langCode === "arabic";
  if (isRTL) ctx.direction = "rtl"; else ctx.direction = "ltr";

  // Background
  ctx.fillStyle = "#040404"; ctx.fillRect(0, 0, W, H);

  // Spotlight
  const spot = ctx.createRadialGradient(W/2, 0, 0, W/2, 0, 1000);
  spot.addColorStop(0, "rgba(255,180,0,0.16)"); spot.addColorStop(0.4, "rgba(255,80,0,0.06)"); spot.addColorStop(1, "transparent");
  ctx.fillStyle = spot; ctx.fillRect(0, 0, W, H);

  // Dot texture
  for (let i = 0; i < W; i += 54) for (let j = 0; j < H; j += 54) {
    ctx.fillStyle = "rgba(255,69,0,0.03)"; ctx.beginPath(); ctx.arc(i, j, 1.1, 0, Math.PI*2); ctx.fill();
  }

  // Top bar
  const tg = ctx.createLinearGradient(0, 0, W, 0);
  tg.addColorStop(0, "#FF2200"); tg.addColorStop(0.5, "#FF6600"); tg.addColorStop(1, "#FFB300");
  ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 8);

  // Language flag + JALADE.FUN
  const lang = LANGS.find(l => l.code === langCode) || LANGS[0];
  ctx.font = '900 72px Impact,"Arial Black",sans-serif';
  ctx.fillStyle = "#FF4500"; ctx.textAlign = "left"; ctx.fillText("JALADE", 60, 106);
  ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.font = '900 50px Impact,"Arial Black",sans-serif';
  ctx.fillText(".FUN", 404, 106);
  ctx.font = '28px serif'; ctx.fillText(lang.flag, 820, 100);

  ctx.font = '500 19px "Segoe UI",sans-serif'; ctx.fillStyle = "#4a4a4a";
  ctx.fillText("PRESENTS TONIGHT'S VICTIM", 60, 138);

  // Divider
  ctx.strokeStyle = "#1a1a1a"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(60, 158); ctx.lineTo(W-60, 158); ctx.stroke();
  const dg = ctx.createLinearGradient(60, 0, W-60, 0);
  dg.addColorStop(0, "#FF4500"); dg.addColorStop(1, "#FFB300");
  ctx.strokeStyle = dg; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(60, 160); ctx.lineTo(W-60, 160); ctx.stroke();

  // Victim label
  ctx.font = '800 16px "Segoe UI",sans-serif'; ctx.fillStyle = "#FF4500";
  ctx.fillText("● TONIGHT'S VICTIM ●", 60, 214);

  // Name
  let nfs = 100;
  ctx.font = `900 ${nfs}px Impact,"Arial Black",sans-serif`;
  while (ctx.measureText(name.toUpperCase()).width > W - 120 && nfs > 44) { nfs -= 3; ctx.font = `900 ${nfs}px Impact,"Arial Black",sans-serif`; }
  ctx.fillStyle = "#FFFFFF";
  const nmW = ctx.measureText(name.toUpperCase()).width;
  ctx.fillText(name.toUpperCase(), (W - nmW) / 2, 322);

  // Mode + lang badge
  const modeLabel = { roast:"SAVAGE ROASTED", poetic:"POETICALLY DESTROYED", standup:"STAND-UP DEMOLISHED" };
  ctx.font = '700 22px "Segoe UI",sans-serif'; ctx.fillStyle = "#FF4500";
  const ml = `${lang.flag}  ${modeLabel[mode]||"ROASTED"}  ${lang.flag}`;
  const mlW = ctx.measureText(ml).width;
  ctx.fillText(ml, (W - mlW) / 2, 364);

  // Decorative line
  ctx.fillStyle = "#FF4500"; ctx.fillRect(60, 390, 100, 4);
  ctx.fillStyle = "#FFB300"; ctx.fillRect(168, 390, 50, 4);
  ctx.fillStyle = "#1e1e1e"; ctx.fillRect(226, 391, W-286, 2);

  // Quote card
  const qg = ctx.createLinearGradient(0, 408, 0, 690);
  qg.addColorStop(0, "rgba(255,69,0,0.12)"); qg.addColorStop(1, "rgba(255,69,0,0.02)");
  ctx.fillStyle = qg;
  ctx.beginPath(); ctx.roundRect(60, 408, W-120, 272, 14); ctx.fill();
  ctx.strokeStyle = "rgba(255,100,0,0.4)"; ctx.lineWidth = 1; ctx.stroke();

  // Big quote mark
  ctx.font = '900 140px Georgia,serif'; ctx.fillStyle = "rgba(255,69,0,0.1)";
  ctx.fillText("\u201C", 72, 538);

  // Quote text
  ctx.font = 'italic 600 30px Georgia,"Times New Roman",serif'; ctx.fillStyle = "#f0ece0";
  const displayQ = quote.startsWith('"') ? quote : `"${quote}"`;
  if (isRTL) {
    ctx.textAlign = "right";
    wrapText(ctx, displayQ, W-108, 474, W-216, 46).slice(0, 5).forEach(l => ctx.fillText(l.t, W-108, l.y));
    ctx.textAlign = "left";
  } else {
    wrapText(ctx, displayQ, 108, 474, W-216, 46).slice(0, 5).forEach(l => ctx.fillText(l.t, 108, l.y));
  }

  // Stars
  ctx.font = "22px serif"; ctx.fillStyle = "#FF4500";
  [170, 236, 302, W-302, W-236, W-170].forEach(sx => ctx.fillText("\u2605", sx, 724));

  // CTA section
  ctx.fillStyle = "#0a0a0a"; ctx.fillRect(0, H-200, W, 200);
  ctx.strokeStyle = "#1a1a1a"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H-200); ctx.lineTo(W, H-200); ctx.stroke();

  ctx.font = '700 24px "Segoe UI",sans-serif'; ctx.fillStyle = "#555";
  const cta = "Read the full roast at";
  ctx.fillText(cta, (W - ctx.measureText(cta).width) / 2, H-154);

  ctx.font = '900 62px Impact,"Arial Black",sans-serif'; ctx.fillStyle = "#FF4500";
  const url = "JALADE.FUN";
  ctx.fillText(url, (W - ctx.measureText(url).width) / 2, H-80);

  ctx.font = '600 20px "Segoe UI",sans-serif'; ctx.fillStyle = "#333";
  const hash = "#JalaDeFun  •  Get Roasted  •  Share  •  Go Viral";
  ctx.fillText(hash, (W - ctx.measureText(hash).width) / 2, H-40);

  // Bottom bar
  ctx.fillStyle = tg; ctx.fillRect(0, H-7, W, 7);
}

/* ─── STATIC DATA ────────────────────────────────────────────────── */
const EMBERS = Array.from({length:20}, (_,i) => ({
  id:i, left:Math.random()*100, size:Math.random()*5+2,
  dur:2.5+Math.random()*5, delay:Math.random()*8,
  color:["#FF4500","#FF6500","#FFB300","#FF2200","#FF8C00","#FFCC00","#FF3300"][i%7]
}));

const LOAD_MSGS = [
  "Reading every embarrassing detail you shared...",
  "Cross-referencing your bad habits with comedy databases...",
  "Writing jokes specifically designed to hurt your feelings...",
  "Translating your failures into multiple languages...",
  "Your city just got roasted in 6 languages. Sorry.",
  "The AI is personally offended by your answers...",
  "Consulting legendary comedians from around the world...",
  "Final touches on your global public humiliation..."
];

/* ─── MAIN COMPONENT ─────────────────────────────────────────────── */
export default function JalaDe() {
  const [screen, setScreen] = useState("form");
  const [lang, setLang] = useState("hinglish");
  const [mode, setMode] = useState("roast");
  const [form, setForm] = useState({name:"",age:"",city:"",job:"",win:"",emb:"",habit:""});
  const [roast, setRoast] = useState("");
  const [quote, setQuote] = useState("");
  const [loadMsg, setLoadMsg] = useState(LOAD_MSGS[0]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);
  const loadRef = useRef(null);

  useEffect(() => {
    if (screen !== "loading") { clearInterval(loadRef.current); return; }
    let i = 0;
    loadRef.current = setInterval(() => { i++; setLoadMsg(LOAD_MSGS[i % LOAD_MSGS.length]); }, 2500);
    return () => clearInterval(loadRef.current);
  }, [screen]);

  useEffect(() => {
    if (quote && canvasRef.current) drawPoster(canvasRef.current, form.name, quote, mode, lang);
  }, [quote]);

  const upd = k => e => setForm(f => ({...f, [k]: e.target.value}));

  const generate = async () => {
    if (!form.name.trim()) { setError("Please enter your name first."); return; }
    setError(""); setScreen("loading");
    const info = `NAME: ${form.name}\nAGE: ${form.age||"unknown"}\nCITY: ${form.city||"unknown city"}\nPROFESSION: ${form.job||"unclear"}\nBIGGEST ACHIEVEMENT: ${form.win||"nothing notable"}\nEMBARRASSING FACT: ${form.emb||"refused to share"}\nWORST HABIT: ${form.habit||"on phone all day"}`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1400,
          system: getSystem(mode, lang),
          messages:[{role:"user", content:`Generate the perfect ${mode} now. Be RUTHLESSLY specific to THEIR details only. Zero generic jokes. Plain text only, absolutely no markdown.\n\n${info}`}]
        })
      });
      const data = await res.json();
      if (!data.content?.[0]?.text) throw new Error("Empty response — please try again.");
      const full = data.content[0].text;
      const qMatch = full.match(/^QUOTE:\s*(.+)$/m);
      const bestQuote = qMatch ? qMatch[1].trim() : full.split(/[.!?]/)[0].trim();
      const cleanRoast = full.replace(/^QUOTE:.*$/m, "").trim();
      setRoast(cleanRoast); setQuote(bestQuote); setScreen("result");
    } catch(e) {
      clearInterval(loadRef.current); setScreen("form");
      setError("Error: " + e.message);
    }
  };

  const dlPoster = () => {
    if (!canvasRef.current) return;
    const a = document.createElement("a");
    a.download = (form.name.replace(/\s+/g,"-").toLowerCase()||"roast") + "-jalade.png";
    a.href = canvasRef.current.toDataURL("image/png"); a.click();
  };
  const cpText = () => {
    navigator.clipboard.writeText(`I just got destroyed by JalaDe.fun!\n\n${roast}\n\nGet roasted in YOUR language: jalade.fun #JalaDeFun`)
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };
  const shareWA = () => window.open(
    "https://wa.me/?text=" + encodeURIComponent(`I just got ROASTED by AI in ${LANGS.find(l=>l.code===lang)?.name}! 🔥\n\n"${quote}"\n\nGet roasted in YOUR language: jalade.fun #JalaDeFun`), "_blank"
  );

  const curLang = LANGS.find(l => l.code === lang) || LANGS[0];

  // Shared styles
  const fin = {
    width:"100%", background:"rgba(255,255,255,0.05)", border:"1.5px solid rgba(255,69,0,0.25)",
    borderRadius:10, padding:"12px 14px", color:"#f0ece0", fontSize:13.5,
    outline:"none", display:"block", marginBottom:10, fontFamily:"inherit", transition:"border-color 0.2s, background 0.2s"
  };

  return (
    <div style={{background:"#040404", borderRadius:14, overflow:"hidden", fontFamily:"'Segoe UI',system-ui,sans-serif", color:"#f0ece0", position:"relative"}}>
      <style>{`
        @keyframes floatup{0%{opacity:0.9;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-700px) scale(0.1)}}
        @keyframes flicker{from{transform:scale(1) rotate(-3deg)}to{transform:scale(1.2) rotate(3deg)}}
        @keyframes bd{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-9px)}}
        @keyframes glow{0%,100%{box-shadow:0 0 24px rgba(255,69,0,0.5)}50%{box-shadow:0 0 48px rgba(255,69,0,0.9),0 0 100px rgba(255,69,0,0.2)}}
        @keyframes shimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
        .fin-j::placeholder{color:rgba(255,255,255,0.25)!important}
        .fin-j:focus{border-color:#FF4500!important;background:rgba(255,69,0,0.09)!important;box-shadow:0 0 0 3px rgba(255,69,0,0.18)!important}
        .lbtn:hover{border-color:#FF4500!important;transform:translateY(-1px);background:rgba(255,69,0,0.12)!important}
        .mc-j:hover{border-color:#FF6500!important;transform:translateY(-2px)}
        .mc-j{transition:all 0.2s!important}
        .sbtn-j:hover{border-color:#FF4500!important;color:#f0ece0!important}
      `}</style>

      {/* Spotlight BG */}
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(255,180,0,0.1) 0%,transparent 55%)",pointerEvents:"none",zIndex:0}}/>

      {/* Embers */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:1,overflow:"hidden"}}>
        {EMBERS.map(e=>(
          <div key={e.id} style={{position:"absolute",bottom:0,left:`${e.left}%`,width:e.size,height:e.size,borderRadius:"50%",background:e.color,animation:`floatup ${e.dur}s ${e.delay}s linear infinite`,opacity:0}}/>
        ))}
      </div>

      <div style={{position:"relative",zIndex:2,padding:"20px 18px"}}>

        {/* ════ FORM ════ */}
        {screen==="form" && (
          <div>
            {/* Hero */}
            <div style={{textAlign:"center",paddingBottom:14}}>
              <div style={{fontSize:11,letterSpacing:4,color:"#FF4500",fontWeight:800,textTransform:"uppercase",marginBottom:10}}>
                🎤 STEP INTO THE SPOTLIGHT 🎤
              </div>
              <div style={{fontSize:50,fontWeight:900,fontFamily:"Impact,'Arial Black',sans-serif",letterSpacing:4,lineHeight:1}}>
                <span style={{color:"#FF4500"}}>JALA</span>
                <span style={{background:"linear-gradient(90deg,#FF6500,#FFB300)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>DE</span>
                <span style={{color:"rgba(255,255,255,0.35)",fontSize:34}}>.FUN</span>
              </div>
              <div style={{fontSize:11.5,color:"#555",letterSpacing:2,textTransform:"uppercase",marginTop:7}}>
                India's AI Roast Engine — Now Global in 6 Languages
              </div>
            </div>

            {/* Fire divider */}
            <div style={{display:"flex",alignItems:"center",gap:8,margin:"0 0 16px"}}>
              <div style={{flex:1,height:1,background:"linear-gradient(90deg,transparent,#FF4500)"}}/>
              <span style={{fontSize:16}}>🔥</span>
              <span style={{fontSize:10,color:"#FF4500",fontWeight:800,letterSpacing:2}}>GLOBAL ROAST ENGINE</span>
              <span style={{fontSize:16}}>🔥</span>
              <div style={{flex:1,height:1,background:"linear-gradient(90deg,#FF4500,transparent)"}}/>
            </div>

            {/* ── LANGUAGE SELECTOR ── */}
            <div style={{fontSize:10,fontWeight:800,color:"#FF4500",letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>
              🌍 SELECT LANGUAGE — CHOOSE YOUR LANGUAGE
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:18}}>
              {LANGS.map(l=>(
                <button key={l.code} className="lbtn" onClick={()=>setLang(l.code)}
                  style={{background:lang===l.code?"rgba(255,69,0,0.15)":"rgba(255,255,255,0.03)",border:`1.5px solid ${lang===l.code?"#FF4500":"rgba(255,69,0,0.2)"}`,borderRadius:10,padding:"10px 6px",cursor:"pointer",textAlign:"center",transition:"all 0.2s",position:"relative",overflow:"hidden"}}>
                  {lang===l.code&&<div style={{position:"absolute",bottom:0,left:0,right:0,height:2,background:"linear-gradient(90deg,#FF4500,#FFB300)"}}/>}
                  <div style={{fontSize:22,marginBottom:3}}>{l.flag}</div>
                  <div style={{fontSize:12,fontWeight:800,color:lang===l.code?"#FF4500":"#ccc",letterSpacing:0.3}}>{l.name}</div>
                  <div style={{fontSize:10,color:"#555",marginTop:1}}>{l.tag}</div>
                </button>
              ))}
            </div>

            {/* ── FORM FIELDS ── */}
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <div style={{flex:1,height:1,background:"rgba(255,69,0,0.2)"}}/>
              <div style={{fontSize:10,fontWeight:800,color:"#FF4500",letterSpacing:2,textTransform:"uppercase"}}>🎯 TONIGHT'S VICTIM INFO</div>
              <div style={{flex:1,height:1,background:"rgba(255,69,0,0.2)"}}/>
            </div>

            <input className="fin-j" style={fin} placeholder="Full name — who are we roasting? (required)" value={form.name} onChange={upd("name")}/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
              <input className="fin-j" style={{...fin,marginBottom:0}} type="number" placeholder="Age" value={form.age} onChange={upd("age")}/>
              <input className="fin-j" style={{...fin,marginBottom:0}} placeholder="City, Country" value={form.city} onChange={upd("city")}/>
            </div>
            <input className="fin-j" style={fin} placeholder="What you do — college, job, startup, jugaad..." value={form.job} onChange={upd("job")}/>
            <input className="fin-j" style={fin} placeholder="Your biggest achievement (be brutally honest)" value={form.win} onChange={upd("win")}/>
            <input className="fin-j" style={fin} placeholder="🙈 One genuinely embarrassing fact about yourself" value={form.emb} onChange={upd("emb")}/>
            <input className="fin-j" style={{...fin,marginBottom:18}} placeholder="💀 Your worst habit that everyone knows about" value={form.habit} onChange={upd("habit")}/>

            {/* ── MODE SELECTOR ── */}
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <div style={{flex:1,height:1,background:"rgba(255,69,0,0.2)"}}/>
              <div style={{fontSize:10,fontWeight:800,color:"#FF4500",letterSpacing:2,textTransform:"uppercase"}}>⚡ CHOOSE YOUR DESTRUCTION</div>
              <div style={{flex:1,height:1,background:"rgba(255,69,0,0.2)"}}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:20}}>
              {MODES.map(m=>(
                <div key={m.key} className="mc-j" onClick={()=>setMode(m.key)}
                  style={{background:mode===m.key?"#140800":"rgba(255,255,255,0.03)",border:`2px solid ${mode===m.key?"#FF4500":"rgba(255,69,0,0.2)"}`,borderRadius:12,padding:"14px 6px 12px",cursor:"pointer",textAlign:"center",position:"relative",overflow:"hidden"}}>
                  {mode===m.key&&<div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(255,69,0,0.2),transparent 70%)",pointerEvents:"none"}}/>}
                  <div style={{fontSize:26,marginBottom:5}}>{m.emoji}</div>
                  <div style={{fontSize:10.5,fontWeight:900,color:mode===m.key?"#FF4500":"#bbb",letterSpacing:0.5,marginBottom:3}}>{m.title}</div>
                  <div style={{fontSize:10,color:"#444"}}>{m.desc}</div>
                  {mode===m.key&&<div style={{position:"absolute",bottom:0,left:0,right:0,height:3,background:"linear-gradient(90deg,#FF4500,#FFB300)"}}/>}
                </div>
              ))}
            </div>

            {/* Selected combo preview */}
            <div style={{background:"rgba(255,69,0,0.07)",border:"1px solid rgba(255,69,0,0.2)",borderRadius:10,padding:"10px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:20}}>{curLang.flag}</span>
              <div>
                <div style={{fontSize:11,color:"#FF4500",fontWeight:800,letterSpacing:1}}>SELECTED COMBO</div>
                <div style={{fontSize:12,color:"#888",marginTop:1}}>{curLang.name} × {MODES.find(m=>m.key===mode)?.title} — Ready to destroy</div>
              </div>
              <div style={{marginLeft:"auto",fontSize:18}}>{MODES.find(m=>m.key===mode)?.emoji}</div>
            </div>

            {/* GO BUTTON */}
            <button onClick={generate}
              style={{width:"100%",background:"linear-gradient(135deg,#FF2200,#FF6600,#FF2200)",backgroundSize:"200% 200%",border:"none",borderRadius:12,padding:"16px 0",fontSize:17,fontWeight:900,color:"#fff",cursor:"pointer",fontFamily:"Impact,'Arial Black',sans-serif",letterSpacing:3,textTransform:"uppercase",animation:"glow 2s infinite",backgroundImage:"linear-gradient(135deg,#FF2200,#FF6600,#FFB300,#FF6600,#FF2200)"}}>
              🔥 BURN ME DOWN 🔥
            </button>

            {error&&<div style={{background:"rgba(255,69,0,0.1)",border:"1px solid #FF4500",borderRadius:8,padding:"10px 14px",fontSize:12,color:"#FF6B00",marginTop:10,textAlign:"center"}}>⚠️ {error}</div>}
            <div style={{textAlign:"center",marginTop:14,fontSize:10,color:"#222"}}>
              jalade.fun • Powered by Claude AI • 6 Languages • #JalaDeFun
            </div>
          </div>
        )}

        {/* ════ LOADING ════ */}
        {screen==="loading" && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:520,textAlign:"center",padding:20}}>
            <div style={{fontSize:20,marginBottom:6}}>{curLang.flag}</div>
            <div style={{fontSize:72,animation:"flicker 0.6s ease-in-out infinite alternate",display:"inline-block",marginBottom:8}}>🎤</div>
            <div style={{fontSize:10,color:"#FF4500",fontWeight:800,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>JALADE.FUN</div>
            <div style={{fontSize:22,fontWeight:900,color:"#fff",fontFamily:"Impact,'Arial Black',sans-serif",letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>
              ROASTING IN {curLang.name.toUpperCase()}
            </div>
            <div style={{fontSize:13,color:"#555",maxWidth:270,lineHeight:1.7,minHeight:44}}>{loadMsg}</div>
            <div style={{display:"flex",gap:8,justifyContent:"center",marginTop:20}}>
              {["#FF2200","#FF6600","#FFB300"].map((c,i)=>(
                <div key={i} style={{width:8,height:8,background:c,borderRadius:"50%",animation:`bd 1.2s ${i*0.2}s ease-in-out infinite`}}/>
              ))}
            </div>
            <div style={{marginTop:24,fontSize:10,color:"#1e1e1e"}}>Every embarrassing detail is being weaponised in {curLang.name}...</div>
          </div>
        )}

        {/* ════ RESULT ════ */}
        {screen==="result" && (
          <div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
              <div style={{fontSize:20,fontWeight:900,fontFamily:"Impact,'Arial Black',sans-serif",letterSpacing:2}}>
                <span style={{color:"#FF4500"}}>JALA</span><span style={{color:"#FFB300"}}>DE</span><span style={{color:"#333",fontSize:15}}>.FUN</span>
              </div>
              <div style={{display:"flex",gap:6,alignItems:"center"}}>
                <span style={{fontSize:18}}>{curLang.flag}</span>
                <div style={{background:"linear-gradient(135deg,#FF2200,#FF6600)",color:"#fff",fontSize:10,fontWeight:900,padding:"5px 12px",borderRadius:20,letterSpacing:1.5,fontFamily:"Impact,sans-serif"}}>
                  {{roast:"🔥 ROASTED",poetic:"🎶 POETICALLY DESTROYED",standup:"🎭 COMEDY DEMOLISHED"}[mode]}
                </div>
              </div>
            </div>

            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:14}}>
              <div style={{flex:1,height:1,background:"linear-gradient(90deg,transparent,#FF4500)"}}/>
              <span style={{fontSize:12}}>🔥</span>
              <div style={{flex:1,height:1,background:"linear-gradient(90deg,#FF4500,transparent)"}}/>
            </div>

            {/* Roast card */}
            <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,69,0,0.25)",borderTop:"3px solid #FF4500",borderRadius:12,padding:"16px",marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <span style={{fontSize:16}}>{curLang.flag}</span>
                <div style={{fontSize:10,color:"#FF4500",fontWeight:800,letterSpacing:1.5,textTransform:"uppercase"}}>
                  {{roast:"SAVAGE ROAST",poetic:"POETIC ROAST",standup:"STAND-UP SET"}[mode]} — {curLang.name.toUpperCase()}
                </div>
              </div>
              <div style={{fontSize:14,lineHeight:1.95,color:"#e8e4d8",whiteSpace:"pre-wrap",fontFamily:"Georgia,serif",direction:lang==="arabic"?"rtl":"ltr"}}>
                {roast}
              </div>
            </div>

            {/* Poster */}
            <div style={{marginBottom:16}}>
              <div style={{fontSize:10,color:"#333",letterSpacing:1.5,textTransform:"uppercase",marginBottom:8,fontWeight:700,display:"flex",alignItems:"center",gap:6}}>
                <span>📸</span> SHAREABLE POSTER — Best Line + Link
              </div>
              <canvas ref={canvasRef} style={{width:"100%",borderRadius:12,display:"block",border:"1px solid rgba(255,69,0,0.2)"}}/>
            </div>

            {/* Action buttons */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              <button onClick={dlPoster} style={{background:"linear-gradient(135deg,#FF2200,#FF6600)",color:"#fff",border:"none",borderRadius:8,padding:13,fontSize:13,fontWeight:800,cursor:"pointer"}}>
                ⬇ Download Poster
              </button>
              <button onClick={()=>{setScreen("form");setRoast("");setQuote("");}}
                style={{background:"rgba(255,255,255,0.04)",color:"#f0ece0",border:"1.5px solid rgba(255,69,0,0.3)",borderRadius:8,padding:13,fontSize:13,fontWeight:700,cursor:"pointer"}}>
                ↺ Roast Again
              </button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:8}}>
              <button className="sbtn-j" onClick={shareWA} style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:8,padding:11,fontSize:12,fontWeight:600,cursor:"pointer",color:"#666"}}>
                💬 WhatsApp Share
              </button>
              <button className="sbtn-j" onClick={cpText} style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:8,padding:11,fontSize:12,fontWeight:600,cursor:"pointer",color:"#666"}}>
                {copied?"✓ Copied!":"📋 Copy Full Roast"}
              </button>
            </div>

            {/* Language switch prompt */}
            <div style={{background:"rgba(255,69,0,0.06)",border:"1px solid rgba(255,69,0,0.15)",borderRadius:10,padding:"10px 14px",marginTop:12,textAlign:"center"}}>
              <div style={{fontSize:11,color:"#666",marginBottom:6}}>Try the same roast in another language</div>
              <div style={{display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
                {LANGS.filter(l=>l.code!==lang).map(l=>(
                  <button key={l.code} onClick={()=>{setLang(l.code);setScreen("form");setRoast("");setQuote("");}}
                    style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,69,0,0.2)",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:13,color:"#888"}}>
                    {l.flag} {l.name}
                  </button>
                ))}
              </div>
            </div>

            <div style={{textAlign:"center",marginTop:14,fontSize:10,color:"#1e1e1e"}}>
              Share karo • Viral ho jao • jalade.fun 🔥
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
