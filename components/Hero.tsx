import { Frame } from "@/components/Frame";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="wrap hero-grid">
        <Frame className="hero-copy">
          <p className="chip">
            <span className="rec" aria-hidden="true" />
            01 / {site.kicker}
          </p>
          <h1 id="home-title">{site.brandName}</h1>
          <p className="tagline">{site.tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-cobalt" href="#video">
              View the work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Start a project
            </a>
          </div>
          <ul className="hero-tags">
            <li>9:16</li>
            <li>16:9</li>
            <li>Image</li>
            <li>Audio</li>
          </ul>
        </Frame>
        <aside className="readout" aria-hidden="true">
          <Frame className="readout-card">
            <p className="chip">Sys</p>
            <ul>
              <li>
                <span>Format</span>
                <span>9:16 / 16:9</span>
              </li>
              <li>
                <span>Media</span>
                <span>Video image audio</span>
              </li>
              <li>
                <span>Status</span>
                <span>Open</span>
              </li>
            </ul>
          </Frame>
        </aside>
      </div>
    </section>
  );
}
