import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Clothory Apparel",
  description: "Terms and Conditions for Clothory Apparel.",
};

export default function TermsPage() {
  return (
    <main className="bg-brand-charcoal text-white font-body pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-10 leading-tight">Terms and Conditions</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Website Usage</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              Welcome to Clothory Apparel. By accessing, browsing, or purchasing from our website, you agree to be bound by these Terms and Conditions. All digital content, graphic designs, text, and logos displayed on this site are the exclusive intellectual property of Clothory Apparel.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Order Adjustments and Liability</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              We reserve the right to update product availability, modify pricing, refuse service, or cancel orders at our sole discretion (particularly in instances of suspected fraud or pricing inaccuracies). Clothory Apparel shall not be held liable for any direct or indirect damages arising from the use of our products or website.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}