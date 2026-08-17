import { useState, useEffect, useRef } from 'react'

/* ── Palette constants ──────────────────────────────────────────── */
const E  = '#0057ff'
const EG = 'rgba(0,87,255,0.28)'
const ED = 'rgba(0,87,255,0.10)'
const V  = '#04040a'
const DF = "'Bricolage Grotesque', sans-serif"
const MF = "'DM Mono', monospace"

/* ══════════════════════════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════════════════════════ */

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, visible }
}

function useCounter(target: number, active: boolean, duration = 1800) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let n = 0
    const step = target / (duration / 16)
    const id = setInterval(() => { n += step; if (n >= target) { setVal(target); clearInterval(id) } else setVal(Math.floor(n)) }, 16)
    return () => clearInterval(id)
  }, [target, active, duration])
  return val
}

/* ══════════════════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════════════════ */

const ROTATING_WORDS = ['Moves Markets', 'Builds Brands', 'Drives Revenue', 'Converts Leads', 'Defines Leaders']

const CLIENTS = ['Stripe','Notion','Vercel','Linear','Figma','Loom','Intercom','Shopify','Webflow','Framer','HubSpot','Canva']

const SERVICES = [
  { n:'01', icon:'◈', color:'#0057ff', title:'Brand Identity',       desc:'Logos, visual systems & brand guidelines that command your market position from day one.' },
  { n:'02', icon:'◉', color:'#7c3aed', title:'Graphic Design',       desc:'Print, digital & motion graphics crafted with precision — every asset tells your story.' },
  { n:'03', icon:'⬡', color:'#0891b2', title:'Web Design & Dev',     desc:'Pixel-perfect websites built on React/Next.js — fast, SEO-optimised, conversion-tuned.' },
  { n:'04', icon:'◫', color:'#059669', title:'UI/UX Design',         desc:'Research-backed interfaces from wireframe to prototype. Users stay, engage, and convert.' },
  { n:'05', icon:'◍', color:'#d97706', title:'Digital Marketing',    desc:'Full-funnel campaigns — SEO, social, email, PPC — engineered for compounding returns.' },
  { n:'06', icon:'◬', color:'#dc2626', title:'SEO & Content',        desc:'Technical SEO, content strategy and link-building that rank you above every competitor.' },
  { n:'07', icon:'◆', color:'#7c3aed', title:'Social Media Mktg',   desc:'Platform-native content, community management and paid social across all major channels.' },
  { n:'08', icon:'◇', color:'#0057ff', title:'PPC & Paid Ads',       desc:'Google Ads, Meta Ads, LinkedIn — ROI-focused campaigns managed by certified specialists.' },
  { n:'09', icon:'◐', color:'#0891b2', title:'E-commerce Solutions', desc:'Shopify, WooCommerce & custom stores built for maximum conversion and lifetime value.' },
  { n:'10', icon:'◑', color:'#059669', title:'Mobile App Design',    desc:'iOS & Android UI/UX design with intuitive flows, brand consistency, and app-store polish.' },
  { n:'11', icon:'◒', color:'#d97706', title:'Video & Motion',       desc:'Brand films, animated logos, explainer videos and social reels that stop the scroll.' },
  { n:'12', icon:'◓', color:'#dc2626', title:'CRO & Analytics',      desc:'A/B testing, heatmaps, funnel analysis — we turn your existing traffic into more revenue.' },
]

const TECHNOLOGIES = [
  {
    cat: 'Design & Creative',
    color: '#7c3aed',
    tools: ['Figma','Adobe XD','Photoshop','Illustrator','After Effects','Premiere Pro','Blender','Spline'],
  },
  {
    cat: 'Web Technologies',
    color: '#0057ff',
    tools: ['React.js','Next.js','TypeScript','Tailwind CSS','Node.js','Webflow','WordPress','Framer'],
  },
  {
    cat: 'Marketing Platforms',
    color: '#d97706',
    tools: ['Google Ads','Meta Ads','LinkedIn Ads','HubSpot','Mailchimp','SEMrush','Ahrefs','Klaviyo'],
  },
  {
    cat: 'Analytics & CRO',
    color: '#059669',
    tools: ['GA4','Hotjar','Mixpanel','Microsoft Clarity','Optimizely','VWO','Tag Manager','Looker Studio'],
  },
]

const PORTFOLIO = [
  { title:'Luminary Finance',   cat:'Brand Identity',    img:'photo-1559526324-4b87b5e36e44', wide:true  },
  { title:'Novu Health',        cat:'UI/UX Design',      img:'photo-1526628953301-3cd8f5dc6f64', wide:false },
  { title:'ArcFlow SaaS',       cat:'Web Design & Dev',  img:'photo-1551650975-87deedd944c3', wide:false },
  { title:'Verdant Studio',     cat:'Brand Identity',    img:'photo-1542744173-8e7e53415bb0', wide:false },
  { title:'Apex Ventures',      cat:'Digital Marketing', img:'photo-1504868584819-f8e8b4b6d7e3', wide:true  },
]

const COMPARISON_ROWS = [
  { feature:'Senior-led creative team',      shaa:true,  agency:'Varies', freelancer:false },
  { feature:'Strategy before aesthetics',    shaa:true,  agency:false,     freelancer:false },
  { feature:'Full digital service suite',    shaa:true,  agency:true,      freelancer:false },
  { feature:'Direct client communication',   shaa:true,  agency:false,     freelancer:true  },
  { feature:'Measurable ROI reporting',      shaa:true,  agency:'Rarely',  freelancer:false },
  { feature:'Agile, fast turnaround',        shaa:true,  agency:false,     freelancer:true  },
  { feature:'Premium design quality',        shaa:true,  agency:true,      freelancer:'Varies' },
  { feature:'Competitive pricing',           shaa:true,  agency:false,     freelancer:true  },
  { feature:'Brand + Tech combined',         shaa:true,  agency:'Rarely',  freelancer:false },
  { feature:'Dedicated account manager',     shaa:true,  agency:true,      freelancer:false },
]

const CASE_STUDIES = [
  {
    client:'Luminary Finance', service:'Brand Identity · Web Design · SEO',
    result:'+340%', resultLabel:'organic traffic in 90 days',
    img:'photo-1559526324-4b87b5e36e44',
    desc:'Full rebrand + digital transformation that positioned Luminary as the leading fintech voice in APAC — generating $2.4M in new pipeline within Q1.',
  },
  {
    client:'Novu Health', service:'UI/UX Design · CRO · Analytics',
    result:'2.8×', resultLabel:'conversion rate increase',
    img:'photo-1526628953301-3cd8f5dc6f64',
    desc:'Redesigning the patient onboarding flow cut drop-off by 67% and doubled paid subscriptions within 6 weeks of launch.',
  },
]

const STATS = [
  { n:180, suffix:'+',    prefix:'',  label:'Projects Delivered' },
  { n:94,  suffix:'%',    prefix:'',  label:'Client Retention Rate' },
  { n:48,  suffix:'M',    prefix:'$', label:'Client Revenue Influenced' },
  { n:12,  suffix:'+',    prefix:'',  label:'Service Specialisations' },
]

const INDUSTRIES = [
  { icon:'🏦', name:'FinTech & Finance',         desc:'Banks, crypto, investment platforms' },
  { icon:'🏥', name:'Health & Wellness',          desc:'Clinics, telehealth, fitness brands' },
  { icon:'🛒', name:'E-commerce & Retail',        desc:'DTC brands, marketplaces, stores' },
  { icon:'💻', name:'SaaS & Technology',          desc:'B2B software, platforms, APIs' },
  { icon:'🏗️', name:'Real Estate & Property',    desc:'Agencies, proptech, developers' },
  { icon:'🎓', name:'Education & EdTech',         desc:'Universities, e-learning, coaching' },
  { icon:'👗', name:'Fashion & Lifestyle',        desc:'Apparel, beauty, luxury goods' },
  { icon:'⚖️', name:'Legal & Professional',      desc:'Law firms, consultancies, advisory' },
  { icon:'✈️', name:'Travel & Hospitality',      desc:'Hotels, airlines, tour operators' },
  { icon:'🌍', name:'Non-profit & NGO',           desc:'Charities, foundations, impact orgs' },
]

const TESTIMONIALS = [
  { name:'Sarah Chen',    role:'CEO, Luminary Finance',  avatar:'photo-1573497019940-1c28c88b4f3e', text:"Shaa Graphics didn't just design our brand — they architected our market position. The rebrand generated $2.4M in new pipeline within Q1 alone." },
  { name:'Marcus Rivera', role:'CPO, Novu Health',       avatar:'photo-1507003211169-0a1dd7228f2d', text:"The UI/UX overhaul was transformational. Our users now describe the product as 'intuitive' — a word we never heard before Shaa stepped in." },
  { name:'Aisha Okafor',  role:'Founder, Verdant Studio',avatar:'photo-1580489944761-15a19d654956', text:'Working with Shaa Graphics is what I imagine working with Pentagram felt like at their peak — visionary, rigorous, and utterly committed to excellence.' },
  { name:'Jordan Park',   role:'CMO, ArcFlow',           avatar:'photo-1472099645785-5658abf4ff4e', text:'Our SaaS went from "another dashboard" to a design award finalist six months after the engagement. The ROI on creative is impossible to argue with.' },
]

const PRICING = [
  {
    name:'Starter', mo:800, desc:'One dedicated senior designer for focused creative work.',
    features:['Brand logo + visual mark','Color palette & typography system','Social media starter kit','3 stationery designs','2 revision rounds','14-day delivery','Email support'],
    cta:'Start Free Consult', hot:false,
  },
  {
    name:'Studio', mo:2200, desc:'A senior design & marketing team for ambitious companies.',
    features:['Full brand identity system','Website design up to 10 pages','UI/UX audit + full redesign','Motion logo animation','SEO & content strategy','Social media management','Unlimited revisions','Priority Slack access','Monthly performance reports'],
    cta:'Get Started Today', hot:true,
  },
  {
    name:'Enterprise', mo:0, desc:'Ongoing creative & growth partnership at scale.',
    features:['Dedicated design & marketing squad','Monthly creative retainer','Multi-channel ad campaigns','A/B testing + CRO program','Quarterly brand audits','C-suite strategy consultation','Custom analytics dashboard','SLA guarantee & NDA'],
    cta:'Book Strategy Call', hot:false,
  },
]

const AWARDS = [
  { icon:'🏆', title:'Top Creative Agency',        org:'Clutch Global 2025',        desc:'Ranked #1 in West Africa, Top 50 globally' },
  { icon:'🎨', title:'Site of the Day',             org:'Awwwards',                  desc:'Recognised for exceptional web design excellence' },
  { icon:'🔵', title:'Premier Partner',             org:'Google Partner Program',     desc:'Certified across Search, Display & YouTube' },
  { icon:'⭐', title:'5.0 Verified Rating',         org:'180+ Client Reviews',        desc:'Consistently 5-star across Clutch, Upwork & Google' },
]

const PROCESS = [
  { n:'01', title:'Discover',   desc:'Structured workshops, competitive research, audience analysis, and goal-mapping with your leadership team.' },
  { n:'02', title:'Strategize', desc:'Positioning, messaging architecture, visual direction, and a clear creative brief agreed before any pixels move.' },
  { n:'03', title:'Design',     desc:'Senior designers build the vision with rigorous craft — every pixel deliberate, every word intentional.' },
  { n:'04', title:'Refine',     desc:'Collaborative review cycles with fast turnaround until the work is exactly right. Zero compromise.' },
  { n:'05', title:'Launch',     desc:'Seamless handoff with implementation support, asset delivery, and long-term brand consistency guidelines.' },
]

const FAQS = [
  { q:'How long does a typical project take?',          a:'2 weeks for focused brand work, 6–8 weeks for full web + brand, 3+ months for enterprise digital transformation. Exact timelines set at scoping.' },
  { q:'Do you work with early-stage startups?',         a:'Absolutely — some of our most celebrated work started from zero. We offer flexible engagement models for pre-revenue and seed-stage companies.' },
  { q:'How do you compare to Orcaminds, SNM or similar agencies?', a:'We combine senior-level strategic thinking with award-winning craft at every tier. Unlike large agencies, you get direct access to the senior designer and strategist leading your project — not a junior team.' },
  { q:'What makes Shaa Graphics different?',            a:"Three things: strategy-first thinking, senior-led execution, and ROI accountability. We measure success by your business outcomes — not just how things look." },
  { q:'Do you offer ongoing retainers?',                a:'Yes. Retainer clients get priority scheduling, 20% reduced rates, a dedicated team, and monthly performance reviews to keep optimising results.' },
  { q:'Can you work with our existing brand guidelines?',a:'Yes — brand evolution is a speciality. We audit what exists, preserve what works, and precisely elevate what needs to change.' },
  { q:'Do you handle development, not just design?',    a:"Yes. Our Studio and Enterprise tiers include full web development (React, Next.js, WordPress, Webflow) — design and code, seamlessly integrated." },
]

const BLOGS = [
  { title:'The Hidden ROI of Premium Brand Design',             cat:'Branding',    date:'Jul 28, 2026', read:'6 min', img:'photo-1542744173-8e7e53415bb0', excerpt:"Most founders treat branding as cost. The data shows it's the highest-leverage investment a company makes in years 1–3." },
  { title:'2026 UI Trends That Actually Convert',               cat:'UI/UX',        date:'Jul 14, 2026', read:'8 min', img:'photo-1551650975-87deedd944c3', excerpt:'Beyond aesthetics — the interaction patterns and spatial principles redefining product design and driving real revenue.' },
  { title:"How We 3×'d Conversions Without Changing the Product", cat:'Case Study', date:'Jun 30, 2026', read:'10 min',img:'photo-1526628953301-3cd8f5dc6f64', excerpt:'A behind-the-scenes look at how strategic UX changes to one SaaS onboarding flow tripled paid conversions in 45 days.' },
]

/* ══════════════════════════════════════════════════════════════════
   PARTICLE CANVAS
══════════════════════════════════════════════════════════════════ */

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize(); window.addEventListener('resize', resize, { passive: true })
    const N = 55
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6,
    }))
    const mouse = { x: -999, y: -999 }
    const onMouse = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('mousemove', onMouse, { passive: true })
    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < N; i++) {
        const p = particles[i]
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0,87,255,0.55)'; ctx.fill()
        for (let j = i + 1; j < N; j++) {
          const q = particles[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx*dx + dy*dy)
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0,87,255,${0.13*(1-d/130)})`; ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
        const mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = Math.sqrt(mdx*mdx + mdy*mdy)
        if (md < 160) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(0,87,255,${0.28*(1-md/160)})`; ctx.lineWidth = 0.9; ctx.stroke()
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMouse) }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.55 }} />
}

/* ══════════════════════════════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════════════════════════════ */

function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -200, y: -200 })
  const ring  = useRef({ x: -200, y: -200 })
  const rafId = useRef<number>()
  const [hov, setHov]     = useState(false)
  const [click, setClick] = useState(false)

  useEffect(() => {
    const onMove  = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY } }
    const onOver  = (e: MouseEvent) => setHov(!!(e.target as Element).closest('a,button,[data-cursor]'))
    const onDown  = () => setClick(true)
    const onUp    = () => setClick(false)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup',   onUp)
    const tick = () => {
      if (dotRef.current) dotRef.current.style.transform = `translate(${mouse.current.x}px,${mouse.current.y}px) translate(-50%,-50%)`
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1
      if (ringRef.current) ringRef.current.style.transform = `translate(${ring.current.x}px,${ring.current.y}px) translate(-50%,-50%)`
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown); window.removeEventListener('mouseup', onUp)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block" style={{ width: hov?5:8, height: hov?5:8, borderRadius:'50%', background: E, transition:'width .2s,height .2s', willChange:'transform' }} />
      <div ref={ringRef} className="fixed top-0 left-0 pointer-events-none z-[9998] hidden lg:block" style={{ width: hov?46:28, height: hov?46:28, borderRadius:'50%', border:`1.5px solid ${hov?E:'rgba(255,255,255,0.32)'}`, background: click?ED:'transparent', transition:'width .25s,height .25s,border-color .2s,background .15s', willChange:'transform' }} />
    </>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCROLL PROGRESS
══════════════════════════════════════════════════════════════════ */

function ScrollProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const h = () => { const el = document.documentElement; setPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100) }
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]" style={{ background:'rgba(255,255,255,0.04)' }}>
      <div className="h-full transition-none" style={{ width:`${pct}%`, background:`linear-gradient(90deg,${E},#4d9fff)` }} />
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   NAV
══════════════════════════════════════════════════════════════════ */

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 56)
    window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h)
  }, [])
  const links = ['Services','Work','Technologies','Pricing','Blog']
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" style={{ marginTop:2, background: scrolled?'rgba(4,4,10,0.84)':'transparent', backdropFilter: scrolled?'blur(28px) saturate(200%)':'none', WebkitBackdropFilter: scrolled?'blur(28px) saturate(200%)':'none', borderBottom: scrolled?'1px solid rgba(255,255,255,0.055)':'none' }}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ height:72 }}>
        <a href="#" className="flex items-center gap-2.5 no-underline group">
          <div className="relative w-9 h-9 rounded-xl flex items-center justify-center" style={{ background:E }}>
            <span className="text-white font-black text-base" style={{ fontFamily:DF }}>S</span>
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background:'rgba(255,255,255,0.15)' }} />
          </div>
          <span className="text-white font-bold text-[17px] tracking-tight" style={{ fontFamily:DF }}>Shaa Graphics</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g,'')}`} className="text-sm font-medium transition-colors duration-200" style={{ color:'rgba(240,240,248,0.45)', fontFamily:DF }}
              onMouseEnter={e => (e.currentTarget.style.color='rgba(240,240,248,0.95)')} onMouseLeave={e => (e.currentTarget.style.color='rgba(240,240,248,0.45)')}>{l}</a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+2348000000000" className="text-sm font-medium transition-colors" style={{ color:'rgba(240,240,248,0.4)', fontFamily:DF }}
            onMouseEnter={e => (e.currentTarget.style.color='rgba(240,240,248,0.85)')} onMouseLeave={e => (e.currentTarget.style.color='rgba(240,240,248,0.4)')}>
            📞 Call Us
          </a>
          <a href="#contact" className="text-sm font-bold px-5 py-2.5 rounded-full text-white transition-all duration-200 hover:scale-105 hover:brightness-110"
            style={{ background:E, fontFamily:DF, boxShadow:`0 0 24px ${EG}` }}>Start a Project</a>
        </div>
        <button className="md:hidden p-2 flex flex-col gap-[5px]" onClick={() => setOpen(!open)} aria-label="Menu">
          {[0,1,2].map(i => (
            <span key={i} className="block h-[1.5px] bg-white transition-all duration-300" style={{ width: i===1?(open?0:20):20, transform: i===0&&open?'rotate(45deg) translateY(7px)':i===2&&open?'rotate(-45deg) translateY(-7px)':'', opacity: i===1&&open?0:1 }} />
          ))}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pt-2 pb-8 flex flex-col gap-1" style={{ background:'rgba(4,4,10,0.97)', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g,'')}`} className="py-3.5 border-b text-white/60 hover:text-white transition-colors text-base"
              style={{ borderColor:'rgba(255,255,255,0.05)', fontFamily:DF }} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a href="#contact" className="mt-5 py-3.5 rounded-full text-center font-bold text-white text-sm" style={{ background:E, fontFamily:DF }} onClick={() => setOpen(false)}>Start a Project</a>
        </div>
      )}
    </nav>
  )
}

/* ══════════════════════════════════════════════════════════════════
   HERO
══════════════════════════════════════════════════════════════════ */

function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [phase, setPhase]     = useState<'in'|'out'>('in')
  useEffect(() => {
    const id = setInterval(() => {
      setPhase('out')
      setTimeout(() => { setWordIdx(i => (i + 1) % ROTATING_WORDS.length); setPhase('in') }, 320)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ paddingTop:90 }}>
      <ParticleCanvas />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background:`radial-gradient(ellipse 65% 50% at 30% 45%, rgba(0,87,255,0.14) 0%, transparent 65%)` }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-80 pointer-events-none" style={{ background:'radial-gradient(ellipse, rgba(0,87,255,0.09) 0%, transparent 70%)', filter:'blur(40px)', animation:'glow-breathe 4s ease infinite' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage:'linear-gradient(rgba(255,255,255,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.018) 1px,transparent 1px)', backgroundSize:'72px 72px' }} />

      {/* Ghost outline CREATIVE */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none w-full text-center hidden lg:block" style={{ zIndex:0 }}>
        <span className="text-stroke" style={{ fontFamily:DF, fontWeight:800, fontSize:'clamp(80px,15vw,190px)', letterSpacing:'-0.04em', lineHeight:1, whiteSpace:'nowrap' }}>CREATIVE</span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pb-28 pt-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" style={{ zIndex:1 }}>
        {/* Left */}
        <div>
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-medium"
            style={{ border:'1px solid rgba(0,87,255,0.35)', background:'rgba(0,87,255,0.07)', color:'#6b9fff', fontFamily:MF }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background:E, animation:'pulse-dot 2s ease infinite' }} />
            Available for new projects · Q3 2026
          </div>

          <h1 className="font-black leading-[0.92] tracking-tight text-white mb-7" style={{ fontFamily:DF, fontSize:'clamp(2.8rem,7vw,6rem)', letterSpacing:'-0.035em' }}>
            Design That
            <br />
            <span
              key={wordIdx}
              className={`grad-text inline-block ${phase==='in'?'word-animate-in':'word-animate-out'}`}
            >
              {ROTATING_WORDS[wordIdx]}
            </span>
          </h1>

          <p className="text-lg leading-relaxed mb-10 max-w-xl" style={{ color:'rgba(240,240,248,0.48)' }}>
            Shaa Graphics is a premium creative &amp; digital marketing agency — outperforming competitors like Orcaminds, SNM, and similar agencies with senior-led strategy, award-winning design, and measurable ROI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a href="#contact" className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-white text-sm transition-all duration-200 hover:scale-105 hover:brightness-110"
              style={{ background:E, fontFamily:DF, boxShadow:`0 0 48px ${EG}` }}>
              Start Your Project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#work" className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-white text-sm transition-all duration-200 hover:bg-white/10"
              style={{ border:'1px solid rgba(255,255,255,0.13)', fontFamily:DF }}>
              View Our Work
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {['photo-1573497019940-1c28c88b4f3e','photo-1507003211169-0a1dd7228f2d','photo-1580489944761-15a19d654956','photo-1472099645785-5658abf4ff4e'].map(id => (
                <img key={id} src={`https://images.unsplash.com/${id}?w=48&h=48&fit=crop&auto=format`} className="w-9 h-9 rounded-full object-cover" style={{ border:'2px solid #04040a' }} alt="client" />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">{Array.from({length:5}).map((_,i)=><span key={i} style={{color:E,fontSize:11}}>★</span>)}</div>
              <p className="text-xs" style={{ color:'rgba(240,240,248,0.4)', fontFamily:MF }}>5.0 rating · 180+ clients worldwide</p>
            </div>
          </div>
        </div>

        {/* Right — Floating brand preview card */}
        <div className="relative hidden lg:flex items-center justify-center" style={{ animation:'float-y 6s ease-in-out infinite' }}>
          <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background:`radial-gradient(ellipse at 50% 50%, ${EG} 0%, transparent 70%)`, filter:'blur(30px)' }} />
          <div className="relative w-full max-w-sm rounded-3xl overflow-hidden" style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(20px)' }}>
            <div className="p-5 border-b" style={{ borderColor:'rgba(255,255,255,0.07)' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1.5">{['#ff5f56','#febc2e','#27c840'].map(c=><span key={c} className="w-2.5 h-2.5 rounded-full" style={{background:c}}/>)}</div>
                <span className="text-xs" style={{ color:'rgba(255,255,255,0.25)', fontFamily:MF }}>Active Project</span>
              </div>
              <div className="rounded-xl overflow-hidden relative" style={{ aspectRatio:'16/9', background:'#111' }}>
                <img src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=480&h=270&fit=crop&auto=format" alt="Brand preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 rounded-xl" style={{background:'linear-gradient(135deg,rgba(0,87,255,0.3) 0%,transparent 60%)'}}/>
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs mb-1" style={{ color:'rgba(255,255,255,0.28)', fontFamily:MF }}>Luminary Finance</div>
              <div className="font-bold text-white text-lg mb-4" style={{ fontFamily:DF }}>Brand + Web + SEO</div>
              <div className="flex gap-2 mb-4">
                {[E,'#0a0a1a','#f0f0f8','#1a1a3e','#4d9fff'].map(c=>(
                  <div key={c} className="w-7 h-7 rounded-lg" style={{ background:c, border:'1px solid rgba(255,255,255,0.1)' }} />
                ))}
              </div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs" style={{ color:'rgba(255,255,255,0.4)', fontFamily:MF }}>Progress</span>
                <span className="text-xs font-bold" style={{ color:E, fontFamily:MF }}>78%</span>
              </div>
              <div className="h-1.5 rounded-full mb-4" style={{ background:'rgba(255,255,255,0.08)' }}>
                <div className="h-full rounded-full" style={{ width:'78%', background:`linear-gradient(90deg,${E},#4d9fff)` }} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[{l:'Traffic',v:'+340%'},{l:'Conv.',v:'2.8×'},{l:'Revenue',v:'$2.4M'}].map(s=>(
                  <div key={s.l} className="text-center p-2 rounded-lg" style={{ background:'rgba(0,87,255,0.08)' }}>
                    <div className="font-black text-sm" style={{ color:E, fontFamily:DF }}>{s.v}</div>
                    <div className="text-xs" style={{ color:'rgba(255,255,255,0.35)', fontFamily:MF }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full font-bold text-white text-xs" style={{ background:E, fontFamily:MF, boxShadow:`0 8px 32px ${EG}` }}>
            Award-winning ✦
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs" style={{ color:'rgba(240,240,248,0.2)', fontFamily:MF }}>scroll</span>
        <div className="w-px h-10" style={{ background:'linear-gradient(to bottom, rgba(255,255,255,0.22), transparent)' }} />
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   TICKER
══════════════════════════════════════════════════════════════════ */

function Ticker() {
  const doubled = [...CLIENTS, ...CLIENTS]
  return (
    <div className="py-12" style={{ borderTop:'1px solid rgba(255,255,255,0.055)', borderBottom:'1px solid rgba(255,255,255,0.055)' }}>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((c,i) => (
            <div key={i} className="flex items-center gap-10 px-10">
              <span className="text-lg font-black whitespace-nowrap tracking-tight" style={{ color:'rgba(240,240,248,0.15)', fontFamily:DF }}>{c}</span>
              <span style={{ color:'rgba(255,255,255,0.07)', fontSize:8 }}>◆</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SERVICES  (12 services, 4-col grid)
══════════════════════════════════════════════════════════════════ */

function Services() {
  const { ref, visible } = useReveal()
  const [hovered, setHovered] = useState<number|null>(null)
  return (
    <section id="services" className="py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sr${visible?' in':''}`}>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>12 Specialisations</p>
            <h2 className="font-black text-white leading-tight" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>
              Every Digital Service<br/>Under One Roof
            </h2>
          </div>
          <p className="max-w-xs leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>
            From brand identity to paid ads to conversion optimisation — we own the full creative-to-revenue pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px" style={{ background:'rgba(255,255,255,0.055)' }}>
          {SERVICES.map((s,i) => (
            <div key={s.title}
              className={`relative p-6 group transition-all duration-300 sr sr-d${Math.min(i+1,12)}${visible?' in':''}`}
              style={{ background:V }}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background:'rgba(0,87,255,0.04)' }} />
              <div className="absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300" style={{ background: hovered===i ? s.color : 'transparent' }} />
              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background:`${s.color}18` }}>
                    <span style={{ color:s.color }}>{s.icon}</span>
                  </div>
                  <span className="text-xs" style={{ color:'rgba(255,255,255,0.16)', fontFamily:MF }}>{s.n}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-2" style={{ fontFamily:DF }}>{s.title}</h3>
                <p className="text-xs leading-relaxed mb-5" style={{ color:'rgba(240,240,248,0.4)' }}>{s.desc}</p>
                <div className="flex items-center gap-1.5 text-xs font-medium transition-colors duration-200 group-hover:text-white/60"
                  style={{ color:'rgba(255,255,255,0.2)', fontFamily:MF }}>
                  Learn more <span className="transition-transform duration-200 group-hover:translate-x-1 inline-block">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   TECHNOLOGIES
══════════════════════════════════════════════════════════════════ */

function Technologies() {
  const { ref, visible } = useReveal()
  return (
    <section id="technologies" className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)', background:'rgba(255,255,255,0.012)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Our Tech Stack</p>
          <h2 className="font-black text-white mb-4" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>
            World-Class Tools &amp;<br/>Technologies
          </h2>
          <p className="max-w-lg mx-auto leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>
            We stay ahead of the curve — using the same tools as the world's top agencies and tech companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TECHNOLOGIES.map((cat, i) => (
            <div key={cat.cat} className={`p-7 rounded-2xl sr sr-d${i+1}${visible?' in':''}`}
              style={{ background:'rgba(255,255,255,0.022)', border:'1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-2 h-8 rounded-full" style={{ background:cat.color }} />
                <h3 className="font-bold text-white" style={{ fontFamily:DF }}>{cat.cat}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.tools.map(tool => (
                  <span key={tool} className="tech-chip px-3 py-1.5 rounded-lg text-xs font-medium"
                    style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)', color:'rgba(240,240,248,0.68)', fontFamily:MF }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   PORTFOLIO
══════════════════════════════════════════════════════════════════ */

function Portfolio() {
  const { ref, visible } = useReveal()
  const [filter, setFilter] = useState('All')
  const cats = ['All','Brand Identity','UI/UX Design','Web Design & Dev','Digital Marketing']
  const items = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter(p => p.cat === filter || p.cat.startsWith(filter))
  return (
    <section id="work" className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`mb-12 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Selected Work</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>Our Portfolio</h2>
            <a href="#" className="text-sm font-semibold hidden md:block transition-colors" style={{ color:'rgba(240,240,248,0.35)', fontFamily:DF }}
              onMouseEnter={e=>(e.currentTarget.style.color='rgba(240,240,248,0.85)')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(240,240,248,0.35)')}>View all work →</a>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map(c => (
              <button key={c} onClick={() => setFilter(c)} className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-200"
                style={{ background: filter===c?E:'rgba(255,255,255,0.045)', color: filter===c?'#fff':'rgba(240,240,248,0.42)', border: filter===c?'none':'1px solid rgba(255,255,255,0.07)', fontFamily:MF }}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 sr sr-d2${visible?' in':''}`}>
          {items.map((p) => (
            <div key={p.title} className={`group relative overflow-hidden rounded-2xl ${p.wide?'md:col-span-2':''}`}
              style={{ aspectRatio: p.wide?'16/9':'4/5', background:'#111', cursor:'default' }}>
              <img src={`https://images.unsplash.com/${p.img}?w=900&h=700&fit=crop&auto=format`} alt={p.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
              <div className="absolute inset-0 transition-opacity duration-300" style={{ background:'linear-gradient(to top, rgba(4,4,10,0.9) 0%, rgba(4,4,10,0.15) 55%, transparent 100%)', opacity:0.75 }}/>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background:`linear-gradient(to top,${V} 0%,rgba(0,87,255,0.08) 60%,transparent 100%)` }}/>
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs mb-2 block" style={{ color:'rgba(240,240,248,0.42)', fontFamily:MF }}>{p.cat}</span>
                <h3 className="text-xl font-black text-white" style={{ fontFamily:DF }}>{p.title}</h3>
              </div>
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0" style={{ background:E }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7 2l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   WHY CHOOSE SHAA  (competitive comparison)
══════════════════════════════════════════════════════════════════ */

function WhyChooseUs() {
  const { ref, visible } = useReveal()
  const tick = (v: boolean | string) => {
    if (v === true) return <span className="text-base font-black" style={{ color:E }}>✓</span>
    if (v === false) return <span className="text-base" style={{ color:'rgba(255,255,255,0.22)' }}>✗</span>
    return <span className="text-xs font-medium" style={{ color:'rgba(240,240,248,0.45)', fontFamily:MF }}>{v}</span>
  }
  return (
    <section className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-14 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Competitive Advantage</p>
          <h2 className="font-black text-white mb-5" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>
            Why Choose<br/><span className="grad-text">Shaa Graphics?</span>
          </h2>
          <p className="max-w-lg mx-auto leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>
            See how we compare — transparently — against large agencies and individual freelancers.
          </p>
        </div>

        <div className={`rounded-2xl overflow-hidden sr sr-d2${visible?' in':''}`} style={{ border:'1px solid rgba(255,255,255,0.08)' }}>
          {/* Header */}
          <div className="grid grid-cols-4 gap-0" style={{ background:'rgba(0,87,255,0.08)', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
            <div className="p-5 col-span-1">
              <span className="text-xs font-medium" style={{ color:'rgba(240,240,248,0.4)', fontFamily:MF }}>Feature</span>
            </div>
            {[
              { label:'Shaa Graphics', highlight:true },
              { label:'Large Agency',  highlight:false },
              { label:'Freelancer',    highlight:false },
            ].map(h => (
              <div key={h.label} className="p-5 text-center">
                <div className={`text-sm font-black ${h.highlight?'text-white':'text-white/50'}`} style={{ fontFamily:DF }}>
                  {h.label}
                </div>
                {h.highlight && <div className="w-1.5 h-1.5 rounded-full mx-auto mt-1.5" style={{ background:E }} />}
              </div>
            ))}
          </div>

          {COMPARISON_ROWS.map((row, i) => (
            <div key={i} className="compare-row grid grid-cols-4 gap-0 transition-colors duration-200" style={{ borderBottom: i<COMPARISON_ROWS.length-1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
              <div className="p-4 col-span-1 flex items-center">
                <span className="text-sm" style={{ color:'rgba(240,240,248,0.65)' }}>{row.feature}</span>
              </div>
              <div className="p-4 text-center flex items-center justify-center">{tick(row.shaa)}</div>
              <div className="p-4 text-center flex items-center justify-center">{tick(row.agency as boolean | string)}</div>
              <div className="p-4 text-center flex items-center justify-center">{tick(row.freelancer as boolean | string)}</div>
            </div>
          ))}
        </div>

        <div className={`mt-8 text-center sr sr-d3${visible?' in':''}`}>
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-sm transition-all duration-200 hover:scale-105"
            style={{ background:E, fontFamily:DF, boxShadow:`0 0 40px ${EG}` }}>
            Work With the Best →
          </a>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   CASE STUDIES
══════════════════════════════════════════════════════════════════ */

function CaseStudies() {
  const { ref, visible } = useReveal()
  return (
    <section className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`mb-16 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Results That Matter</p>
          <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>Case Studies</h2>
        </div>
        <div className="flex flex-col gap-6">
          {CASE_STUDIES.map((c, i) => (
            <div key={c.client} className={`group grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden sr sr-d${i+1}${visible?' in':''}`} style={{ border:'1px solid rgba(255,255,255,0.08)' }}>
              <div className="relative overflow-hidden" style={{ minHeight:320, order:i%2===0?0:1 }}>
                <img src={`https://images.unsplash.com/${c.img}?w=800&h=600&fit=crop&auto=format`} alt={c.client}
                  className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105"/>
                <div className="absolute inset-0" style={{ background:'rgba(4,4,10,0.35)' }}/>
                <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{ background:'rgba(4,4,10,0.7)', color:'rgba(240,240,248,0.7)', fontFamily:MF, backdropFilter:'blur(8px)' }}>
                  {c.service}
                </div>
              </div>
              <div className="p-10 lg:p-14 flex flex-col justify-center" style={{ background:'rgba(255,255,255,0.018)', order:i%2===0?1:0 }}>
                <h3 className="text-2xl font-black text-white mb-4" style={{ fontFamily:DF }}>{c.client}</h3>
                <div className="mb-2">
                  <span className="font-black" style={{ fontFamily:DF, fontSize:'clamp(2.5rem,6vw,4.5rem)', color:E, lineHeight:1 }}>{c.result}</span>
                  <p className="text-base font-semibold text-white mt-1" style={{ fontFamily:DF }}>{c.resultLabel}</p>
                </div>
                <p className="leading-relaxed my-8" style={{ color:'rgba(240,240,248,0.46)' }}>{c.desc}</p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-70" style={{ color:E, fontFamily:DF }}>
                  Read Full Case Study →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   STATS  (blue background inversion)
══════════════════════════════════════════════════════════════════ */

function Stats() {
  const { ref, visible } = useReveal()
  const counts = STATS.map(s => useCounter(s.n, visible))
  return (
    <section className="py-28" ref={ref as React.RefObject<HTMLElement>}
      style={{ background:'linear-gradient(135deg,#0057ff 0%,#003dbf 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ color:'rgba(255,255,255,0.55)', fontFamily:MF }}>By the Numbers</p>
          <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(2rem,4vw,3rem)', letterSpacing:'-0.025em' }}>Proof in Performance</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s,i) => (
            <div key={s.label} className={`text-center sr sr-d${i+1}${visible?' in':''}`}>
              <div className="font-black text-white mb-2" style={{ fontFamily:DF, fontSize:'clamp(3rem,7vw,5.5rem)', lineHeight:1, letterSpacing:'-0.03em' }}>
                {s.prefix}{counts[i]}{s.suffix}
              </div>
              <p className="text-sm font-medium" style={{ color:'rgba(255,255,255,0.6)', fontFamily:MF }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   INDUSTRIES
══════════════════════════════════════════════════════════════════ */

function Industries() {
  const { ref, visible } = useReveal()
  return (
    <section className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sr${visible?' in':''}`}>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Sectors We Serve</p>
            <h2 className="font-black text-white leading-tight" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>
              Industries<br/>We've Mastered
            </h2>
          </div>
          <p className="max-w-xs leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>
            10+ sectors. Deep domain knowledge means we hit the ground running in your market.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind.name} className={`group p-5 rounded-2xl transition-all duration-300 sr sr-d${Math.min(i+1,10)}${visible?' in':''}`}
              style={{ background:'rgba(255,255,255,0.022)', border:'1px solid rgba(255,255,255,0.07)', cursor:'default' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(0,87,255,0.35)'; (e.currentTarget as HTMLElement).style.background='rgba(0,87,255,0.05)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.022)' }}>
              <div className="text-3xl mb-3">{ind.icon}</div>
              <div className="font-bold text-white text-sm mb-1" style={{ fontFamily:DF }}>{ind.name}</div>
              <div className="text-xs" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>{ind.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════════════════════════════════ */

function Testimonials() {
  const { ref, visible } = useReveal()
  const [active, setActive] = useState(0)
  return (
    <section className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)', background:'rgba(0,87,255,0.02)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Client Stories</p>
          <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>What Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className={`p-8 rounded-2xl transition-all duration-300 sr sr-d${i+1}${visible?' in':''}`}
              style={{ background:'rgba(255,255,255,0.025)', border:`1px solid ${active===i?'rgba(0,87,255,0.45)':'rgba(255,255,255,0.07)'}`, boxShadow: active===i?`0 0 48px rgba(0,87,255,0.07)`:'none', cursor:'default' }}
              onMouseEnter={() => setActive(i)}>
              <div className="text-5xl font-black mb-4" style={{ color:E, fontFamily:DF, lineHeight:1, opacity:0.55 }}>"</div>
              <blockquote className="text-base lg:text-lg leading-relaxed mb-8" style={{ color:'rgba(240,240,248,0.78)' }}>{t.text}</blockquote>
              <div className="flex items-center gap-4">
                <img src={`https://images.unsplash.com/${t.avatar}?w=80&h=80&fit=crop&auto=format`} alt={t.name}
                  className="w-11 h-11 rounded-full object-cover flex-shrink-0" style={{ border:'2px solid rgba(0,87,255,0.35)' }}/>
                <div>
                  <div className="font-bold text-white text-sm" style={{ fontFamily:DF }}>{t.name}</div>
                  <div className="text-xs mt-0.5" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">{Array.from({length:5}).map((_,j)=><span key={j} style={{color:E,fontSize:11}}>★</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   PRICING
══════════════════════════════════════════════════════════════════ */

function Pricing() {
  const { ref, visible } = useReveal()
  const [annual, setAnnual] = useState(true)
  return (
    <section id="pricing" className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-14 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Investment</p>
          <h2 className="font-black text-white mb-5" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>Transparent Pricing</h2>
          <p className="max-w-md mx-auto leading-relaxed mb-8" style={{ color:'rgba(240,240,248,0.44)' }}>No hidden fees. No surprises. World-class quality at every tier.</p>
          <div className="inline-flex items-center gap-2 p-1.5 rounded-full" style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.07)' }}>
            {['Monthly','Annual'].map(opt => (
              <button key={opt} onClick={() => setAnnual(opt==='Annual')} className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{ background:(opt==='Annual')===annual?E:'transparent', color:(opt==='Annual')===annual?'#fff':'rgba(240,240,248,0.45)', fontFamily:DF }}>
                {opt}{opt==='Annual'&&<span className="text-xs opacity-75 ml-1">–20%</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRICING.map((p, i) => (
            <div key={p.name} className={`relative p-8 rounded-2xl flex flex-col transition-all duration-300 sr sr-d${i+1}${visible?' in':''}`}
              style={{ background: p.hot?'rgba(0,87,255,0.09)':'rgba(255,255,255,0.022)', border:`1px solid ${p.hot?E:'rgba(255,255,255,0.07)'}`, boxShadow: p.hot?`0 0 80px rgba(0,87,255,0.12)`:'none' }}>
              {p.hot && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-xs font-bold text-white" style={{ background:E, fontFamily:MF }}>Most Popular</div>}
              <div>
                <div className="text-xs mb-3" style={{ color:'rgba(240,240,248,0.38)', fontFamily:MF }}>{p.name}</div>
                <div className="flex items-end gap-2 mb-2">
                  {p.mo>0 ? (<><span className="font-black text-white" style={{ fontFamily:DF, fontSize:'2.5rem', lineHeight:1 }}>${annual?Math.round(p.mo*.8):p.mo}</span><span className="mb-1.5 text-sm" style={{ color:'rgba(240,240,248,0.35)' }}>/mo</span></>) : (<span className="font-black text-white" style={{ fontFamily:DF, fontSize:'2.5rem', lineHeight:1 }}>Custom</span>)}
                </div>
                <p className="text-sm mb-8 leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>{p.desc}</p>
                <ul className="flex flex-col gap-3 mb-10">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color:'rgba(240,240,248,0.68)' }}>
                      <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs" style={{ background:ED, color:E }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <a href="#contact" className="block text-center py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                  style={{ background: p.hot?E:'rgba(255,255,255,0.08)', fontFamily:DF, boxShadow: p.hot?`0 0 28px ${EG}`:'none' }}>
                  {p.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   PROCESS
══════════════════════════════════════════════════════════════════ */

function Process() {
  const { ref, visible } = useReveal()
  return (
    <section id="process" className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 sr${visible?' in':''}`}>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>How We Work</p>
            <h2 className="font-black text-white leading-tight" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>
              Our 5-Step<br/>Creative Process
            </h2>
          </div>
          <p className="max-w-xs leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>Rigorous. Repeatable. Refined over 8 years and 180+ projects worldwide.</p>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-8 left-8 right-8 h-px" style={{ background:'rgba(255,255,255,0.055)' }}/>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {PROCESS.map((s, i) => (
              <div key={s.n} className={`relative sr sr-d${i+1}${visible?' in':''}`}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 relative z-10 transition-all duration-300 hover:scale-110"
                  style={{ background:V, border:`1.5px solid ${E}` }}>
                  <span className="text-xs font-bold" style={{ color:E, fontFamily:MF }}>{s.n}</span>
                </div>
                <h3 className="text-lg font-black text-white mb-3" style={{ fontFamily:DF }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'rgba(240,240,248,0.4)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   AWARDS
══════════════════════════════════════════════════════════════════ */

function Awards() {
  const { ref, visible } = useReveal()
  return (
    <section className="py-24" style={{ borderTop:'1px solid rgba(255,255,255,0.055)', background:'rgba(255,255,255,0.01)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-12 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Recognition</p>
          <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(1.75rem,4vw,3rem)', letterSpacing:'-0.025em' }}>
            Awards &amp; Recognition
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AWARDS.map((a, i) => (
            <div key={a.title} className={`award-card p-6 rounded-2xl text-center sr sr-d${i+1}${visible?' in':''}`}
              style={{ background:'rgba(255,255,255,0.025)', border:'1px solid rgba(0,87,255,0.25)' }}>
              <div className="text-4xl mb-4">{a.icon}</div>
              <div className="font-black text-white mb-1 text-lg" style={{ fontFamily:DF }}>{a.title}</div>
              <div className="text-xs mb-3 font-bold" style={{ color:E, fontFamily:MF }}>{a.org}</div>
              <div className="text-xs leading-relaxed" style={{ color:'rgba(240,240,248,0.42)' }}>{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   CTA BANNER
══════════════════════════════════════════════════════════════════ */

function CTABanner() {
  const { ref, visible } = useReveal()
  return (
    <section className="py-6" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden sr${visible?' in':''}`}
          style={{ background:'linear-gradient(135deg,rgba(0,87,255,0.14) 0%,rgba(0,87,255,0.04) 100%)', border:'1px solid rgba(0,87,255,0.22)' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background:'radial-gradient(ellipse at 50% 0%,rgba(0,87,255,0.2) 0%,transparent 65%)' }}/>
          <div className="relative">
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(0,87,255,0.75)', fontFamily:MF }}>Ready?</p>
            <h2 className="font-black text-white mb-5" style={{ fontFamily:DF, fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em' }}>
              Your Next Chapter<br/>Starts Here.
            </h2>
            <p className="max-w-md mx-auto mb-10 leading-relaxed" style={{ color:'rgba(240,240,248,0.5)' }}>
              Join 180+ brands that chose Shaa Graphics over larger, slower, more expensive agencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white text-sm transition-all duration-200 hover:scale-105"
                style={{ background:E, fontFamily:DF, boxShadow:`0 0 40px ${EG}` }}>
                Start Your Project →
              </a>
              <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm transition-all duration-200 hover:bg-white/10"
                style={{ border:'1px solid rgba(255,255,255,0.13)', fontFamily:DF }}>
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   FAQ
══════════════════════════════════════════════════════════════════ */

function FAQ() {
  const { ref, visible } = useReveal()
  const [open, setOpen] = useState<number|null>(null)
  return (
    <section className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-4xl mx-auto px-6">
        <div className={`text-center mb-16 sr${visible?' in':''}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>FAQ</p>
          <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>Common Questions</h2>
        </div>
        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => (
            <div key={i} className={`rounded-2xl overflow-hidden transition-all duration-200 sr sr-d${Math.min(i+1,7)}${visible?' in':''}`}
              style={{ background:'rgba(255,255,255,0.022)', border:`1px solid ${open===i?'rgba(0,87,255,0.35)':'rgba(255,255,255,0.07)'}` }}>
              <button className="w-full flex items-center justify-between p-6 text-left" onClick={() => setOpen(open===i?null:i)}>
                <span className="font-semibold text-white pr-6" style={{ fontFamily:DF }}>{f.q}</span>
                <span className="text-2xl flex-shrink-0 transition-transform duration-300 font-light"
                  style={{ color:open===i?E:'rgba(255,255,255,0.28)', transform:open===i?'rotate(45deg)':'rotate(0)' }}>+</span>
              </button>
              {open===i && <div className="px-6 pb-6 leading-relaxed" style={{ color:'rgba(240,240,248,0.52)' }}>{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   BLOG
══════════════════════════════════════════════════════════════════ */

function Blog() {
  const { ref, visible } = useReveal()
  return (
    <section id="blog" className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-end justify-between mb-12 sr${visible?' in':''}`}>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Insights</p>
            <h2 className="font-black text-white" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>From the Studio</h2>
          </div>
          <a href="#" className="text-sm font-semibold hidden md:block transition-colors" style={{ color:'rgba(240,240,248,0.35)', fontFamily:DF }}
            onMouseEnter={e=>(e.currentTarget.style.color='rgba(240,240,248,0.85)')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(240,240,248,0.35)')}>All articles →</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOGS.map((b, i) => (
            <article key={b.title} className={`group rounded-2xl overflow-hidden transition-all duration-300 sr sr-d${i+1}${visible?' in':''}`}
              style={{ background:'rgba(255,255,255,0.022)', border:'1px solid rgba(255,255,255,0.07)', cursor:'default' }}
              onMouseEnter={e=>(e.currentTarget.style.borderColor='rgba(255,255,255,0.16)')} onMouseLeave={e=>(e.currentTarget.style.borderColor='rgba(255,255,255,0.07)')}>
              <div className="relative overflow-hidden" style={{ aspectRatio:'16/9', background:'#111' }}>
                <img src={`https://images.unsplash.com/${b.img}?w=600&h=380&fit=crop&auto=format`} alt={b.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background:E, fontFamily:MF }}>{b.cat}</span>
              </div>
              <div className="p-6">
                <div className="flex gap-4 text-xs mb-3" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>
                  <span>{b.date}</span><span>· {b.read} read</span>
                </div>
                <h3 className="font-black text-white mb-3 leading-snug text-lg" style={{ fontFamily:DF }}>{b.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'rgba(240,240,248,0.44)' }}>{b.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   CONTACT
══════════════════════════════════════════════════════════════════ */

function Contact() {
  const { ref, visible } = useReveal()
  const [form, setForm] = useState({ name:'', email:'', company:'', service:'', budget:'', message:'' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1200)
  }

  const iStyle: React.CSSProperties = {
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:12, padding:'12px 16px', width:'100%', fontSize:14,
    color:'#f0f0f8', fontFamily:'Inter,sans-serif', outline:'none',
    transition:'border-color .2s, box-shadow .2s',
  }

  return (
    <section id="contact" className="py-32" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }} ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className={`sr${visible?' in':''}`}>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color:'rgba(240,240,248,0.26)', fontFamily:MF }}>Let's Talk</p>
            <h2 className="font-black text-white mb-6 leading-tight" style={{ fontFamily:DF, fontSize:'clamp(2.25rem,5vw,4rem)', letterSpacing:'-0.025em' }}>
              Ready to Build<br/>Something<br/><span className="grad-text">Great?</span>
            </h2>
            <p className="leading-relaxed mb-12" style={{ color:'rgba(240,240,248,0.44)' }}>
              Tell us about your project. We'll follow up within 24 hours with a tailored proposal — no obligation.
            </p>
            <div className="flex flex-col gap-7 mb-12">
              {[
                { icon:'📧', label:'Email',    value:'hello@shaagraphics.com' },
                { icon:'📞', label:'Phone',    value:'+234 800 000 0000' },
                { icon:'📍', label:'Offices',  value:'Lagos · London · Dubai' },
                { icon:'⏱️', label:'Response', value:'Within 24 hours' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background:ED }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs mb-0.5" style={{ color:'rgba(240,240,248,0.28)', fontFamily:MF }}>{item.label}</div>
                    <div className="font-semibold text-white" style={{ fontFamily:DF }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {['⭐ 5.0 on Clutch','🏆 Agency of the Year 2025','🔒 NDA available','🌍 Global clients'].map(b => (
                <span key={b} className="px-4 py-2 rounded-full text-xs font-medium"
                  style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', color:'rgba(240,240,248,0.55)', fontFamily:MF }}>{b}</span>
              ))}
            </div>
          </div>

          <div className={`p-8 rounded-2xl sr sr-d2${visible?' in':''}`} style={{ background:'rgba(255,255,255,0.022)', border:'1px solid rgba(255,255,255,0.07)' }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ background:ED }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M6 14l6 6 10-12" stroke={E} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-3" style={{ fontFamily:DF }}>Message Received!</h3>
                <p className="mb-8" style={{ color:'rgba(240,240,248,0.44)' }}>We'll reply within 24 hours with a tailored proposal.</p>
                <button onClick={() => { setSent(false); setForm({ name:'',email:'',company:'',service:'',budget:'',message:'' }) }}
                  className="text-sm font-semibold transition-opacity hover:opacity-70" style={{ color:E, fontFamily:DF }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs mb-2" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>Name *</label>
                    <input required style={iStyle} placeholder="Alex Johnson" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                  </div>
                  <div>
                    <label className="block text-xs mb-2" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>Email *</label>
                    <input required type="email" style={iStyle} placeholder="alex@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
                  </div>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>Company</label>
                  <input style={iStyle} placeholder="Your Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs mb-2" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>Service</label>
                    <select style={{ ...iStyle, color: form.service?'#f0f0f8':'rgba(240,240,248,0.25)' }} value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                      <option value="" style={{background:V}}>Select service...</option>
                      {SERVICES.map(s=><option key={s.title} value={s.title} style={{background:V}}>{s.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-2" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>Budget Range</label>
                    <select style={{ ...iStyle, color: form.budget?'#f0f0f8':'rgba(240,240,248,0.25)' }} value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}>
                      <option value="" style={{background:V}}>Select budget...</option>
                      {['Under $1,000','$1,000 – $5,000','$5,000 – $15,000','$15,000 – $50,000','$50,000+'].map(b=><option key={b} value={b} style={{background:V}}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color:'rgba(240,240,248,0.35)', fontFamily:MF }}>Message *</label>
                  <textarea required rows={5} style={{ ...iStyle, resize:'none' }}
                    placeholder="Tell us about your project, goals, and timeline..."
                    value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-4 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.01] disabled:opacity-70"
                  style={{ background:E, fontFamily:DF, boxShadow:`0 0 40px ${EG}` }}>
                  {loading?'Sending..':'Send Message →'}
                </button>
                <p className="text-xs text-center" style={{ color:'rgba(240,240,248,0.22)', fontFamily:MF }}>
                  We respond within 24 hrs · No spam · No obligation · NDA available
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="py-16" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background:E }}>
                <span className="text-white font-black text-base" style={{ fontFamily:DF }}>S</span>
              </div>
              <span className="font-black text-white text-lg" style={{ fontFamily:DF }}>Shaa Graphics</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-6" style={{ color:'rgba(240,240,248,0.35)' }}>
              A premium creative &amp; digital marketing agency redefining how ambitious brands look, feel, and perform globally.
            </p>
            <div className="flex gap-2 mb-6">
              <input type="email" placeholder="Your email" className="flex-1 text-sm rounded-xl px-4 py-2.5"
                style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)', color:'#f0f0f8', outline:'none' }}/>
              <button className="px-4 py-2.5 rounded-xl text-sm font-bold text-white flex-shrink-0" style={{ background:E, fontFamily:DF }}>Subscribe</button>
            </div>
            <div className="flex gap-4">
              {['Twitter','Instagram','LinkedIn','Dribbble','Behance'].map(s => (
                <a key={s} href="#" className="text-xs transition-colors" style={{ color:'rgba(240,240,248,0.22)', fontFamily:MF }}
                  onMouseEnter={e=>(e.currentTarget.style.color='rgba(240,240,248,0.7)')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(240,240,248,0.22)')}>{s}</a>
              ))}
            </div>
          </div>
          {[
            { title:'Services',  links:['Brand Identity','Graphic Design','Web Design','UI/UX Design','SEO & Content','Social Media','PPC & Paid Ads','E-commerce'] },
            { title:'Company',   links:['About','Work','Process','Pricing','Blog','Careers','Contact'] },
            { title:'Contact',   links:['hello@shaagraphics.com','+234 800 000 0000','Lagos, Nigeria','London, UK','Dubai, UAE'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-white mb-5" style={{ fontFamily:DF }}>{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(l => (
                  <li key={l}><a href="#" className="text-sm transition-colors" style={{ color:'rgba(240,240,248,0.36)' }}
                    onMouseEnter={e=>(e.currentTarget.style.color='rgba(240,240,248,0.8)')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(240,240,248,0.36)')}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop:'1px solid rgba(255,255,255,0.055)' }}>
          <p className="text-xs" style={{ color:'rgba(240,240,248,0.22)', fontFamily:MF }}>© 2026 Shaa Graphics. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy','Terms of Service','Cookie Policy','Sitemap'].map(l => (
              <a key={l} href="#" className="text-xs transition-colors" style={{ color:'rgba(240,240,248,0.22)', fontFamily:MF }}
                onMouseEnter={e=>(e.currentTarget.style.color='rgba(240,240,248,0.6)')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(240,240,248,0.22)')}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════════════════════════
   WHATSAPP FLOATING BUTTON
══════════════════════════════════════════════════════════════════ */

function WhatsAppFAB() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', h, { passive:true }); return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <a href="https://wa.me/2348000000000?text=Hi%20Shaa%20Graphics!%20I'm%20interested%20in%20your%20services." target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl transition-all duration-500 wa-btn"
      style={{ background:'#25d366', boxShadow:'0 4px 20px rgba(37,211,102,0.4)', opacity: visible?1:0, transform: visible?'scale(1)':'scale(0.7)', pointerEvents: visible?'auto':'none' }}
      title="Chat with us on WhatsApp">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="white">
        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.796.726 5.415 1.993 7.693L2 30l6.48-1.96A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.46 11.46 0 01-5.965-1.662l-.43-.255-4.468 1.35 1.37-4.33-.276-.44A11.5 11.5 0 1116 27.5zm6.29-8.64c-.345-.172-2.04-1.007-2.355-1.122-.314-.115-.543-.172-.77.172-.228.344-.886 1.12-1.086 1.35-.2.228-.4.258-.744.086-.344-.172-1.454-.536-2.77-1.71-1.024-.913-1.716-2.04-1.917-2.384-.2-.344-.021-.53.15-.702.155-.155.344-.401.516-.602.172-.2.228-.344.344-.573.114-.228.057-.43-.029-.602-.086-.172-.77-1.855-1.055-2.54-.278-.668-.56-.578-.77-.59-.2-.01-.43-.012-.659-.012-.229 0-.6.086-.916.43-.315.344-1.2 1.17-1.2 2.853 0 1.684 1.228 3.31 1.4 3.54.172.228 2.417 3.69 5.858 5.174.819.354 1.458.566 1.956.724.822.261 1.57.224 2.162.136.66-.099 2.04-.834 2.327-1.64.287-.806.287-1.496.2-1.64-.085-.143-.314-.228-.658-.4z"/>
      </svg>
    </a>
  )
}

/* ══════════════════════════════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════════════════════════════ */

export default function App() {
  return (
    <div style={{ background:V, minHeight:'100vh' }}>
      <CustomCursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <Ticker />
      <Services />
      <Technologies />
      <Portfolio />
      <WhyChooseUs />
      <CaseStudies />
      <Stats />
      <Industries />
      <Testimonials />
      <Pricing />
      <Process />
      <Awards />
      <CTABanner />
      <FAQ />
      <Blog />
      <Contact />
      <Footer />
      <WhatsAppFAB />
    </div>
  )
}
