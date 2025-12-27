import React, { useState } from 'react';
import ReportIncidentForm from './components/ReportIncidentForm';
import IncidentList from './components/IncidentList';
import './App.css';

function App() {
    const [view, setView] = useState('feed'); // 'feed', 'report', 'admin'

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>🚨 ResQ: Crisis Response Platform</h1>
                <p>Real-time Crowdsourced Incident Reporting</p>

                <nav className="app-nav">
                    <button
                        className={`nav-btn ${view === 'report' ? 'active' : ''}`}
                        onClick={() => setView('report')}
                    >
                        📢 Report Incident
                    </button>
                    <button
                        className={`nav-btn ${view === 'feed' ? 'active' : ''}`}
                        onClick={() => setView('feed')}
                    >
                        🔥 Live Feed
                    </button>
                    <button
                        className={`nav-btn ${view === 'admin' ? 'active' : ''}`}
                        onClick={() => setView('admin')}
                    >
                        🛡️ Admin Panel
                    </button>
                </nav>
            </header>

            <main className="app-main">
                {view === 'report' && (
                    <div className="section-report" style={{ margin: '0 auto' }}>
                        <ReportIncidentForm />
                    </div>
                )}

                {view === 'feed' && (
                    <div className="section-feed">
                        <IncidentList />
                    </div>
                )}

                {view === 'admin' && (
                    <div className="section-admin">
                        <IncidentList isAdmin={true} />
                    </div>
                )}
            </main>

            <footer className="app-footer">
                <p>Built for the Hackathon • Live Updates Enabled ⚡</p>
            </footer>
        </div>
    );
}

export default App;
