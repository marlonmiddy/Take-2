import Link from "next/link";

export const metadata = {
  title: "About — Thekiso Mokhele",
  description: "Raised in Sebokeng, Gauteng, now based in Cape Town. Thekiso Mokhele builds visual work at the intersection of lens craft and artificial intelligence.",
};

export default function AboutPage() {
  return <main className="page-scroll bg-black text-white min-h-screen">
    <nav className="page-nav"><Link href="/" className="block"><h1 className="main-font text-2xl font-bold leading-none">THEKISO</h1><p className="main-font text-white/50 text-xs mt-1 tracking-widest uppercase">Mokhele — Visual Artist</p></Link><div className="flex gap-6"><Link href="/about" className="main-font text-white text-sm tracking-widest uppercase">About</Link><Link href="/contact" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">Contact</Link></div></nav>
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
      <div className="placeholder-art w-full aspect-[4/5] mb-16 flex items-center justify-center"><div className="text-center"><div className="size-32 bg-neutral-800 mx-auto mb-4 flex items-center justify-center text-4xl">TM</div><p className="text-white/30 text-sm">Portrait placeholder</p></div></div>
      <h2 className="main-font text-4xl sm:text-6xl font-bold mb-8 leading-tight">Raised in Sebokeng.<br/>Based in Cape Town.<br/>Building at the intersection<br/>of lens craft and AI.</h2>
      <div className="main-font space-y-6 text-lg text-white/80 leading-relaxed max-w-2xl"><p>Thekiso Mokhele builds visual work at the intersection of lens craft and artificial intelligence. Starting out in fashion, portraiture, and documentary photography, he treats generative AI not as a shortcut, but as a darkroom and lighting studio — shooting, directing, and framing his own photographs first, then shaping texture, atmosphere, and motion into Afrofuturist and distinctly South African narratives.</p><p>His work has reached broad audiences — including a widely shared AI fashion editorial responding to the Bree Street gas explosion in Johannesburg — while also holding space in physical galleries, with limited-edition AI-enhanced prints shown at WORLDART Gallery on Long Street in Cape Town, including <em>Guluva 1</em>, <em>Ancestral Identity</em>, and <em>Transcendence</em>.</p><p>As an AI Director at Eyeris Media Productions, he creates still series, moving image pieces, and visual worlds designed to feel tactile, intentional, and culturally grounded.</p></div>
      <h3 className="main-font text-2xl font-bold mt-20 mb-8">Practice Areas</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{[{title:"Hybrid Photography",desc:"Original photographs directed and shot by Thekiso, transformed through AI lighting, texture, and world-building."},{title:"AI Cinema & Motion",desc:"Moving-image direction, experimental visual loops, and directorial AI film work including Eyeris Media Productions."},{title:"Editorial & Cultural Narratives",desc:"Concept-driven visual essays and fashion/cultural series rooted in South African spaces, memory, and Afrofuturism."},{title:"Gallery & Editions",desc:"Fine-art and limited-edition works exhibited in physical spaces such as WORLDART Gallery in Cape Town."},{title:"Commercial & Direction",desc:"Campaign visuals, brand art direction, and commission work built for cultural and commercial partners."}].map((cat)=><div key={cat.title} className="border border-white/10 p-6 hover:border-white/30 transition-colors"><h4 className="main-font font-bold text-lg mb-2">{cat.title}</h4><p className="main-font text-white/60 text-sm leading-relaxed">{cat.desc}</p></div>)}</div>
      <div className="mt-20 pt-10 border-t border-white/10"><Link href="/contact" className="main-font inline-block bg-white text-black px-8 py-3 font-bold tracking-widest uppercase hover:bg-white/90 transition-colors">Commission Work ↗</Link></div>
    </div>
  </main>;
}
