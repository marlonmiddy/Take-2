import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS, findWork, findCategory } from "../../../gl/config";

export function generateStaticParams() { return PROJECTS.map((work) => ({ slug: work.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) return { title: "Not Found" };
  return { title: `${work.title} — Thekiso Mokhele`, description: work.description };
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();
  const category = findCategory(work.category);
  const index = PROJECTS.findIndex((item) => item.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const cover = `/placeholders/${work.slug}-cover.svg`;

  return <main className="page-scroll bg-black text-white min-h-screen"><nav className="page-nav"><Link href="/" className="block"><h1 className="main-font text-2xl font-bold leading-none">THEKISO</h1><p className="main-font text-white/50 text-xs mt-1 tracking-widest uppercase">Mokhele — Visual Artist</p></Link><div className="flex gap-6"><Link href="/about" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">About</Link><Link href="/contact" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">Contact</Link></div></nav>
    <div className="fixed bottom-6 left-6 z-20"><Link href="/work" className="main-font text-white/50 hover:text-white text-xs tracking-widest uppercase">← All Work</Link></div><div className="fixed bottom-6 right-6 z-20 flex gap-5"><Link href={`/work/${previous.slug}`} className="main-font text-white/50 hover:text-white text-xs tracking-widest uppercase">← Prev</Link><Link href={`/work/${next.slug}`} className="main-font text-white/50 hover:text-white text-xs tracking-widest uppercase">Next →</Link></div>
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-32"><p className="main-font text-white/40 text-xs tracking-widest uppercase mb-4"><Link href={`/category/${category.slug}`} className="hover:text-white">{category.title}</Link></p><h2 className="main-font text-5xl sm:text-7xl font-bold mb-4 leading-tight">{work.title}</h2><div className="main-font flex flex-wrap gap-6 mb-12 text-sm text-white/50"><span>{work.year}</span><span>{work.medium}</span>{work.location && <span>{work.location}</span>}</div>
      <div className="w-full aspect-[16/9] bg-neutral-900 mb-4 overflow-hidden"><img src={cover} alt={`${work.title} cover placeholder`} className="w-full h-full object-cover" /></div><p className="main-font text-white/30 text-xs mb-16">Concept image placeholder — replace with final artwork.</p><div className="max-w-2xl mb-20"><p className="main-font text-lg text-white/80 leading-relaxed">{work.description}</p></div>
      {work.gallery?.length > 0 && <><h3 className="main-font text-xs tracking-widest uppercase text-white/40 mb-6">Project gallery</h3><div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">{work.gallery.map((item, i)=><div key={item} className={`bg-neutral-900 overflow-hidden ${i===0?"aspect-[16/9] md:col-span-2":"aspect-square"}`}><img src={`/placeholders/${item}.svg`} alt={`${work.title} gallery placeholder ${i+1}`} className="w-full h-full object-cover" /></div>)}</div></>}
      <div className="border-t border-white/10 pt-10"><p className="main-font text-white/50 mb-4">Interested in commissioning something like this?</p><Link href="/contact" className="main-font inline-block bg-white text-black px-8 py-3 font-bold tracking-widest uppercase hover:bg-white/90 transition-colors">Get in Touch ↗</Link></div>
    </div></main>;
}
