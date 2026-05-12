import { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Attan Asia",
  description: "Get in touch with Attan Asia for support, sizing advice, or to say hello.",
};

export default function ContactPage() {
  return (
    <main className="bg-brand-charcoal text-white font-body pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">

        <div>
          <h1 className="font-display text-5xl font-bold mb-6">Let&apos;s Get in Touch</h1>
          <p className="text-brand-gray leading-relaxed text-lg mb-12">
            Whether you have a question about an existing order, need personalized sizing advice, or simply want to say hello, our dedicated support team is always here to assist you.
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="font-display text-2xl font-bold mb-4 text-brand-pink">Customer Support</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-brand-pink mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-brand-gray mb-1">Email</p>
                    <a
                      href="mailto:help@attanasia.com"
                      className="text-white hover:text-brand-pink transition-colors underline underline-offset-2"
                    >
                      help@attanasia.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-brand-pink mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-brand-gray mb-1">Phone</p>
                    <a
                      href="tel:+234"
                      className="text-white hover:text-brand-pink transition-colors"
                    >
                      +234
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-brand-pink mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-brand-gray mb-1">Address</p>
                    <address className="not-italic text-white leading-relaxed">
                      3, Ochieze Street<br />
                      Upper Iweka<br />
                      Onitsha South L.G.A<br />
                      Anambra, Nigeria
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-brand-pink mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-brand-gray mb-1">Business Hours</p>
                    <p className="text-white">Monday – Friday, 9:00 AM – 6:00 PM</p>
                    <p className="text-brand-gray text-sm mt-1">We respond to all inquiries within 24 business hours.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
          <h2 className="font-display text-3xl font-bold mb-6">Send Us a Message</h2>
          <p className="text-brand-gray mb-8">
            Fill out the form below and a member of the Attan Asia team will get back to you shortly.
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
              <input type="text" id="order" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-pink transition-colors" placeholder="#AA-12345" />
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
