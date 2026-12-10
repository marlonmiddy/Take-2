import Link from "next/link";
import { CATEGORIES, PROJECTS, findWork } from "../../gl/config";

export const metadata = { title: "Selected Work — Thekiso Mokhele", description: "Browse Thekiso Mokhele's photography, moving image, editorial, gallery, and commercial projects." };

export default function WorkIndexPage() {
  return <main className="page-scroll bg-black text-white min-h-screen"><nav className="page-nav"><Link href="/" className="block"><h1 className="main-font text-2xl font-bold leading-none">THEKISO</h1><p className="main-font text-white/50 text-xs mt-1 tracking-widest uppercase">Mokhele — Visual Artist</p></Link><div className="flex gap-6"><Link href="/about" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">About</Link><Link href="/contact" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">Contact</Link></div></nav>
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24"><h2 className="main-font text-5xl sm:text-7xl font-bold mb-6">Selected Work</h2><div className="flex flex-wrap gap-3 mb-16">{CATEGORIES.map((category)=><Link key={category.slug} href={`/category/${category.slug}`} className="main-font border border-white/20 px-4 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors">{category.title} ↗</Link>)}</div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{PROJECTS.map((project)=><WorkTile key={project.slug} project={project}/>)}</div></div></main>;
}

function WorkTile({ project }) {
  const work = findWork(project.slug);
  return <Link href={`/work/${project.slug}`} className="group block"><div className="w-full aspect-[4/3] bg-neutral-900 mb-4 overflow-hidden"><img src={`/placeholders/${project.slug}-cover.svg`} alt={`${work.title} placeholder cover`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div><h3 className="main-font font-bold text-lg group-hover:underline">{work.title}</h3><p className="main-font text-white/40 text-sm mt-1">{work.year} — {work.medium}</p></Link>;
}
