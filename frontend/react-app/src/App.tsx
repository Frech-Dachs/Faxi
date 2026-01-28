export default function App() {
  return (
    <div className="app">
      <header className="header">
        <span className="logo">Faxi</span>
        <span className="subtitle">Family rides, safely</span>
      </header>

      <main className="main">
        {/* Swap these screens manually while building */}
        <ChildScreen />
        {/* <GuardianScreen /> */}
      </main>

      <nav className="bottom-nav">
        <button className="nav-btn active">Home</button>
        <button className="nav-btn">Trips</button>
        <button className="nav-btn">Profile</button>
      </nav>
    </div>
  );
}

/* ---------------- Screens ---------------- */

function ChildScreen() {
  return (
    <section className="screen">
      <h1 className="screen-title">Request a Ride</h1>

      <div className="card">
        <label className="label">Pickup location</label>
        <div className="input placeholder">School entrance</div>

        <label className="label">Destination</label>
        <div className="input placeholder">Home</div>

        <label className="label">Who should pick you up?</label>
        <div className="input placeholder">Mom</div>

        <button className="primary-btn">Request Pickup</button>
      </div>

      <div className="map-placeholder">Map</div>
    </section>
  );
}

function GuardianScreen() {
  return (
    <section className="screen">
      <h1 className="screen-title">Incoming Requests</h1>

      <div className="card">
        <div className="row space-between">
          <strong>Alex</strong>
          <span className="status">Waiting</span>
        </div>

        <div className="trip-info">
          <span>📍 School</span>
          <span>➡️ Home</span>
        </div>

        <div className="row">
          <button className="secondary-btn">Decline</button>
          <button className="primary-btn">Accept</button>
        </div>
      </div>

      <div className="map-placeholder">Map</div>
    </section>
  );
}
