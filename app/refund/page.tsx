import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | Clothory Apparel",
  description: "Refund Policy for Clothory Apparel.",
};

export default function RefundPage() {
  return (
    <main className="bg-brand-charcoal text-white font-body pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-10 leading-tight">Refund Policy</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Returns and Exchanges</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              We want you to be thrilled with your Clothory Apparel purchase. If you are not entirely satisfied, we gladly accept returns and exchanges within 30 days of the delivery date. To be eligible, items must remain unworn, unwashed, and in their original condition with all brand tags securely attached.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Refund Processing</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              Once our warehouse receives and inspects your returned item, we will automatically process your refund to the original method of payment. Please allow 5-7 business days for the funds to appear in your account. Note that original shipping costs are non-refundable.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}