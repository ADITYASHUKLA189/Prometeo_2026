import React, { useState } from 'react';
import { upvoteIncident, updateIncidentStatus } from '../services/api';

const IncidentItem = ({ incident, isAdmin }) => {
    const [upvoting, setUpvoting] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    // Optimistic UI state locally if needed, but for now we will rely on socket
    // User requested optimistic, so let's add local state that updates immediately
    const [localUpvotes, setLocalUpvotes] = useState(incident.upvotes);

    // Sync local state if prop changes from socket
    React.useEffect(() => {
        setLocalUpvotes(incident.upvotes);
    }, [incident.upvotes]);

    const handleUpvote = async () => {
        if (upvoting) return;

        setUpvoting(true);
        // Optimistic update
        setLocalUpvotes(prev => prev + 1);

        try {
            await upvoteIncident(incident._id);
        } catch (error) {
            console.error(error);
            // Revert on error
            setLocalUpvotes(prev => prev - 1);
            alert("Failed to upvote");
        } finally {
            setUpvoting(false);
        }
    };

    const handleStatusUpdate = async (newStatus) => {
        if (updatingStatus) return;
        setUpdatingStatus(true);
        try {
            // Import this dynamically or assume it's imported at top (need to fix imports)
            await updateIncidentStatus(incident._id, newStatus);
        } catch (error) {
            console.error(error);
            alert("Failed to update status");
        } finally {
            setUpdatingStatus(false);
        }
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    return (
        <div className={`incident - card severity - ${incident.severity} `}>
            <div className="card-header">
                <span className="incident-type">{incident.type}</span>
                <span className={`incident - status status - ${incident.status} `}>
                    {incident.status}
                </span>
            </div>

            <div className="incident-location">
                📍 {Number(incident.location.lat).toFixed(4)}, {Number(incident.location.lng).toFixed(4)}
            </div>

            <p className="incident-desc">{incident.description}</p>

            {incident.mediaUrl && (
                <div style={{ margin: '0.5rem 0' }}>
                    <a href={incident.mediaUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9em' }}>
                        View Attached Media
                    </a>
                </div>
            )}

            <div className="card-footer">
                <span className="timestamp">{formatDate(incident.createdAt)}</span>

                <div className="actions">
                    {!isAdmin && (
                        <button
                            className="btn-upvote"
                            onClick={handleUpvote}
                            disabled={upvoting}
                        >
                            👍 {localUpvotes} Upvotes
                        </button>
                    )}

                    {isAdmin && (
                        <div className="admin-actions">
                            <button onClick={() => handleStatusUpdate('verified')} disabled={updatingStatus}>✅ Verify</button>
                            <button onClick={() => handleStatusUpdate('resolved')} disabled={updatingStatus}>🏁 Resolve</button>
                            <button onClick={() => handleStatusUpdate('spam')} disabled={updatingStatus}>🚫 Spam</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default IncidentItem;
