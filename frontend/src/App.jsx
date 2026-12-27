import { useEffect, useState } from "react";

function App() {
  const [backendStatus, setBackendStatus] = useState("checking");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setBackendStatus(data.status || "unknown");
      })
      .catch(() => {
        setBackendStatus("unavailable");
      });
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Kubernetes Mastery</p>
          <h1>Cloud-Native Application</h1>
          <p className="subtitle">
            A production-oriented application evolving from local development
            to Kubernetes and Amazon EKS.
          </p>
        </div>
      </header>

      <main className="app-main">
        <section className="intro-section">
          <h2>Application Architecture</h2>
          <div className="architecture-flow">
            <div className="architecture-card">
              <span className="layer">Frontend</span>
              <strong>React + Vite</strong>
              <p>User interface and client-side application.</p>
            </div>
            <div className="flow-arrow">&rarr;</div>
            <div className="architecture-card">
              <span className="layer">Backend</span>
              <strong>Python + FastAPI</strong>
              <p>Application API and business logic.</p>
            </div>
            <div className="flow-arrow">&rarr;</div>
            <div className="architecture-card">
              <span className="layer">Database</span>
              <strong>PostgreSQL</strong>
              <p>Persistent application data.</p>
            </div>
          </div>
        </section>

        <section className="status-section">
          <h2>Current Development Stage</h2>
          <div className="status-card">
            <span className="status-indicator"></span>
            <div>
              <strong>Frontend &rarr; Backend Connected</strong>
              <p>
                Backend API health status: <strong>{backendStatus}</strong>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
