"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const products = [
	{
		slug: "switchable-smart-film",
		number: "01",
		title: "Switchable Smart Film",
		heading: "Privacy at the Touch of a Button",
		copy: "Self-adhesive PDLC smart film transforms suitable glass surfaces between transparent and opaque states using electrical power.",
		image: "/phim-dan-kinh-thong-minh (7)(1)(1).jpg",
		features: [
			"Existing glass retrofit",
			"Instant privacy control",
			"Residential and commercial use",
		],
	},
	{
		slug: "transparent-led-display",
		number: "02",
		title: "Transparent LED Display",
		heading: "Digital Displays Without Blocking the View",
		copy: "Transparent LED displays combine digital advertising with see-through glass surfaces for storefronts, facades and modern commercial interiors.",
		image: "/transparent-led-product.jpg",
		features: [
			"High-impact digital content",
			"See-through display surface",
			"Indoor and outdoor configurations",
		],
	},
	{
		slug: "utd-projection-film",
		number: "03",
		title: "UTD Projection Film",
		heading: "Turn Glass into a Projection Surface",
		copy: "A specialised projection film for displaying projected content on suitable glass surfaces. Detailed specifications will follow supplier confirmation.",
		image: "/utd-product.jpg",
		features: [
			"Projected glass display",
			"Suitable for retail and exhibition",
			"Project-specific configuration",
		],
	},
	{
		slug: "digital-billboards",
		number: "04",
		title: "Digital Billboards",
		heading: "Make Your Brand Impossible to Ignore",
		copy: "Dynamic LED billboard solutions communicate through videos, images and changing content for strong outdoor and indoor brand visibility.",
		image: "/WhatsApp Image 2026-12-17 at 19.45.02.jpeg",
		features: [
			"Dynamic advertising",
			"Indoor and outdoor applications",
			"Custom display configurations",
		],
	},
];

const reels = [
	["/Reel1.mp4", "Smart Film Demonstration"],
	["/Reel2.mp4", "Transparent LED Display"],
	["/Reel3.mp4", "Projection Film"],
	["/Reel4.mp4", "Digital Billboard"],
];

export default function Home() {
	return (
		<main id="home">
			<section className="relative isolate overflow-hidden border-b border-slate-100">
				<video
					className="absolute inset-0 h-full w-full object-cover"
					style={{ zIndex: 0 }}
					autoPlay
					loop
					muted
					playsInline
					preload="metadata"
					aria-label="NextGen smart film and LED technology demonstration"
				>
					<source src="/NextGenSmartFilmHeroSectionVideo.mp4" type="video/mp4" />
				</video>
				<div
					className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,.78)_0%,rgba(15,23,42,.58)_48%,rgba(15,23,42,.18)_100%)]"
					style={{ zIndex: 1 }}
				/>
				<div className="container-shell hero-grid hero-full relative" style={{ zIndex: 2 }}>
					<div className="hero-copy">
						<p className="eyebrow">Smart Film & LED Display Solutions</p>
						<h1 className="hero-title text-white">
							Transforming Glass.
							<br />
							<span className="text-sky-300">Redefining Displays.</span>
						</h1>
						<p className="dark-body-copy mt-7 max-w-xl text-lg leading-8 text-white">
							Discover next-generation smart glass privacy and digital display
							technology for residential, commercial and industrial spaces.
						</p>
						<div className="mt-9 flex flex-wrap gap-3">
							<Link
								className="button-primary"
								href="#products"
							>
								Explore Products{" "}
								<ArrowRight size={18} />
							</Link>
							<a
								className="button-secondary"
								href="https://wa.me/918421519481?text=Hello%20NextGen%2C%20I%20would%20like%20to%20know%20more%20about%20your%20solutions."
								target="_blank"
								rel="noreferrer"
							>
								<MessageCircle size={18} /> WhatsApp Us
							</a>
						</div>
					</div>
				</div>
			</section>

			<section id="products" className="py-24">
				<div className="container-shell">
					<p className="eyebrow">Our Products</p>
					<div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
						<h2 className="section-heading">
							Technology built around how you use space.
						</h2>
						<p className="section-copy max-w-md">
							Explore practical smart film and LED solutions for privacy,
							communication and modern visual experiences.
						</p>
					</div>
					<div className="product-grid mt-12">
						{products.map((product) => (
							<article key={product.slug} className="product-card relative h-full cursor-pointer">
								<Link href={`/products/${product.slug}`} aria-label={`View ${product.title}`} className="absolute inset-0 z-10" />
								<div className="product-card-media">
									<Image
										src={product.image}
										alt={product.title}
										fill
										sizes="(max-width: 680px) 100vw, 50vw"
									/>
								</div>
								<div className="p-7 sm:p-8">
									<p className="mb-3 text-xs font-black tracking-[0.18em] text-blue-600">
										PRODUCT {product.number}
									</p>
									<p className="text-sm font-bold text-slate-500">
										{product.title}
									</p>
									<h3 className="mt-2 text-3xl font-black tracking-[-0.04em]">
										{product.heading}
									</h3>
									<p className="mt-4 leading-7 text-slate-600">
										{product.copy}
									</p>
									<div className="mt-6 grid gap-3">
										{product.features.map((feature) => (
											<p className="feature-check" key={feature}>
												{feature}
											</p>
										))}
									</div>
									<Link
										className="relative z-20 mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-black text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md group"
										href={`/products/${product.slug}`}
									>
										View Product <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
									</Link>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			<section id="about" className="border-y border-slate-200 bg-slate-50 py-24">
				<div className="container-shell grid items-center gap-12 md:grid-cols-[.9fr_1.1fr]">
					<div className="relative aspect-[4/3] overflow-hidden rounded-2xl" style={{ position: "relative" }}>
						<Image
							src="/WhatsApp Image 2026-12-17 at 19.30.32.jpeg"
							alt="NextGen smart glass and LED solutions"
							fill
							sizes="(max-width: 899px) 100vw, 45vw"
						/>
					</div>
					<div>
						<p className="eyebrow">About NextGen</p>
						<h2 className="section-heading">
							Bringing smart glass and display technology together.
						</h2>
						<p className="section-copy mt-6">
							NextGen Smart Film & LED specialises in smart film technology and
							advanced LED display solutions. We help residential, commercial and
							industrial customers explore modern privacy and digital display
							technologies through product consultation, supply and installation
							support.
						</p>
						<div className="mt-8 grid gap-4 sm:grid-cols-3">
							{[
								"Smart Film Technology",
								"Advanced LED Solutions",
								"Project-Based Installation",
							].map((item) => (
								<div
									key={item}
									className="rounded-xl border border-slate-200 bg-white p-5 text-sm font-black"
								>
									{item}
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section className="py-24">
				<div className="container-shell">
					<div className="mb-10 flex items-end justify-between gap-6">
						<div>
							<p className="eyebrow">Reels & Videos</p>
							<h2 className="section-heading">
								See the technology in action.
							</h2>
						</div>
					</div>
					<div className="reel-grid">
						{reels.map(([video, title]) => (
							<div
								className="reel-card"
								key={title}
								onMouseEnter={(event) => {
									const reel = event.currentTarget.querySelector<HTMLVideoElement>("video");
									if (!reel) return;
									reel.style.opacity = "1";
									reel.muted = false;
									reel.volume = 0;
									void reel.play().then(() => {
										const started = performance.now();
										const fadeIn = (now: number) => {
												reel.volume = Math.max(0, Math.min(0.7, ((now - started) / 180) * 0.7));
											if (now - started < 180) requestAnimationFrame(fadeIn);
										};
										requestAnimationFrame(fadeIn);
									}).catch(() => {
										reel.muted = true;
										void reel.play();
									});
								}}
								onMouseLeave={(event) => {
									const reel = event.currentTarget.querySelector<HTMLVideoElement>("video");
									if (!reel) return;
									reel.style.opacity = "0";
									const startingVolume = reel.volume;
									const started = performance.now();
									const fadeOut = (now: number) => {
										reel.volume = Math.max(0, startingVolume * (1 - (now - started) / 180));
										if (now - started < 180) requestAnimationFrame(fadeOut);
									};
									requestAnimationFrame(fadeOut);
									window.setTimeout(() => {
										reel.pause();
										reel.currentTime = 0;
										reel.style.opacity = "1";
									}, 180);
								}}
							>
								<video
									className="absolute inset-0 h-full w-full object-cover transition-opacity duration-180"
									loop
									preload="metadata"
									playsInline
									aria-label={title}
								>
									<source src={video} type="video/mp4" />
								</video>
							</div>
						))}
					</div>
				</div>
			</section>

			<section id="contact" className="dark-section bg-slate-950 py-24 text-white">
				<div className="container-shell grid gap-12 md:grid-cols-[.8fr_1.2fr]">
					<div>
						<p className="eyebrow">Start a Project</p>
						<h2 className="section-heading">
							Let’s find the right solution for your space.
						</h2>
						<p className="dark-body-copy mt-6 max-w-md leading-7">
							Share your requirement and our team can help you understand the
							next steps, suitable products and project options.
						</p>
						<div className="mt-8 grid gap-3 text-sm">
							<a
								className="flex items-center gap-3 text-slate-300"
								href="tel:+918421519481"
							>
								+91 84215 19481
							</a>
							<a
								className="flex items-center gap-3 text-slate-300"
								href="mailto:nextgensmartfilm@gmail.com"
							>
								nextgensmartfilm@gmail.com
							</a>
						</div>
					</div>
					<div className="rounded-2xl bg-white p-6 text-slate-900 sm:p-8">
						<ContactForm />
					</div>
				</div>
			</section>
		</main>
	);
}
