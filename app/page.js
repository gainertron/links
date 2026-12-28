import BackgroundEffect from './background-effect';
import WeightChart from './weight-chart';

export default function Home() {
  return (
    <main className="page">
      <BackgroundEffect />
      <div className="profile-card">
        <div className="profile-header">
          <img
            className="profile-header__avatar"
            src="/images/f28ce51b-91fc-4740-b6ab-bc5e0c9a489f_IMG-4483.jpeg.webp"
            alt="Gainertron Avatar"
          />
        </div>
        <h1>GainerTron</h1>
      </div>
      <div className="page-card chart-card">
        <WeightChart />
      </div>
      <section className="links-section" aria-labelledby="links-title">
        <h2 id="links-title">Links</h2>
        <ul className="links-list">
          <li className="page-card link-card"><a className="link-button" href="https://www.instagram.com/gainertron" target="_blank" rel="noreferrer">Instagram</a></li>
          <li className="page-card link-card"><a className="link-button" href="https://bsky.app/profile/gainertron.bsky.social" target="_blank" rel="noreferrer">Bluesky</a></li>
          <li className="page-card link-card"><a className="link-button" href="https://app.grommr.com/@/GainerTron" target="_blank" rel="noreferrer">Grommr</a></li>
        </ul>
      </section>
    </main>
  );
}
