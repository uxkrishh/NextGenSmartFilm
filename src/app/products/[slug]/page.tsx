import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";

const products: Record<string, { title: string; heading: string; description: string; image: string; sections: { title: string; text: string }[] }> = {
  "switchable-smart-film": {
    title: "Switchable Smart Film",
    heading: "Privacy at the Touch of a Button",
    description: "Self-adhesive smart film uses Polymer Dispersed Liquid Crystal technology to transform suitable existing glass surfaces between transparent and opaque states using electrical power.",
    image: "/phim-dan-kinh-thong-minh (7)(1)(1).jpg",
    sections: [
      { title: "What is PDLC Smart Film?", text: "PDLC stands for Polymer Dispersed Liquid Crystal. The film contains microscopic liquid crystal droplets dispersed in a polymer layer." },
      { title: "How does it work?", text: "With power applied, liquid crystals align and allow light to pass, creating a transparent state. When power is removed, they become randomly oriented and scatter light, creating an opaque or frosted appearance. Exact operating mode should be confirmed with the selected supplier product." },
      { title: "Applications", text: "Suitable applications include office partitions, conference rooms, residential windows and bathrooms, clinics, storefronts and hotel spaces. Installation feasibility depends on the glass surface and electrical requirements." },
    ],
  },
  "transparent-led-display": {
    title: "Transparent LED Display",
    heading: "Digital Displays Without Blocking the View",
    description: "Transparent LED displays combine digital advertising and visual communication with see-through display surfaces for storefronts, commercial buildings and glass facades.",
    image: "/WhatsApp Image 2026-12-17 at 19.23.02.jpeg",
    sections: [
      { title: "How transparent LED works", text: "LED modules are arranged with open spaces between elements, allowing light and visibility to pass while supporting moving images, text and video content." },
      { title: "Indoor and outdoor options", text: "Configurations vary based on environment, viewing distance, installation structure and display requirements. Supplier datasheets should be confirmed before publishing exact ratings." },
      { title: "Best applications", text: "Useful for retail windows, shopping spaces, commercial facades, exhibitions and corporate environments where communication and transparency need to work together." },
    ],
  },
  "utd-projection-film": {
    title: "UTD Projection Film",
    heading: "Turn Glass into a Projection Surface",
    description: "A specialised projection film for displaying projected content on suitable glass surfaces. Detailed terminology and specifications should be confirmed against supplier documentation.",
    image: "/WhatsApp Image 2026-12-17 at 19.26.32.jpeg",
    sections: [
      { title: "Projection on glass", text: "UTD projection film creates a surface intended to receive projected content while maintaining the visual character of the underlying glass." },
      { title: "Confirm the correct terminology", text: "Before detailed technology copy is published, we recommend confirming the exact UTD expansion and the film’s operating category with the supplier." },
      { title: "Typical project uses", text: "Suitable for approved retail displays, presentations, exhibitions, hospitality spaces and interactive installations." },
    ],
  },
  "digital-billboards": {
    title: "Digital Billboards",
    heading: "Make Your Brand Impossible to Ignore",
    description: "Dynamic LED billboard solutions allow businesses to communicate with changing videos, images and promotional content.",
    image: "/WhatsApp Image 2026-12-17 at 19.45.02.jpeg",
    sections: [
      { title: "Dynamic LED advertising", text: "Digital billboards use controlled LED modules to show scheduled graphics, video and campaign content across indoor or outdoor display surfaces." },
      { title: "Display configurations", text: "Size, pixel pitch, brightness and weather protection should be selected according to viewing distance, location and approved supplier specifications." },
      { title: "Applications", text: "Can support retail promotions, roadside advertising, building signage, event displays and high-visibility commercial campaigns." },
    ],
  },
};

export const instant = false;

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products[slug];
  if (!product) return { title: "Product Not Found" };
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) return <main className="container-shell py-24"><h1 className="text-4xl font-black">Product not found</h1><Link className="mt-6 inline-flex text-blue-600" href="/#products">Back to products</Link></main>;

  const whatsapp = `https://wa.me/918421519481?text=${encodeURIComponent(`Hello NextGen, I am interested in ${product.title}. Please share more information.`)}`;

  return (
    <main>
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="container-shell">
          <Link href="/#products" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-600"><ArrowLeft size={16} /> All products</Link>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="eyebrow">NextGen Product Solutions</p>
              <p className="mb-3 font-bold text-slate-500">{product.title}</p>
              <h1 className="section-heading">{product.heading}</h1>
              <p className="section-copy mt-6">{product.description}</p>
              <a className="button-primary mt-8" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Enquire on WhatsApp</a>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={product.image} alt={product.title} fill priority sizes="(max-width: 899px) 100vw, 50vw" /></div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-shell grid gap-8 md:grid-cols-3">
          {product.sections.map((section) => (
            <article key={section.title} className="rounded-2xl border border-slate-200 p-7">
              <h2 className="text-xl font-black">{section.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
