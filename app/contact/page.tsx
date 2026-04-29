import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Clothory Apparel",
  description: "Get in touch with Clothory Apparel for support, sizing advice, or to say hello.",
};

export default function ContactPage() {
  return (
    <main className="bg-brand-charcoal text-white font-body pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
        
        <div>
          <h1 className="font-display text-5xl font-bold mb-6">Let’s Get in Touch</h1>
          <p className="text-brand-gray leading-relaxed text-lg mb-12">
            Whether you have a question about an existing order, need personalized sizing advice, or simply want to say hello, our dedicated support team is always here to assist you.
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="font-display text-2xl font-bold mb-3 text-brand-pink">Customer Support</h2>
              <p className="text-brand-gray leading-relaxed">
                Reach out to us via email at <a href="mailto:support@clothoryapparel.com" className="text-white hover:text-brand-pink underline">support@clothoryapparel.com</a>.<br />
                Our operating hours are Monday through Friday, 9:00 AM to 6:00 PM (EST). We strive to respond to all inquiries within 24 business hours.
              </p>
            </section>
          </div>
        </div>

        <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
          <h2 className="font-display text-3xl font-bold mb-6">Send Us a Message</h2>
          <p className="text-brand-gray mb-8">
            Fill out the form below with your name, email address, order number (if applicable), and your message. A member of the Clothory team will get back to you shortly.
          </p>
          
          <form className="space-y-5" action="#" method="POST">
            <div>
              <label htmlFor="name" className="block text-sm font-bold mb-2">Name</label>
              <input type="text" id="name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-pink transition-colors" placeholder="Your Name" required />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold mb-2">Email Address</label>
              <input type="email" id="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-pink transition-colors" placeholder="you@example.com" required />
            </div>
            <div>
              <label htmlFor="order" className="block text-sm font-bold mb-2">Order Number (Optional)</label>
              <input type="text" id="order" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-pink transition-colors" placeholder="#CTH-12345" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-bold mb-2">Message</label>
              <textarea id="message" rows={5} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-pink transition-colors" placeholder="How can we help you?" required></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-pink text-brand-charcoal font-bold tracking-widest uppercase text-sm py-4 rounded-lg hover:bg-brand-pink/90 transition-colors">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}