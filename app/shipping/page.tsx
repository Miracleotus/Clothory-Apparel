"use client";

import { motion } from "framer-motion";

export default function ShippingPage() {
  return (
    <main className="bg-brand-charcoal text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-10 leading-tight">
          Shipping Policy
        </h1>

        <section className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Processing and Delivery Timelines</h2>
          <p className="text-brand-gray text-lg leading-relaxed">
            Clothory Apparel processes and dispatches all orders within 1-2 business days. During checkout, you may select between standard shipping (estimated 3-5 business days) and expedited shipping (estimated 1-2 business days).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Tracking and International Orders</h2>
          <p className="text-brand-gray text-lg leading-relaxed">
            As soon as your package leaves our facility, you will receive a confirmation email containing your tracking number. While we primarily ship domestically, we do service select international locations. Please be aware that international customers are solely responsible for any applicable customs duties, taxes, or import fees.
          </p>
        </section>
      </motion.div>
    </main>
  );
}