import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Clothory Apparel",
  description: "Privacy Policy for Clothory Apparel.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-brand-charcoal text-white font-body pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-10 leading-tight">Privacy Policy</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Information Collection and Use</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              At Clothory Apparel, protecting your privacy is our highest priority. We collect personal information, including your name, email address, shipping destination, and payment details, strictly to process your transactions and enhance your shopping experience. We employ industry-standard encryption protocols to ensure your data is secure during checkout.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Data Sharing</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              We absolutely do not sell, rent, or trade your personal data to unauthorized third parties. By utilizing our website, you consent to our collection and usage of this data as explicitly outlined in this policy.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}