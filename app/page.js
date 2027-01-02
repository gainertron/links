import WeightChart from "./weight-chart";

export default function Home() {
  return (
    <main className="page">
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
      <div className="intro-text">
        <p>
          Thanks for visiting. Here is all my gainer related content around the
          internet. Feel free to explore my fingerprint in the community and
          follow my weight gain journey.
        </p>
      </div>
      <section aria-labelledby="weight-title">
        <h2 id="weight-title">Weight</h2>
        <div className="page-card chart-card">
          <WeightChart />
        </div>
      </section>
      <section className="links-section" aria-labelledby="links-title">
        <h2 id="links-title">Links</h2>
        <ul className="links-list">
          <li className="page-card link-card">
            <a
              className="link-button"
              href="https://www.instagram.com/gainertron"
              target="_blank"
              rel="noreferrer"
            >
              <span>Instagram</span>
              <span className="link-button__url">
                https://www.instagram.com/gainertron
              </span>
            </a>
          </li>
          <li className="page-card link-card">
            <a
              className="link-button"
              href="https://bsky.app/profile/gainertron.bsky.social"
              target="_blank"
              rel="noreferrer"
            >
              <span>Bluesky</span>
              <span className="link-button__url">
                https://bsky.app/profile/gainertron.bsky.social
              </span>
            </a>
          </li>
          <li className="page-card link-card">
            <a
              className="link-button"
              href="https://app.grommr.com/@/GainerTron"
              target="_blank"
              rel="noreferrer"
            >
              <span>Grommr</span>
              <span className="link-button__url">
                https://app.grommr.com/@/GainerTron
              </span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
