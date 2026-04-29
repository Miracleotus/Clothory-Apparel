import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Clothory Apparel",
  description: "Learn more about Clothory Apparel, our story, mission, and vision.",
};

export default function AboutPage() {
  return (
    <main className="bg-brand-charcoal text-white font-body pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-12 text-center">About Us</h1>
        
        <div className="space-y-16">
          <section>
            <h2 className="font-display text-3xl font-bold mb-4 text-brand-pink">Our Story</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              Clothory Apparel was born out of a simple, universal frustration: finding clothing that is simultaneously stylish, high-quality, and reasonably priced often feels impossible. We set out to bridge that gap in the market. What started as a small, passionate design project has rapidly grown into a lifestyle brand that celebrates individuality and confidence through fashion.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold mb-4 text-brand-pink">Our Mission</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              Our mission is to provide confidence-boosting, premium apparel that fits seamlessly into the lives of dynamic individuals. We are committed to maintaining ethical production standards and offering transparent pricing so you never have to choose between your values and your style.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold mb-4 text-brand-pink">Our Vision</h2>
            <p className="text-brand-gray leading-relaxed text-lg">
              We aim to become a globally recognized staple in the modern wardrobe, inspiring a dedicated community of fashion-forward thinkers who prioritize exceptional quality over fleeting fast-fashion trends.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}