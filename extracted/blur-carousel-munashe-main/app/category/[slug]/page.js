import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, findCategory } from "../../../gl/config";

export function generateStaticParams() { return CATEGORIES.map((category) => ({ slug: category.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) return { title: "Not Found" };
  return { title: `${category.title} — Thekiso Mokhele`, description: category.description };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();
  return <main className="page-scroll bg-black text-white min-h-screen"><nav className="page-nav"><Link href="/" className="block"><h1 className="main-font text-2xl font-bold leading-none">THEKISO</h1><p className="main-font text-white/50 text-xs mt-1 tracking-widest uppercase">Mokhele — Visual Artist</p></Link><div className="flex gap-6"><Link href="/about" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">About</Link><Link href="/contact" className="main-font text-white/70 hover:text-white text-sm tracking-widest uppercase">Contact</Link></div></nav>
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24"><p className="main-font text-white/40 text-xs tracking-widest uppercase mb-4"><Link href="/work" className="hover:text-white">← All Work</Link></p><h2 className="main-font text-5xl sm:text-7xl font-bold mb-4">{category.title}</h2><p className="main-font text-white/60 text-lg max-w-2xl mb-16">{category.description}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{category.works.map((work)=><Link key={work.slug} href={`/work/${work.slug}`} className="group block"><div className="w-full aspect-[4/3] bg-neutral-900 mb-4 overflow-hidden"><img src={`/placeholders/${work.slug}-cover.svg`} alt={`${work.title} placeholder cover`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div><h3 className="main-font font-bold text-lg group-hover:underline">{work.title}</h3><p className="main-font text-white/40 text-sm mt-1">{work.year} — {work.medium}</p></Link>)}</div>
    </div></main>;
}
