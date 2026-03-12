import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-brand">
          <span>Innov</span>
        </div>
        <ul className="navbar-links">
          <li><a href="#" className="active">Dashboard</a></li>
          <li><a href="#">Projets</a></li>
          <li><a href="#">Équipe</a></li>
          <li>
            <button className="btn btn-primary">Nouveau projet</button>
          </li>
        </ul>
      </nav>

      <main className="main container">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Vue d'ensemble de vos projets et activités</p>
        </div>

        <div className="stats-grid">
          <div className="card stat-card">
            <span className="label">Projets actifs</span>
            <span className="value">12</span>
            <span className="change positive">+2 ce mois</span>
          </div>
          <div className="card stat-card">
            <span className="label">Tâches complétées</span>
            <span className="value">148</span>
            <span className="change positive">+23%</span>
          </div>
          <div className="card stat-card">
            <span className="label">Membres</span>
            <span className="value">8</span>
            <span className="change positive">+1 nouveau</span>
          </div>
          <div className="card stat-card">
            <span className="label">Temps moyen</span>
            <span className="value">3.2j</span>
            <span className="change negative">-0.5j</span>
          </div>
        </div>

        <div className="content-grid">
          <div className="card">
            <h2>Projets récents</h2>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Statut</th>
                    <th>Progression</th>
                    <th>Échéance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Refonte UI</strong></td>
                    <td><span className="badge badge-primary">En cours</span></td>
                    <td>72%</td>
                    <td className="text-muted">15 avr. 2026</td>
                  </tr>
                  <tr>
                    <td><strong>API v2</strong></td>
                    <td><span className="badge">Planifié</span></td>
                    <td>15%</td>
                    <td className="text-muted">30 mai 2026</td>
                  </tr>
                  <tr>
                    <td><strong>App mobile</strong></td>
                    <td><span className="badge badge-primary">En cours</span></td>
                    <td>45%</td>
                    <td className="text-muted">20 juin 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h2>Activité récente</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-dot" />
                <div className="activity-content">
                  <p><strong>Marie</strong> a terminé la maquette Figma</p>
                  <time>il y a 2h</time>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot" />
                <div className="activity-content">
                  <p><strong>Lucas</strong> a pushé 3 commits sur <code>main</code></p>
                  <time>il y a 4h</time>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot" />
                <div className="activity-content">
                  <p><strong>Léa</strong> a créé le projet App mobile</p>
                  <time>hier</time>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot" />
                <div className="activity-content">
                  <p><strong>Tom</strong> a ajouté 2 endpoints API</p>
                  <time>hier</time>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
