export default function Home() {
  return (
    <main className="page">
      <div className="profile-header">
        <img
          className="profile-header__avatar"
          src="/images/f28ce51b-91fc-4740-b6ab-bc5e0c9a489f_IMG-4483.jpeg.webp"
          alt="Gainertron Avatar"
        />
      </div>
      <h1>GainerTron</h1>
      <ul className="links-list">
        <li><a className="link-button" href="https://www.instagram.com/gainertron" target="_blank" rel="noreferrer">Instagram</a></li>
        <li><a className="link-button" href="https://bsky.app/profile/gainertron.bsky.social" target="_blank" rel="noreferrer">Bluesky</a></li>
        <li><a className="link-button" href="https://app.grommr.com/@/GainerTron" target="_blank" rel="noreferrer">Grommr</a></li>
      </ul>
    </main>
  );
}
