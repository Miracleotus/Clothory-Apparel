"use client";

import Link from "next/link";
import { ArrowRight, Shirt, ShoppingBag, Gem } from "lucide-react";
import { motion, Variants } from "framer-motion";

const categories = [
  {
    icon: <Shirt size={28} />,
    title: "Sharp Tailoring",
    desc: "Meticulously designed pieces for your dynamic life.",
  },
  {
    icon: <ShoppingBag size={28} />,
    title: "Everyday Basics",
    desc: "Versatile, timeless designs for everyday comfort.",
  },
  {
    icon: <Gem size={28} />,
    title: "Soft Loungewear",
    desc: "The finest sustainable materials for ultimate relaxation.",
  },
];

const whyChooseUs = [
  { title: "Premium Fabrics", desc: "We source only the finest, most comfortable sustainable materials." },
  { title: "Ethical Manufacturing", desc: "We partner with ethical manufacturers for fair trade and sustainable practices." },
  { title: "Timeless Design", desc: "Focusing on versatile pieces that outlast fleeting fast-fashion trends." },
];

const process = [
  { step: "1", title: "In-House Design", desc: "We design timeless, versatile pieces in-house to fit your lifestyle." },
  { step: "2", title: "Ethical Sourcing", desc: "We source the finest sustainable materials and work with expert tailors." },
  { step: "3", title: "Direct Delivery", desc: "We package your order with care and deliver it straight to your doorstep." },
];

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer: Variants = {
  initial: { opacity: 0 },
  whileInView: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function HomePage() {
  return (
    <main className="bg-brand-charcoal text-white font-body">

      {/* HERO */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(ellipse at center, rgba(201, 169, 97, 0.12) 0%, transparent 70%)" }} />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-4xl">
            Style That Speaks for Itself.
          </h1>
          <p className="text-brand-gray max-w-2xl text-lg mb-10 leading-relaxed">
            Discover thoughtfully curated fashion that effortlessly blends everyday comfort with undeniable modern style. Upgrade your wardrobe with Clothory Apparel.
          </p>
          <Link
            href="/shop"
            className="bg-brand-pink text-brand-charcoal px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-brand-pink/90 transition-all inline-flex items-center gap-2 rounded-full"
          >
            Shop the Collection <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      {/* ABOUT SNIPPET */}
      <motion.section 
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        className="max-w-4xl mx-auto px-6 py-24 text-center"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Redefining the Modern Wardrobe
        </h2>
        <p className="text-brand-gray text-lg leading-relaxed">
          At Clothory Apparel, we believe your clothing is an extension of your identity. We are dedicated to creating high-quality, accessible fashion that empowers you to look and feel your absolute best, no matter where the day takes you.
        </p>
      </motion.section>

      {/* CATEGORIES */}
      <section className="bg-white/5 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-6">
              Curated for Your Lifestyle
            </h2>
            <p className="text-brand-gray text-center mb-16 text-lg">
              Explore our meticulously designed collections, tailored to fit every aspect of your dynamic life. From razor-sharp tailoring to the softest loungewear, we have you covered.
            </p>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {categories.map((c) => (
              <motion.div
                variants={staggerItem}
                key={c.title}
                className="border border-white/10 p-6 hover:border-brand-pink/50 transition-all group rounded-2xl bg-white/2 hover:bg-white/5"
              >
                <div className="text-brand-pink mb-4 group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-brand-gray leading-relaxed text-sm">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h2 
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="font-display text-4xl font-bold text-center mb-16"
        >
          The <span className="text-brand-pink">Clothory Difference</span>
        </motion.h2>
        <p className="text-brand-gray text-center max-w-2xl mx-auto mb-16 text-lg">
          We do not just manufacture clothes; we craft lasting experiences. By sourcing premium fabrics, partnering with ethical manufacturers, and focusing on timeless, versatile designs, we ensure that quality, comfort, and conscience are stitched into every single garment.
        </p>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8 text-center"
        >
          {whyChooseUs.map((item) => (
            <motion.div variants={staggerItem} key={item.title} className="flex flex-col items-center gap-4">
              <h3 className="font-display text-xl font-bold">{item.title}</h3>
              <p className="text-brand-gray text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROCESS */}
      <section className="bg-white/5 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="font-display text-4xl font-bold text-center mb-6"
          >
            From Sketch to Your Wardrobe
          </motion.h2>
          <motion.p 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="text-brand-gray text-center mb-16 text-lg"
          >
            Our approach is simple and transparent. We design timeless pieces in-house, source the finest sustainable materials, and work with expert tailors to bring our vision to life. Finally, we package your order with care and deliver it straight to your doorstep.
          </motion.p>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            {process.map((p) => (
              <motion.div variants={staggerItem} key={p.step} className="flex gap-8 items-start border-b border-white/10 pb-8">
                <span className="font-display text-5xl font-bold text-brand-pink/40 shrink-0">
                  {p.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-2">{p.title}</h3>
                  <p className="text-brand-gray leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <motion.section 
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        className="py-32 px-6 text-center"
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
          Ready to Elevate Your Everyday Look?
        </h2>
        <p className="text-brand-gray max-w-xl mx-auto mb-10 text-lg">
          Join the Clothory community today. Subscribe to our newsletter to receive exclusive updates, styling tips, and 15% off your very first order.
        </p>
        <Link
          href="#subscribe"
          className="bg-brand-pink text-brand-charcoal px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-brand-pink/90 transition-all inline-block rounded-full"
        >
          Join the List
        </Link>
      </motion.section>

    </main>
  );
}