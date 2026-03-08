import { useState } from "react";

// ── Markdown ──────────────────────────────────────────────────────────────────
function renderMarkdown(md) {
  if (!md) return "";
  return md
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/^### (.+)$/gm,"<h3>$1</h3>")
    .replace(/^## (.+)$/gm,"<h2>$1</h2>")
    .replace(/^# (.+)$/gm,"<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")
    .replace(/\*(.+?)\*/g,"<em>$1</em>")
    .replace(/_(.+?)_/g,"<em>$1</em>")
    .replace(/`([^`]+)`/g,"<code>$1</code>")
    .replace(/^&gt; (.+)$/gm,"<blockquote>$1</blockquote>")
    .replace(/^---$/gm,"<hr/>")
    .replace(/^\- (.+)$/gm,"<li>$1</li>")
    .replace(/(<li>.*<\/li>(\n|$))+/g,m=>`<ul>${m}</ul>`)
    .replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2" target="_blank">$1</a>')
    .split(/\n\n+/)
    .map(b=>/^<(h[1-3]|ul|blockquote|hr)/.test(b.trim())?b:`<p>${b.replace(/\n/g,"<br/>")}</p>`)
    .join("\n");
}

// ── Seed ──────────────────────────────────────────────────────────────────────
const SEED = [
  { id:"1", title:"Building a Headless CMS with Next.js", slug:"headless-cms-nextjs",
    excerpt:"A deep dive into architecting a modern content management system using Next.js App Router, MDX, and edge rendering.",
    content:`# Building a Headless CMS with Next.js\n\nA **headless CMS** separates content management from the presentation layer, giving developers freedom to choose any frontend framework.\n\n## Why Next.js?\n\nNext.js is ideal because it offers:\n\n- Server-side rendering for SEO\n- Incremental Static Regeneration\n- Edge-ready deployments\n\n> "The best CMS is the one that gets out of your way."\n\n## Markdown Support\n\nAll posts are stored as **Markdown** with YAML frontmatter. The renderer handles headings, _emphasis_, lists, and code blocks.\n\n---\n\nThis approach scales from a personal blog to a full editorial platform.`,
    tags:["Next.js","CMS","Architecture"], author:"Saad Siddiqui", date:"2025-03-01", readTime:"6", mon:"✦" },
  { id:"2", title:"Dark Mode Done Right", slug:"dark-mode-done-right",
    excerpt:"CSS custom properties, system preferences, and user overrides — everything you need to implement a flawless dark mode.",
    content:`# Dark Mode Done Right\n\nDark mode is no longer a nice-to-have — it's expected. But most implementations have subtle issues.\n\n## The CSS Variables Approach\n\n\`\`\`css\n:root { --bg: #ffffff; }\n[data-theme="dark"] { --bg: #0a0a0a; }\n\`\`\`\n\n> "Never force a mode. Suggest, detect, and remember."\n\n## Common Pitfalls\n\n- Forgetting images and SVGs\n- Hardcoded hex colors in components\n- Flash of unstyled content\n\n---\n\nDark mode is as much about **respect for the user** as aesthetics.`,
    tags:["CSS","UX","Dark Mode"], author:"Saad Siddiqui", date:"2025-02-18", readTime:"4", mon:"◈" },
  { id:"3", title:"Tagging Systems in Content Platforms", slug:"tagging-systems",
    excerpt:"How thoughtful taxonomy design separates mediocre content platforms from truly excellent ones.",
    content:`# Tagging Systems in Content Platforms\n\nA great tagging system is invisible when it works.\n\n## Flat vs. Hierarchical\n\nMost blogs do fine with **flat tags**. Hierarchical taxonomies add overhead.\n\n## Normalization Rules\n\n- Lowercase everything\n- Trim whitespace\n- Deduplicate on save\n\n> "A tag cloud with 400 variations of 'JavaScript' has failed."\n\n---\n\nInvest in your taxonomy early. Retrofitting is painful.`,
    tags:["Content Strategy","UX","Architecture"], author:"Saad Siddiqui", date:"2025-02-05", readTime:"5", mon:"❋" },
  { id:"4", title:"MERN Stack: Lessons from Production", slug:"mern-production",
    excerpt:"Real-world lessons deploying a full-stack MERN application — CORS, environment variables, and free-tier hosting quirks.",
    content:`# MERN Stack: Lessons from Production\n\nAfter deploying **MARKET** to Vercel + Render + MongoDB Atlas, here's what I learned.\n\n## CORS Is Always the First Fight\n\n\`\`\`js\napp.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));\n\`\`\`\n\n> "Never use * in production CORS config. Ever."\n\n## Free-Tier Gotchas\n\nRender's free tier **sleeps** after 15 minutes. Solutions:\n\n- Add a health-check ping\n- Show a loading state\n\n---\n\nEvery production deploy teaches you something.`,
    tags:["MERN","Deployment","Node.js"], author:"Saad Siddiqui", date:"2025-01-22", readTime:"7", mon:"⬡" },
];

const fmtDate = d => new Date(d).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
const uid = () => Math.random().toString(36).slice(2,9);
const getAllTags = posts => Array.from(new Set(posts.flatMap(p=>p.tags))).sort();

// ── Mon crest SVG ornament ────────────────────────────────────────────────────
function MonCrest({ size = 40, color = "currentColor", opacity = 1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" style={{ opacity }}>
      <circle cx="20" cy="20" r="18" stroke={color} strokeWidth="0.75"/>
      <circle cx="20" cy="20" r="13" stroke={color} strokeWidth="0.5"/>
      <circle cx="20" cy="20" r="2.5" fill={color}/>
      {[0,45,90,135,180,225,270,315].map(a=>{
        const r = a*Math.PI/180;
        const x1 = 20 + 5*Math.cos(r), y1 = 20 + 5*Math.sin(r);
        const x2 = 20 + 13*Math.cos(r), y2 = 20 + 13*Math.sin(r);
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="0.6"/>;
      })}
      {[0,60,120,180,240,300].map(a=>{
        const r = a*Math.PI/180;
        const x = 20 + 13*Math.cos(r), y = 20 + 13*Math.sin(r);
        return <circle key={a} cx={x} cy={y} r="1.2" fill={color}/>;
      })}
    </svg>
  );
}

// ── Corner ornament ───────────────────────────────────────────────────────────
function CornerOrn({ color, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <path d="M1,1 L8,1 M1,1 L1,8" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="1" cy="1" r="1.5" fill={color}/>
    </svg>
  );
}

// ── Seigaiha (wave) pattern background ───────────────────────────────────────
function SeigahaBg({ dark }) {
  const c = dark ? "rgba(200,100,60,0.06)" : "rgba(160,60,30,0.055)";
  return (
    <svg style={{ position:"fixed", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:0 }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="seigaiha" x="0" y="0" width="30" height="26" patternUnits="userSpaceOnUse">
          <ellipse cx="15" cy="26" rx="15" ry="14" fill="none" stroke={c} strokeWidth="0.8"/>
          <ellipse cx="0"  cy="13" rx="15" ry="14" fill="none" stroke={c} strokeWidth="0.8"/>
          <ellipse cx="30" cy="13" rx="15" ry="14" fill="none" stroke={c} strokeWidth="0.8"/>
          <ellipse cx="15" cy="0"  rx="15" ry="14" fill="none" stroke={c} strokeWidth="0.8"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#seigaiha)"/>
    </svg>
  );
}

// ── Tag chip ──────────────────────────────────────────────────────────────────
function Tag({ label, active, onClick, dark }) {
  const [h, setH] = useState(false);
  const ac = dark ? "#c8614a" : "#b84030";
  return (
    <button onClick={onClick}
      onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{
        fontFamily:"'Noto Serif JP',serif", fontSize:"0.62rem", letterSpacing:"0.09em",
        padding:"3px 11px 4px", cursor: onClick?"pointer":"default",
        border: `1px solid ${active ? ac : (dark?"rgba(200,170,130,0.22)":"rgba(100,60,30,0.2)")}`,
        background: active ? (dark?"rgba(200,97,74,0.18)":"rgba(184,64,48,0.09)") : (h ? (dark?"rgba(255,255,255,0.05)":"rgba(100,60,30,0.05)") : "transparent"),
        color: active ? ac : (dark?"rgba(220,190,155,0.65)":"rgba(90,55,25,0.6)"),
        transition:"all 0.2s", borderRadius:"1px",
      }}>{label}</button>
  );
}

// ── Post Card ─────────────────────────────────────────────────────────────────
function PostCard({ post, onClick, index, dark }) {
  const [h, setH] = useState(false);
  const ac = dark ? "#c8614a" : "#b84030";
  const cardBg = dark
    ? (h ? "rgba(255,255,255,0.055)" : "rgba(255,255,255,0.028)")
    : (h ? "rgba(255,250,242,0.95)"  : "rgba(255,252,246,0.82)");
  const borderCol = dark
    ? (h ? "rgba(200,170,130,0.22)" : "rgba(200,170,130,0.1)")
    : (h ? "rgba(100,60,30,0.25)"   : "rgba(100,60,30,0.12)");

  return (
    <article onClick={onClick}
      onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{
        cursor:"pointer", borderRadius:"2px",
        border:`1px solid ${borderCol}`,
        background: cardBg,
        boxShadow: h
          ? (dark?"0 12px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)":"0 12px 40px rgba(80,40,10,0.12), inset 0 1px 0 rgba(255,255,255,0.9)")
          : (dark?"0 2px 16px rgba(0,0,0,0.3)":"0 2px 16px rgba(80,40,10,0.06)"),
        transition:"all 0.3s ease",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        animation:`rise 0.5s ease both`, animationDelay:`${index*0.07}s`,
        position:"relative", overflow:"hidden",
      }}
    >
      {/* Vermillion top accent bar */}
      <div style={{ height:"3px", background:`linear-gradient(90deg, ${ac}, transparent)`, opacity: h?1:0.6, transition:"opacity 0.3s" }}/>

      {/* Corner ornaments */}
      <div style={{ position:"absolute", top:"12px", right:"12px", opacity: h?0.5:0.2, transition:"opacity 0.3s" }}>
        <MonCrest size={28} color={ac} />
      </div>

      <div style={{ padding:"1.4rem 1.6rem 1.5rem" }}>
        {/* Tags */}
        <div style={{ display:"flex", gap:"0.35rem", flexWrap:"wrap", marginBottom:"0.9rem" }}>
          {post.tags.map(t=><Tag key={t} label={t} dark={dark} />)}
        </div>

        {/* Title */}
        <h2 style={{
          fontFamily:"'Noto Serif JP',serif", fontSize:"clamp(1rem,2vw,1.2rem)",
          fontWeight:"600", lineHeight:"1.45", letterSpacing:"0.02em",
          color: dark?"rgba(240,225,200,0.92)":"rgba(28,16,6,0.88)",
          margin:"0 0 0.65rem", paddingRight:"2.5rem",
        }}>{post.title}</h2>

        {/* Excerpt */}
        <p style={{
          fontFamily:"'Crimson Pro',serif", fontSize:"0.95rem", lineHeight:"1.7",
          color: dark?"rgba(200,175,145,0.58)":"rgba(80,55,30,0.55)",
          margin:"0 0 1.1rem",
          display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden",
        }}>{post.excerpt}</p>

        {/* Meta row */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", gap:"1rem", fontSize:"0.65rem", letterSpacing:"0.08em",
            fontFamily:"'Noto Serif JP',serif", color: dark?"rgba(200,170,130,0.35)":"rgba(100,70,35,0.38)" }}>
            <span>{fmtDate(post.date)}</span>
            <span>·</span>
            <span>{post.readTime} min</span>
          </div>
          <span style={{ fontSize:"1rem", color: dark?"rgba(200,97,74,0.3)":"rgba(184,64,48,0.25)", transition:"all 0.2s",
            transform: h?"translateX(0)":"translateX(-4px)", display:"inline-block" }}>→</span>
        </div>
      </div>
    </article>
  );
}

// ── Post Detail ───────────────────────────────────────────────────────────────
function PostDetail({ post, onBack, onTagClick, onEdit, onDelete, dark }) {
  const ac = dark ? "#c8614a" : "#b84030";
  const fg = dark ? "rgba(240,225,200,0.9)" : "rgba(28,16,6,0.88)";
  const muted = dark ? "rgba(200,170,130,0.45)" : "rgba(100,70,35,0.45)";
  const border = dark ? "rgba(200,170,130,0.12)" : "rgba(100,60,30,0.12)";

  return (
    <div style={{ maxWidth:"700px", margin:"0 auto", animation:"rise 0.4s ease" }}>
      <button onClick={onBack} style={{
        fontFamily:"'Noto Serif JP',serif", fontSize:"0.7rem", letterSpacing:"0.12em",
        color:muted, background:"none", border:`1px solid ${border}`,
        cursor:"pointer", padding:"0.4rem 1rem", marginBottom:"2.5rem",
        transition:"all 0.2s", borderRadius:"1px",
      }}
        onMouseEnter={e=>{e.currentTarget.style.color=ac;e.currentTarget.style.borderColor=ac;}}
        onMouseLeave={e=>{e.currentTarget.style.color=muted;e.currentTarget.style.borderColor=border;}}
      >← 戻る · back</button>

      {/* Hero panel */}
      <div style={{
        padding:"2.5rem", marginBottom:"2.5rem", borderRadius:"2px",
        border:`1px solid ${border}`,
        background: dark ? "rgba(255,255,255,0.03)" : "rgba(255,252,246,0.9)",
        boxShadow: dark?"0 4px 32px rgba(0,0,0,0.4)":"0 4px 32px rgba(80,40,10,0.08)",
        position:"relative", overflow:"hidden",
      }}>
        {/* Top accent */}
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"3px", background:`linear-gradient(90deg, ${ac}, transparent)` }}/>
        {/* Large background mon */}
        <div style={{ position:"absolute", top:"1.5rem", right:"2rem", opacity:0.07 }}>
          <MonCrest size={90} color={dark?"#e8c070":"#8b4020"} />
        </div>
        {/* Corner ornaments */}
        {[{t:"1rem",l:"1rem",r:0,b:0},{t:"1rem",r:"1rem",l:0,b:0},{b:"1rem",l:"1rem",t:0,r:0},{b:"1rem",r:"1rem",t:0,l:0}].map((pos,i)=>(
          <div key={i} style={{ position:"absolute", ...pos,
            transform:`rotate(${i*90}deg)`, opacity:0.35 }}>
            <CornerOrn color={ac} />
          </div>
        ))}
        <div style={{ display:"flex", gap:"0.4rem", flexWrap:"wrap", marginBottom:"1rem" }}>
          {post.tags.map(t=><Tag key={t} label={t} dark={dark} onClick={()=>{onTagClick(t);onBack();}} />)}
        </div>
        <h1 style={{
          fontFamily:"'Noto Serif JP',serif", fontSize:"clamp(1.6rem,3.5vw,2.3rem)",
          fontWeight:"700", lineHeight:"1.25", color:fg,
          letterSpacing:"0.01em", marginBottom:"1.25rem", paddingRight:"5rem",
        }}>{post.title}</h1>
        <div style={{ display:"flex", gap:"1.25rem", fontSize:"0.68rem", letterSpacing:"0.08em",
          fontFamily:"'Noto Serif JP',serif", color:muted }}>
          <span>{post.author}</span><span style={{ opacity:0.4 }}>·</span>
          <span>{fmtDate(post.date)}</span><span style={{ opacity:0.4 }}>·</span>
          <span>{post.readTime} min read</span>
        </div>
      </div>

      <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />

      {/* Action panel */}
      <div style={{
        marginTop:"3rem", padding:"1.5rem 2rem", borderRadius:"2px",
        border:`1px solid ${border}`,
        background: dark?"rgba(255,255,255,0.02)":"rgba(255,252,246,0.7)",
        display:"flex", gap:"0.75rem", alignItems:"center",
      }}>
        <MonCrest size={20} color={dark?"rgba(200,170,130,0.3)":"rgba(100,70,35,0.3)"} />
        <div style={{ flex:1 }} />
        {[
          { label:"編集 · edit", ac:false, fn:onEdit },
          { label:"削除 · delete", ac:true,  fn:onDelete },
        ].map(({label,ac:isDelete,fn})=>(
          <button key={label} onClick={fn} style={{
            fontFamily:"'Noto Serif JP',serif", fontSize:"0.68rem", letterSpacing:"0.1em",
            padding:"0.45rem 1.25rem", borderRadius:"1px", cursor:"pointer", transition:"all 0.2s",
            border: isDelete ? `1px solid rgba(160,60,60,0.25)` : `1px solid ${border}`,
            background:"transparent",
            color: isDelete ? "rgba(180,80,70,0.6)" : muted,
          }}
            onMouseEnter={e=>{e.currentTarget.style.background=isDelete?"rgba(160,60,60,0.1)":"rgba(200,97,74,0.08)";e.currentTarget.style.borderColor=isDelete?"rgba(180,80,70,0.5)":ac;e.currentTarget.style.color=isDelete?"rgba(200,80,70,0.9)":ac;}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor=isDelete?"rgba(160,60,60,0.25)":border;e.currentTarget.style.color=isDelete?"rgba(180,80,70,0.6)":muted;}}
          >{label}</button>
        ))}
      </div>
    </div>
  );
}

// ── Editor ────────────────────────────────────────────────────────────────────
function Editor({ onSave, onClose, editPost, dark }) {
  const [title,    setTitle]    = useState(editPost?.title||"");
  const [content,  setContent]  = useState(editPost?.content||"");
  const [tagsInput,setTagsInput]= useState(editPost?.tags.join(", ")||"");
  const [excerpt,  setExcerpt]  = useState(editPost?.excerpt||"");
  const [preview,  setPreview]  = useState(false);

  const ac = dark ? "#c8614a" : "#b84030";
  const fg = dark ? "rgba(240,225,200,0.9)" : "rgba(28,16,6,0.88)";
  const border = dark ? "rgba(200,170,130,0.14)" : "rgba(100,60,30,0.14)";
  const panelBg = dark ? "rgba(255,255,255,0.03)" : "rgba(255,252,246,0.88)";

  const F = {
    width:"100%", background:"transparent",
    border:"none", borderBottom:`1px solid ${border}`,
    color:fg, fontFamily:"'Crimson Pro',serif",
    fontSize:"1rem", padding:"0.6rem 0.5rem",
    outline:"none", transition:"border-color 0.2s", boxSizing:"border-box",
  };
  const L = {
    display:"block", fontFamily:"'Noto Serif JP',serif", fontSize:"0.6rem",
    letterSpacing:"0.16em", color: dark?"rgba(200,170,130,0.4)":"rgba(100,70,35,0.4)",
    marginBottom:"0.35rem", textTransform:"uppercase",
  };

  function save() {
    if (!title.trim()||!content.trim()) return;
    onSave({ id:editPost?.id||uid(), title:title.trim(), slug:slugify(title),
      excerpt: excerpt.trim()||content.replace(/#.+\n/,"").trim().slice(0,130)+"…",
      content, tags:tagsInput.split(",").map(t=>t.trim()).filter(Boolean),
      author:"Saad Siddiqui", date:editPost?.date||new Date().toISOString().slice(0,10),
      readTime:Math.max(1,Math.ceil(content.split(/\s+/).length/200))+"",
      mon:["✦","◈","❋","⬡"][Math.floor(Math.random()*4)] });
  }

  return (
    <div style={{ maxWidth:"760px", margin:"0 auto", animation:"rise 0.4s ease" }}>
      {/* Header panel */}
      <div style={{ padding:"1.75rem 2rem", marginBottom:"1.75rem", border:`1px solid ${border}`,
        background:panelBg, borderRadius:"2px", position:"relative", overflow:"hidden",
        boxShadow: dark?"0 4px 32px rgba(0,0,0,0.35)":"0 4px 24px rgba(80,40,10,0.07)" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"3px", background:`linear-gradient(90deg, ${ac}, transparent)` }}/>
        <div style={{ position:"absolute", top:"1rem", right:"1.5rem", opacity:0.08 }}>
          <MonCrest size={60} color={ac} />
        </div>
        <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between", flexWrap:"wrap", gap:"0.75rem" }}>
          <div>
            <div style={{ fontSize:"0.58rem", letterSpacing:"0.2em", color: dark?"rgba(200,170,130,0.35)":"rgba(100,70,35,0.35)", textTransform:"uppercase", marginBottom:"0.3rem" }}>
              {editPost?"編集 · editing":"新規 · new post"}
            </div>
            <h2 style={{ fontFamily:"'Noto Serif JP',serif", fontSize:"1.5rem", fontWeight:"700", color:fg, letterSpacing:"0.02em" }}>
              {editPost ? "Edit Post" : "New Post"}
            </h2>
          </div>
          <div style={{ display:"flex", gap:"0.5rem" }}>
            {[
              { l: preview?"書く · write":"見る · preview", primary:false, disabled:false, fn:()=>setPreview(p=>!p) },
              { l:"戻る · cancel",   primary:false, disabled:false, fn:onClose },
              { l:"保存 · save",     primary:true,  disabled:!title.trim()||!content.trim(), fn:save },
            ].map(({l,primary,disabled,fn})=>(
              <button key={l} onClick={fn} disabled={disabled} style={{
                fontFamily:"'Noto Serif JP',serif", fontSize:"0.65rem", letterSpacing:"0.1em",
                padding:"0.45rem 1rem", cursor:disabled?"not-allowed":"pointer", borderRadius:"1px",
                border: primary ? `1px solid ${ac}` : `1px solid ${border}`,
                background: primary ? (dark?"rgba(200,97,74,0.18)":"rgba(184,64,48,0.09)") : "transparent",
                color: primary ? ac : (dark?"rgba(200,170,130,0.55)":"rgba(100,70,35,0.55)"),
                opacity:disabled?0.35:1, transition:"all 0.2s",
              }}
                onMouseEnter={e=>{if(!disabled){e.currentTarget.style.background=primary?"rgba(200,97,74,0.28)":"rgba(200,97,74,0.07)";e.currentTarget.style.borderColor=ac;e.currentTarget.style.color=ac;}}}
                onMouseLeave={e=>{if(!disabled){e.currentTarget.style.background=primary?(dark?"rgba(200,97,74,0.18)":"rgba(184,64,48,0.09)"):"transparent";e.currentTarget.style.borderColor=primary?ac:border;e.currentTarget.style.color=primary?ac:(dark?"rgba(200,170,130,0.55)":"rgba(100,70,35,0.55)");}}}
              >{l}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Form panel */}
      {!preview ? (
        <div style={{ padding:"2rem", border:`1px solid ${border}`, background:panelBg, borderRadius:"2px",
          boxShadow: dark?"0 4px 32px rgba(0,0,0,0.3)":"0 4px 24px rgba(80,40,10,0.06)" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:"1.6rem" }}>
            {[
              { l:"題名 · Title", v:title, s:setTitle, ph:"記事のタイトル…", big:true },
              { l:"概要 · Excerpt", v:excerpt, s:setExcerpt, ph:"Short description…" },
              { l:"タグ · Tags", v:tagsInput, s:setTagsInput, ph:"React, CSS, Architecture" },
            ].map(({l,v,s,ph,big})=>(
              <div key={l}>
                <label style={L}>{l}</label>
                <input value={v} onChange={e=>s(e.target.value)} style={{
                  ...F, fontSize:big?"1.25rem":"1rem",
                  fontFamily:big?"'Noto Serif JP',serif":"'Crimson Pro',serif",
                  color:big?fg:undefined,
                }} placeholder={ph}
                  onFocus={e=>e.target.style.borderColor=ac}
                  onBlur={e=>e.target.style.borderColor=border}
                />
              </div>
            ))}
            <div>
              <label style={L}>本文 · Content — Markdown</label>
              <textarea value={content} onChange={e=>setContent(e.target.value)} style={{
                ...F, minHeight:"340px", resize:"vertical", lineHeight:"1.75",
                fontFamily:"'Crimson Pro',serif", fontSize:"0.97rem", padding:"0.75rem 0.5rem",
                borderBottom:`1px solid ${border}`,
              }} placeholder={"# タイトル\n\nWrite your post in Markdown…"}
                onFocus={e=>e.target.style.borderColor=ac}
                onBlur={e=>e.target.style.borderColor=border}
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding:"2rem", border:`1px solid ${border}`, background:panelBg, borderRadius:"2px" }}>
          <div style={{ display:"flex", gap:"0.4rem", flexWrap:"wrap", marginBottom:"0.9rem" }}>
            {tagsInput.split(",").filter(Boolean).map(t=><Tag key={t} label={t.trim()} dark={dark} />)}
          </div>
          <h1 style={{ fontFamily:"'Noto Serif JP',serif", fontSize:"2rem", fontWeight:"700", color:fg, marginBottom:"1.5rem" }}>
            {title||"無題 · Untitled"}
          </h1>
          <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
        </div>
      )}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function BlogCMS() {
  const [dark, setDark] = useState(false);
  const [posts, setPosts] = useState(SEED);
  const [view,  setView]  = useState("list");
  const [activePost, setActivePost] = useState(null);
  const [editPost,   setEditPost]   = useState(null);
  const [activeTag,  setActiveTag]  = useState(null);
  const [search, setSearch] = useState("");

  const allTags = getAllTags(posts);
  const filtered = posts.filter(p => {
    const tm = !activeTag || p.tags.includes(activeTag);
    const q = search.toLowerCase();
    const sm = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some(t=>t.toLowerCase().includes(q));
    return tm && sm;
  });

  function openPost(p)     { setActivePost(p); setView("detail"); }
  function openEditor(p=null) { setEditPost(p); setView("editor"); }
  function handleSave(post) {
    setPosts(prev=>{const i=prev.findIndex(x=>x.id===post.id);if(i>=0){const n=[...prev];n[i]=post;return n;}return [post,...prev];});
    setView("list");
  }
  function handleDelete(id){ setPosts(prev=>prev.filter(p=>p.id!==id)); setView("list"); }

  // Theme tokens
  const bg     = dark ? "#16100a" : "#f5f0e6";
  const fg     = dark ? "rgba(240,225,200,0.9)" : "rgba(28,16,6,0.88)";
  const muted  = dark ? "rgba(200,170,130,0.45)" : "rgba(100,70,35,0.45)";
  const border = dark ? "rgba(200,170,130,0.12)" : "rgba(100,60,30,0.12)";
  const sidebarBg = dark ? "rgba(12,8,4,0.92)" : "rgba(242,235,220,0.92)";
  const headerBg  = dark ? "rgba(16,10,4,0.88)" : "rgba(245,240,230,0.88)";
  const ac     = dark ? "#c8614a" : "#b84030";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;500;600;700&family=Crimson+Pro:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html,body,#root{height:100%;width:100%;}
        @keyframes rise{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}
        .prose{font-family:'Crimson Pro',serif;font-size:1.1rem;line-height:1.9;color:${dark?"rgba(215,195,165,0.82)":"rgba(35,20,8,0.76)"};}
        .prose h1{font-family:'Noto Serif JP',serif;font-size:1.75rem;font-weight:700;margin:2.25rem 0 0.9rem;color:${fg};}
        .prose h2{font-family:'Noto Serif JP',serif;font-size:1.3rem;font-weight:600;margin:2rem 0 0.7rem;color:${fg};}
        .prose h3{font-family:'Noto Serif JP',serif;font-size:1.1rem;font-weight:600;margin:1.75rem 0 0.6rem;color:${fg};}
        .prose p{margin:0 0 1.2rem;}
        .prose ul{padding-left:1.5rem;margin:0 0 1.2rem;}
        .prose li{margin-bottom:0.4rem;}
        .prose code{font-family:'Courier New',monospace;font-size:0.82rem;background:${dark?"rgba(200,97,74,0.1)":"rgba(184,64,48,0.07)"};border:1px solid ${dark?"rgba(200,97,74,0.2)":"rgba(184,64,48,0.15)"};padding:2px 6px;}
        .prose pre{background:${dark?"rgba(0,0,0,0.35)":"rgba(100,60,30,0.05)"};border:1px solid ${border};padding:1.25rem;overflow-x:auto;margin:1.5rem 0;}
        .prose blockquote{border-left:2px solid ${ac};padding:0.4rem 0 0.4rem 1.25rem;color:${muted};font-style:italic;margin:1.5rem 0;}
        .prose hr{border:none;border-top:1px solid ${border};margin:2rem 0;}
        .prose a{color:${ac};}
        .prose strong{font-weight:600;color:${fg};}
        input::placeholder,textarea::placeholder{color:${muted};opacity:1;}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:${dark?"rgba(200,170,130,0.15)":"rgba(100,70,35,0.18)"};}
      `}</style>

      {/* Page bg */}
      <div style={{ position:"fixed", inset:0, background:bg, zIndex:-2 }}/>
      <SeigahaBg dark={dark} />
      {/* Warm radial glow */}
      <div style={{ position:"fixed", inset:0, zIndex:-1, pointerEvents:"none",
        background: dark
          ? "radial-gradient(ellipse 70% 60% at 30% 20%, rgba(160,60,20,0.08) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(100,40,10,0.06) 0%, transparent 70%)"
          : "radial-gradient(ellipse 70% 60% at 30% 20%, rgba(220,170,100,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(200,140,80,0.12) 0%, transparent 70%)",
      }}/>

      <div style={{ display:"flex", width:"100vw", height:"100vh", fontFamily:"'Noto Serif JP',serif", overflow:"hidden", position:"relative", zIndex:1 }}>

        {/* ══ SIDEBAR ══════════════════════════════════ */}
        <aside style={{
          width:"230px", flexShrink:0,
          background:sidebarBg, backdropFilter:"blur(16px)",
          borderRight:`1px solid ${border}`,
          display:"flex", flexDirection:"column",
          overflowY:"auto", overflowX:"hidden",
        }}>
          <div style={{ padding:"2rem 1.6rem", display:"flex", flexDirection:"column", height:"100%", minWidth:"230px" }}>

            {/* Brand */}
            <div onClick={()=>{setView("list");setActivePost(null);setActiveTag(null);setSearch("");}}
              style={{ cursor:"pointer", marginBottom:"2.5rem", paddingBottom:"1.75rem", borderBottom:`1px solid ${border}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:"0.7rem", marginBottom:"0.5rem" }}>
                <MonCrest size={24} color={ac} opacity={0.7} />
                <div style={{ fontSize:"0.56rem", letterSpacing:"0.2em", color:muted, textTransform:"uppercase" }}>文章 · bunshō</div>
              </div>
              <div style={{ fontFamily:"'Noto Serif JP',serif", fontSize:"1.35rem", fontWeight:"700", color:fg, letterSpacing:"0.04em", lineHeight:1.2 }}>
                The Digest
              </div>
              <div style={{ fontFamily:"'Crimson Pro',serif", fontSize:"0.78rem", fontStyle:"italic", color:muted, marginTop:"2px" }}>
                Content Studio
              </div>
            </div>

            {/* Nav */}
            <nav style={{ display:"flex", flexDirection:"column", gap:"2px", marginBottom:"2rem" }}>
              {[
                { jp:"全記事", en:"All Posts", fn:()=>{setView("list");setActiveTag(null);setSearch(""); }},
                { jp:"新規作成", en:"New Post", fn:()=>openEditor() },
              ].map(({jp,en,fn})=>(
                <button key={en} onClick={fn} style={{
                  display:"flex", alignItems:"center", justifyContent:"space-between",
                  width:"100%", background:"none", border:"none", cursor:"pointer", textAlign:"left",
                  padding:"0.6rem 0.75rem", borderRadius:"2px", transition:"all 0.2s",
                }}
                  onMouseEnter={e=>{e.currentTarget.style.background=dark?"rgba(200,97,74,0.1)":"rgba(184,64,48,0.07)";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="none";}}
                >
                  <span style={{ fontFamily:"'Noto Serif JP',serif", fontSize:"0.82rem", fontWeight:"500", color:fg }}>{jp}</span>
                  <span style={{ fontFamily:"'Crimson Pro',serif", fontSize:"0.68rem", fontStyle:"italic", color:muted }}>{en}</span>
                </button>
              ))}
            </nav>

            {/* Divider ornament */}
            <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"1.25rem" }}>
              <div style={{ flex:1, height:"1px", background:border }}/>
              <MonCrest size={14} color={dark?"rgba(200,170,130,0.3)":"rgba(100,70,35,0.3)"} />
              <div style={{ flex:1, height:"1px", background:border }}/>
            </div>

            {/* Tags */}
            <div style={{ flex:1 }}>
              <div style={{ fontSize:"0.56rem", letterSpacing:"0.2em", color:muted, textTransform:"uppercase", marginBottom:"0.85rem" }}>
                分類 · tags
              </div>
              {allTags.map(tag=>(
                <button key={tag} onClick={()=>{setActiveTag(activeTag===tag?null:tag);setView("list");}} style={{
                  display:"flex", alignItems:"center", justifyContent:"space-between",
                  width:"100%", background:"none", border:"none", cursor:"pointer",
                  padding:"0.45rem 0.75rem", borderRadius:"2px",
                  fontFamily:"'Noto Serif JP',serif", fontSize:"0.74rem",
                  color: activeTag===tag ? ac : muted,
                  fontWeight: activeTag===tag ? "600" : "400",
                  transition:"all 0.2s",
                }}
                  onMouseEnter={e=>{if(activeTag!==tag){e.currentTarget.style.background=dark?"rgba(200,97,74,0.08)":"rgba(184,64,48,0.06)";e.currentTarget.style.color=fg;}}}
                  onMouseLeave={e=>{if(activeTag!==tag){e.currentTarget.style.background="none";e.currentTarget.style.color=muted;}}}
                >
                  <span>{tag}</span>
                  <span style={{ fontSize:"0.6rem", opacity:0.45, fontFamily:"'Crimson Pro',serif" }}>
                    {posts.filter(p=>p.tags.includes(tag)).length}
                  </span>
                </button>
              ))}
            </div>

            {/* Footer */}
            <div style={{ marginTop:"auto", paddingTop:"1.5rem", borderTop:`1px solid ${border}` }}>
              {/* Dark mode toggle */}
              <button onClick={()=>setDark(d=>!d)} style={{
                width:"100%", display:"flex", alignItems:"center", justifyContent:"space-between",
                fontFamily:"'Noto Serif JP',serif", fontSize:"0.68rem", letterSpacing:"0.08em",
                padding:"0.6rem 0.75rem", borderRadius:"2px",
                border:`1px solid ${border}`, background:"transparent", color:muted,
                cursor:"pointer", transition:"all 0.2s", marginBottom:"1rem",
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=ac;e.currentTarget.style.color=ac;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=border;e.currentTarget.style.color=muted;}}
              >
                <span>{dark ? "昼 · Light Mode" : "夜 · Dark Mode"}</span>
                <span style={{ fontSize:"0.9rem" }}>{dark ? "☀" : "☾"}</span>
              </button>
              <div style={{ fontFamily:"'Crimson Pro',serif", fontStyle:"italic", fontSize:"0.72rem", color:muted, textAlign:"center" }}>
                {posts.length} entries published
              </div>
            </div>
          </div>
        </aside>

        {/* ══ MAIN ════════════════════════════════════ */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0, overflow:"hidden" }}>

          {/* Header */}
          <header style={{
            height:"54px", flexShrink:0,
            display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"0 2.5rem", borderBottom:`1px solid ${border}`,
            background:headerBg, backdropFilter:"blur(12px)",
          }}>
            {/* Breadcrumb */}
            <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", fontSize:"0.68rem",
              letterSpacing:"0.09em", fontFamily:"'Noto Serif JP',serif", color:muted }}>
              <span style={{ color:ac }}>文章</span>
              {view!=="list" && (
                <><span style={{ opacity:0.35 }}>—</span>
                <span style={{ color:fg, maxWidth:"280px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {view==="detail" ? activePost?.title : "新規作成"}
                </span></>
              )}
            </div>
            {/* Right */}
            <div style={{ display:"flex", alignItems:"center", gap:"1.25rem" }}>
              {view==="list" && (
                <input value={search} onChange={e=>setSearch(e.target.value)}
                  placeholder="検索 · search…"
                  style={{
                    background:"transparent", border:"none", borderBottom:`1px solid ${border}`,
                    color:fg, fontFamily:"'Noto Serif JP',serif", fontSize:"0.72rem",
                    letterSpacing:"0.06em", padding:"0.28rem 0.4rem",
                    outline:"none", width:"175px", transition:"border-color 0.2s",
                  }}
                  onFocus={e=>e.target.style.borderColor=ac}
                  onBlur={e=>e.target.style.borderColor=border}
                />
              )}
              <button onClick={()=>openEditor()} style={{
                fontFamily:"'Noto Serif JP',serif", fontSize:"0.68rem", letterSpacing:"0.12em",
                padding:"0.4rem 1.1rem", border:`1px solid ${ac}`,
                background: dark?"rgba(200,97,74,0.14)":"rgba(184,64,48,0.08)",
                color:ac, cursor:"pointer", transition:"all 0.2s", borderRadius:"1px",
              }}
                onMouseEnter={e=>{e.currentTarget.style.background=dark?"rgba(200,97,74,0.25)":"rgba(184,64,48,0.16)";}}
                onMouseLeave={e=>{e.currentTarget.style.background=dark?"rgba(200,97,74,0.14)":"rgba(184,64,48,0.08)";}}
              >新規 · new post</button>
            </div>
          </header>

          {/* Content */}
          <main style={{ flex:1, overflowY:"auto", padding:"3rem 2.5rem" }}>

            {/* LIST */}
            {view==="list" && (
              <div style={{ maxWidth:"860px", animation:"rise 0.4s ease" }}>
                {/* Page header panel */}
                <div style={{
                  padding:"2rem 2.5rem", marginBottom:"2rem", borderRadius:"2px",
                  border:`1px solid ${border}`,
                  background: dark?"rgba(255,255,255,0.025)":"rgba(255,252,246,0.85)",
                  boxShadow: dark?"0 4px 32px rgba(0,0,0,0.3)":"0 4px 24px rgba(80,40,10,0.07)",
                  position:"relative", overflow:"hidden",
                }}>
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:"3px", background:`linear-gradient(90deg, ${ac}, transparent)` }}/>
                  {/* Corner ornaments */}
                  {[{t:"0.85rem",l:"0.85rem"},{t:"0.85rem",r:"0.85rem"},{b:"0.85rem",l:"0.85rem"},{b:"0.85rem",r:"0.85rem"}].map((pos,i)=>(
                    <div key={i} style={{ position:"absolute", ...pos, transform:`rotate(${i*90}deg)`, opacity:0.3 }}>
                      <CornerOrn color={ac} />
                    </div>
                  ))}
                  <div style={{ position:"absolute", right:"2rem", top:"50%", transform:"translateY(-50%)", opacity:0.07 }}>
                    <MonCrest size={80} color={dark?"#e8c070":"#8b4020"} />
                  </div>
                  <div style={{ fontSize:"0.58rem", letterSpacing:"0.2em", color:muted, textTransform:"uppercase", marginBottom:"0.5rem" }}>
                    {activeTag ? "分類 · tagged" : "全記事 · all entries"}
                  </div>
                  <h1 style={{ fontFamily:"'Noto Serif JP',serif", fontSize:"clamp(1.6rem,3vw,2.1rem)",
                    fontWeight:"700", color:fg, letterSpacing:"0.03em", lineHeight:1.2, marginBottom:"0.5rem" }}>
                    {activeTag || "The Digest"}
                  </h1>
                  <div style={{ fontFamily:"'Crimson Pro',serif", fontStyle:"italic", fontSize:"0.82rem", color:muted }}>
                    {filtered.length} {filtered.length===1?"entry":"entries"}{activeTag?` tagged "${activeTag}"`:""}
                  </div>
                  {/* Tag filter */}
                  <div style={{ display:"flex", gap:"0.4rem", flexWrap:"wrap", marginTop:"1.25rem" }}>
                    <Tag label="すべて · all" active={!activeTag} onClick={()=>setActiveTag(null)} dark={dark} />
                    {allTags.map(t=><Tag key={t} label={t} active={activeTag===t} onClick={()=>setActiveTag(activeTag===t?null:t)} dark={dark} />)}
                  </div>
                </div>

                {/* Cards grid */}
                {filtered.length===0 ? (
                  <div style={{ textAlign:"center", paddingTop:"5rem", color:muted }}>
                    <MonCrest size={40} color={dark?"rgba(200,170,130,0.2)":"rgba(100,70,35,0.2)"} />
                    <div style={{ fontFamily:"'Crimson Pro',serif", fontStyle:"italic", fontSize:"1.1rem", marginTop:"1rem" }}>
                      記事が見つかりません…
                    </div>
                    <div style={{ fontSize:"0.75rem", letterSpacing:"0.08em", marginTop:"0.3rem", opacity:0.6 }}>no entries found</div>
                  </div>
                ) : (
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))", gap:"1.1rem" }}>
                    {filtered.map((p,i)=><PostCard key={p.id} post={p} onClick={()=>openPost(p)} index={i} dark={dark} />)}
                  </div>
                )}
              </div>
            )}

            {/* DETAIL */}
            {view==="detail" && activePost && (
              <PostDetail post={activePost}
                onBack={()=>setView("list")}
                onTagClick={t=>setActiveTag(t)}
                onEdit={()=>openEditor(activePost)}
                onDelete={()=>handleDelete(activePost.id)}
                dark={dark} />
            )}

            {/* EDITOR */}
            {view==="editor" && (
              <Editor editPost={editPost} onSave={handleSave} onClose={()=>setView("list")} dark={dark} />
            )}
          </main>
        </div>
      </div>
    </>
  );
}