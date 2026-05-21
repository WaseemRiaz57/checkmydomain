"use client";

import { ArrowUpRight, Search, Zap, Shield } from "lucide-react";
import { useEffect, useState } from "react";

const LIME = "#CCFF00";

const css = `
  .hero-root *, .hero-root *::before, .hero-root *::after { box-sizing: border-box; }
  .hero-root { background: #08090b; color: #f1f5f9; }
  .sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; }

  @keyframes fu  { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
  @keyframes floatA { 0%,100%{transform:translateY(0) rotate(-12deg);}  50%{transform:translateY(-11px) rotate(-12deg);} }
  @keyframes floatB { 0%,100%{transform:translateY(0) rotate(10deg);}   50%{transform:translateY(-9px) rotate(10deg);}  }
  @keyframes floatC { 0%,100%{transform:translateY(0) rotate(5deg);}    50%{transform:translateY(-13px) rotate(5deg);}  }
  @keyframes floatD { 0%,100%{transform:translateY(0) rotate(-7deg);}   50%{transform:translateY(-8px) rotate(-7deg);}  }
  @keyframes glowPulse { 0%,100%{box-shadow:0 0 22px rgba(204,255,0,.45);} 50%{box-shadow:0 0 48px rgba(204,255,0,.9),0 0 80px rgba(204,255,0,.2);} }
  @keyframes shimmer   { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
  @keyframes blink     { 0%,100%{opacity:1;} 50%{opacity:0;} }
  @keyframes scan      { 0%{transform:translateY(-100%);} 100%{transform:translateY(500%);} }
  @keyframes barAI     { from{width:0%;} to{width:100%;} }
  @keyframes barManual { from{width:0%;} to{width:25%;} }
  @keyframes dotPing   { 0%,100%{transform:scale(1);opacity:1;} 50%{transform:scale(1.7);opacity:.4;} }
  @keyframes fadeGrid  { from{opacity:0;} to{opacity:1;} }

  .fu1{animation:fu .75s cubic-bezier(.22,1,.36,1) both .10s;}
  .fu2{animation:fu .75s cubic-bezier(.22,1,.36,1) both .26s;}
  .fu3{animation:fu .75s cubic-bezier(.22,1,.36,1) both .42s;}
  .fu4{animation:fu .75s cubic-bezier(.22,1,.36,1) both .58s;}
  .fu5{animation:fu .75s cubic-bezier(.22,1,.36,1) both .72s;}
  .fu6{animation:fu .75s cubic-bezier(.22,1,.36,1) both .90s;}

  .flt-a{animation:floatA 4s   ease-in-out infinite;}
  .flt-b{animation:floatB 5s   ease-in-out infinite .5s;}
  .flt-c{animation:floatC 4.5s ease-in-out infinite 1s;}
  .flt-d{animation:floatD 3.8s ease-in-out infinite 1.6s;}

  /* glass */
  .glass{
    background:rgba(255,255,255,.03);
    border:1px solid rgba(255,255,255,.07);
    backdrop-filter:blur(22px);
    -webkit-backdrop-filter:blur(22px);
  }

  /* badge */
  .hero-badge{
    display:inline-flex;align-items:center;gap:8px;
    padding:5px 14px;border-radius:6px;
    border:1px solid rgba(255,255,255,.09);
    background:rgba(255,255,255,.04);
    font-size:.62rem;font-weight:700;letter-spacing:.12em;
    text-transform:uppercase;color:#94a3b8;
    margin-bottom:1.8rem;
  }
  .badge-dot{
    width:7px;height:7px;border-radius:50%;
    background:${LIME};box-shadow:0 0 7px ${LIME};
    animation:dotPing 2s ease-in-out infinite;
    flex-shrink:0;
  }

  /* headline */
  .headline{
    font-size:clamp(2.8rem,7.5vw,5.4rem);
    font-weight:700;line-height:1.05;
    letter-spacing:-.03em;color:#f1f5f9;
    margin:0 0 1.1rem;
  }
  .shimmer-word{
    background:linear-gradient(90deg,${LIME} 0%,#fff 40%,${LIME} 80%);
    background-size:200% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    background-clip:text;
    animation:shimmer 3.5s linear infinite 1.8s;
  }

  /* subtitle */
  .subtitle{
    font-size:clamp(.95rem,2vw,1.15rem);
    color:#cbd5e1;font-weight:300;line-height:1.72;
    max-width:37rem;margin:0 auto 1.1rem;
  }

  /* feature pills */
  .fpill{
    display:inline-flex;align-items:center;gap:5px;
    padding:5px 13px;border-radius:999px;
    border:1px solid rgba(255,255,255,.08);
    background:rgba(255,255,255,.03);
    font-size:.67rem;font-weight:600;
    color:#cbd5e1;letter-spacing:.04em;
    transition:border-color .2s,background .2s,color .2s;
    cursor:default;
  }
  .fpill:hover{border-color:rgba(204,255,0,.3);background:rgba(204,255,0,.05);color:${LIME};}

  /* typewriter bar */
  .tw-bar{
    display:inline-flex;align-items:center;gap:10px;
    padding:10px 20px;border-radius:10px;
    border:1px solid rgba(255,255,255,.08);
    background:rgba(255,255,255,.04);
    font-family:'Menlo','Courier New',monospace;
    font-size:.83rem;color:#cbd5e1;
  }
  .tw-cursor{animation:blink 1s step-end infinite;color:${LIME};}
  .tw-avail{
    padding:2px 8px;border-radius:4px;
    font-size:.58rem;font-weight:700;letter-spacing:.07em;
    background:rgba(204,255,0,.14);color:${LIME};
    transition:opacity .45s;
  }

  /* CTA */
  .cta-btn{
    display:inline-flex;align-items:center;
    background:${LIME};color:#08090b;
    font-weight:700;
    font-size:1.05rem;padding:1rem 2.4rem;
    border-radius:.75rem;text-decoration:none;
    transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s;
    animation:glowPulse 3s ease-in-out infinite 2.2s;
    letter-spacing:-.01em;
  }
  .cta-btn:hover{
    transform:translateY(-3px) scale(1.025);
    box-shadow:0 0 55px rgba(204,255,0,.7),0 10px 34px rgba(0,0,0,.5);
  }

  /* stats card */
  .stats-card{
    border-radius:1.75rem;position:relative;overflow:hidden;
    box-shadow:0 0 80px rgba(204,255,0,.07),inset 0 0 60px rgba(204,255,0,.015);
  }
  .stats-card::before{
    content:'';position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(135deg,rgba(204,255,0,.04) 0%,transparent 60%);
  }

  /* scanline */
  .scan-wrap{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:1.75rem;}
  .scan-wrap::after{
    content:'';position:absolute;left:0;right:0;height:35%;
    background:linear-gradient(to bottom,transparent,rgba(204,255,0,.022),transparent);
    animation:scan 5s ease-in-out infinite 2.5s;
  }

  /* bars */
  .bar-ai    {animation:barAI     1.3s cubic-bezier(.22,1,.36,1) both;}
  .bar-manual{animation:barManual 1.3s cubic-bezier(.22,1,.36,1) both .1s;}

  /* grid */
  .stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center;}
  .stat-right{padding-left:2.5rem;border-left:1px solid rgba(255,255,255,.07);}

  @media(max-width:700px){
    .stats-grid{grid-template-columns:1fr;}
    .stat-right{padding-left:0;border-left:none;text-align:center;}
    .trust-chips{justify-content:center;}
    .flt-badge-wrap{display:none;}
  }
`;

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [barsOn, setBarsOn] = useState(false);
  const [showAvailable, setShowAvailable] = useState(false);
  const full = "yourbrand.com";

  useEffect(() => {
    let i = 0;
    let typingInterval: ReturnType<typeof setInterval> | null = null;
    const timeoutIds: Array<ReturnType<typeof setTimeout>> = [];

    const runTypewriter = () => {
      setTyped("");
      setShowAvailable(false);
      i = 0;

      timeoutIds.push(
        setTimeout(() => {
          typingInterval = setInterval(() => {
            i += 1;
            setTyped(full.slice(0, i));

            if (i >= full.length) {
              if (typingInterval) clearInterval(typingInterval);
              typingInterval = null;

              timeoutIds.push(setTimeout(() => setShowAvailable(true), 220));
              timeoutIds.push(setTimeout(runTypewriter, 2300));
            }
          }, 75);
        }, 650)
      );
    };

    runTypewriter();
    timeoutIds.push(setTimeout(() => setBarsOn(true), 1500));

    return () => {
      if (typingInterval) clearInterval(typingInterval);
      timeoutIds.forEach((id) => clearTimeout(id));
    };
  }, []);

  const done = showAvailable;

  const badges = [
    { cls:"flt-a", style:{top:"14%",  left:"4%"},  tld:".COM" },
    { cls:"flt-b", style:{top:"64%",  left:"11%"}, tld:".AI"  },
    { cls:"flt-c", style:{top:"28%",  right:"9%"}, tld:".IO"  },
    { cls:"flt-d", style:{top:"52%",  right:"17%"},tld:".CO"  },
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="hero-root" id="home" style={{position:"relative",overflow:"hidden"}}
        aria-label="CheckMyDomain — AI-powered domain name search and availability checker">

        {/* mesh bg */}
        <div style={{
          position:"absolute",inset:0,pointerEvents:"none",
          background:`radial-gradient(circle at 100% 0%,rgba(204,255,0,.13) 0%,transparent 50%),
                      radial-gradient(circle at 0% 100%,rgba(204,255,0,.05) 0%,transparent 40%)`,
        }}/>

        {/* floating badges */}
        <div className="flt-badge-wrap" style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden",opacity:.38}}>
          {badges.map(({cls,style,tld})=>(
            <div key={tld} className={`glass ${cls}`}
              style={{position:"absolute",...style,padding:"4px 12px",borderRadius:"6px",
                fontSize:"10px",fontWeight:700,color:LIME,letterSpacing:".1em"}}>
              {tld}
            </div>
          ))}
        </div>

        {/* main */}
        <div style={{position:"relative",padding:"96px 24px 128px"}}>
          <div style={{maxWidth:"62rem",margin:"0 auto",textAlign:"center"}}>

            <span className="sr-only">
              CheckMyDomain is a free AI-powered domain name availability checker. Search .com, .ai, .io, and 500+ TLDs instantly, get AI-generated brandable name suggestions, and register your perfect domain in seconds.
            </span>

            {/* badge */}
            <div className="hero-badge fu1">
              <span className="badge-dot"/>
              NOW LIVE IN BETA — FREE TO USE
            </div>

            {/* H1 — primary SEO keyword */}
            <h1 className="headline fu2" itemProp="name">
              Find Your Perfect<br/>
              <span className="shimmer-word">Domain Name.</span><br/>
              <span style={{fontWeight:400,color:"rgba(255,255,255,.72)"}}>Instantly.</span>
            </h1>

            {/* AEO subtitle — answers "what does CheckMyDomain do?" */}
            <p className="subtitle fu3" itemProp="description">
              CheckMyDomain uses AI to check domain availability, suggest
              brandable alternatives, and help you register the right domain —
              all in under&nbsp;5&nbsp;seconds.
            </p>

            {/* feature pills — keyword signals */}
            <div className="fu4" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"8px",marginBottom:"1.8rem"}}>
              {[
                {icon:<Search size={11}/>, label:"Domain Availability Checker"},
                {icon:<Zap    size={11}/>, label:"AI Name Suggestions"},
                {icon:<Shield size={11}/>, label:"Instant WHOIS Lookup"},
              ].map(({icon,label})=>(
                <span key={label} className="fpill">{icon}{label}</span>
              ))}
            </div>

            {/* typewriter */}
            <div className="fu4" style={{display:"flex",justifyContent:"center",marginBottom:"2rem"}}>
              <div className="tw-bar" aria-hidden="true">
                <Search size={13} style={{color:LIME,flexShrink:0}}/>
                <span>{typed}<span className="tw-cursor">|</span></span>
                <span className="tw-avail" style={{opacity:done?1:0}}>AVAILABLE ✓</span>
              </div>
            </div>

            {/* CTA */}
            <div className="fu5" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"12px"}}>
              <a href="/tool" className="cta-btn"
                aria-label="Check domain name availability for free with AI"
                title="Free AI-powered domain name checker — 500+ TLDs">
                Check Your Domain Free
                <ArrowUpRight style={{marginLeft:"8px",width:20,height:20}}/>
              </a>
              <p style={{fontSize:".7rem",color:"#94a3b8",margin:0}}>
                No account required &nbsp;·&nbsp; 500+ TLDs &nbsp;·&nbsp; Results in &lt;5 seconds
              </p>
            </div>
          </div>

          {/* ── Stats card ── */}
          <div className="fu6" style={{maxWidth:"56rem",margin:"5rem auto 0"}}>
            <div className="glass stats-card" style={{padding:"2rem 2.5rem"}}>
              <div className="scan-wrap"/>

              <div className="stats-grid" style={{position:"relative",zIndex:1}}>

                {/* bars */}
                <div style={{display:"flex",flexDirection:"column",gap:"1.8rem"}}>
                  <p style={{fontSize:".59rem",color:"#94a3b8",textTransform:"uppercase",
                    letterSpacing:".1em",fontWeight:700,margin:0}}>
                    Domain Search: Old Way vs AI Way
                  </p>

                  {/* manual */}
                  <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",
                      fontSize:".59rem",fontWeight:700,letterSpacing:".09em",
                      textTransform:"uppercase",color:"#cbd5e1"}}>
                      <span>Manual Search</span><span>Slow & Frustrating</span>
                    </div>
                    <div style={{height:"14px",background:"rgba(255,255,255,.04)",borderRadius:"999px",overflow:"hidden"}}>
                      <div className={barsOn?"bar-manual":""}
                        style={{height:"100%",background:"rgba(255,255,255,.17)",
                          borderRadius:"999px",width:barsOn?undefined:"0%"}}/>
                    </div>
                  </div>

                  {/* AI */}
                  <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",
                      fontSize:".59rem",fontWeight:700,letterSpacing:".09em",
                      textTransform:"uppercase",color:LIME}}>
                      <span>AI-Powered Search</span><span>Instant Results</span>
                    </div>
                    <div style={{height:"14px",background:"rgba(255,255,255,.04)",borderRadius:"999px",overflow:"hidden"}}>
                      <div className={barsOn?"bar-ai":""}
                        style={{height:"100%",background:LIME,borderRadius:"999px",
                          boxShadow:`0 0 18px ${LIME}`,width:barsOn?undefined:"0%"}}/>
                    </div>
                  </div>
                </div>

                {/* 5x stat */}
                <div className="stat-right">
                  <div style={{fontSize:"clamp(2.8rem,5vw,4rem)",fontWeight:700,
                    color:"#f1f5f9",lineHeight:1,marginBottom:".35rem"}}>
                    5x&nbsp;
                    <span style={{fontWeight:300,color:"#cbd5e1",
                      fontSize:"clamp(2rem,4vw,3rem)"}}>faster</span>
                  </div>
                  <p style={{fontSize:".82rem",color:"#cbd5e1",lineHeight:1.65,marginBottom:"1rem"}}>
                    Find and register your domain in seconds — not hours of
                    manual searching across multiple registrars.
                  </p>
                  <div className="trust-chips" style={{display:"flex",flexWrap:"wrap",gap:"12px"}}>
                    {["✓ 500+ TLDs","✓ Real-Time WHOIS","✓ AI Alternatives"].map(t=>(
                      <span key={t} style={{fontSize:".58rem",fontWeight:700,
                        textTransform:"uppercase",letterSpacing:".08em",color:"#94a3b8"}}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
