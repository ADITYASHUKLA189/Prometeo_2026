import React, { useEffect, useState } from 'react';
import { getIncidents } from '../services/api';
import socket from '../socket/socket';
import IncidentItem from './IncidentItem';
import '../styles/IncidentList.css';

const IncidentList = ({ isAdmin }) => {
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial Fetch
    useEffect(() => {
        fetchIncidents();
    }, []);

    // Socket.IO Listeners
    useEffect(() => {
        // Connect socket on mount
        socket.connect();

        const handleNewIncident = (newIncident) => {
            console.log("Socket: New Incident", newIncident);
            setIncidents(prev => [newIncident, ...prev]);
        };

        const handleUpdateIncident = (updatedIncident) => {
            console.log("Socket: Updated Incident", updatedIncident);
            setIncidents(prev => prev.map(item =>
                item._id === updatedIncident._id ? updatedIncident : item
            ));
        };

        socket.on('incident:new', handleNewIncident);
        socket.on('incident:updated', handleUpdateIncident);

        // Cleanup
        return () => {
            socket.off('incident:new', handleNewIncident);
            socket.off('incident:updated', handleUpdateIncident);
            socket.disconnect();
        };
    }, []);

    const fetchIncidents = async () => {
        try {
            const data = await getIncidents();
            setIncidents(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError("Failed to load incidents");
            setLoading(false);
        }
    };

    if (loading) return <div className="incident-feed-container"><p>Loading live feed...</p></div>;
    if (error) return <div className="incident-feed-container"><p className="message error">{error}</p></div>;

    return (
        <div className="incident-feed-container">
            <h2>{isAdmin ? '🛡️ Admin Dashboard' : '🔥 Live Incident Feed'} ({incidents.length})</h2>

            <div className="incident-list">
                {incidents.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#666' }}>No incidents reported yet. Stay safe!</p>
                ) : (
                    incidents.map(incident => (
                        <IncidentItem key={incident._id} incident={incident} isAdmin={isAdmin} />
                    ))
                )}
            </div>
        </div>
    );
};

export default IncidentList;
