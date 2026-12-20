import DiamondLink from "@/components/ui/DiamondLink";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero__decoration hero__decoration--left" />
        <div className="hero__decoration hero__decoration--right" />

        <div className="hero__left">
          <DiamondLink
            href="#discover"
            label="DISCOVER AI"
            direction="left"
          />
        </div>

        <div className="hero__content">
          <h1 className="hero__title">
            Sophisticated skincare
          </h1>
        </div>

        <div className="hero__right">
          <DiamondLink
            href="/testing"
            label="TAKE TEST"
          />
        </div>

        <p className="hero__description">
          Explore a personalized approach to skincare
          through AI-inspired technology.
        </p>
      </section>

      <section id="discover" className="discover">
        <h2>Discover your skincare journey</h2>

        <p>
          Get started with our interactive skincare
          analysis experience.
        </p>

        <DiamondLink
          href="/testing"
          label="GET STARTED"
        />
      </section>
    </main>
  );
}