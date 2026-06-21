function Home() {
  const isLoggedIn = !!localStorage.getItem("user");

  return (
    <div className="home">
      {!isLoggedIn ? (
        <div className="welcome-section">
          <img
            src="https://img.magnific.com/free-vector/3d-earth-graphic-symbolizing-global-trade-illustration_456031-131.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Import World Hub"
            className="welcome-logo"
          />

          <h1>Welcome to Import World Hub</h1>

          <p>
            Discover products imported from different
            countries around the world.
          </p>
        </div>
      ) : (
        <>
          <div className="title-section">
            <img
              src="https://cdn-icons-png.flaticon.com/512/44/44386.png"
              alt="Globe"
              className="globe-icon"
            />

            <h1>Import World Hub</h1>
          </div>

          <p>
            Explore products imported from
            different countries around the world.
          </p>

          <div className="countries">
            <h2>Top Import Countries</h2>

            <ul>
              <li>
                <strong>🇺🇸 USA</strong><br />
                Advanced medical equipment, software
                products, and innovative technologies.
              </li>

              <li>
                <strong>🇯🇵 Japan</strong><br />
                Famous for high-quality electronics,
                robotics, and automobile components.
              </li>

              <li>
                <strong>🇩🇪 Germany</strong><br />
                Known for industrial machinery,
                engineering products, and automobiles.
              </li>

              <li>
                <strong>🇦🇪 Dubai</strong><br />
                Popular for gold jewelry, luxury goods,
                perfumes, and international trade.
              </li>

              <li>
                <strong>🇦🇪 UAE</strong><br />
                Leading exporter of premium dates,
                perfumes, and petroleum products.
              </li>

              <li>
                <strong>🇦🇺 Australia</strong><br />
                Famous for wool, almonds, agricultural
                products, and natural resources.
              </li>

              <li>
                <strong>🇮🇷 Iran</strong><br />
                Known for saffron, pistachios,
                carpets, petrochemical products,
                and rich cultural exports.
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;