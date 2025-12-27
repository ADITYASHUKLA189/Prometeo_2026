import React, { useState } from 'react';
import { createIncident } from '../services/api';
import '../styles/ReportForm.css';

const ReportIncidentForm = () => {
    const [formData, setFormData] = useState({
        type: 'General',
        description: '',
        lat: '',
        lng: '',
        mediaUrl: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleGeoLocate = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setFormData(prev => ({
                        ...prev,
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    }));
                    setLoading(false);
                },
                (error) => {
                    console.error(error);
                    setLoading(false);
                    alert("Unable to retrieve your location");
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const result = await createIncident(formData);

            if (result.isDuplicate) {
                setMessage({ type: 'success', text: 'Similar incident found! We upvoted the existing report instead of creating a duplicate.' });
            } else {
                setMessage({ type: 'success', text: 'Incident reported successfully!' });
            }

            // Clear form
            setFormData({
                type: 'General',
                description: '',
                lat: '',
                lng: '',
                mediaUrl: ''
            });
        } catch (error) {
            setMessage({ type: 'error', text: error.message || 'Failed to report incident' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-form-container">
            <h2>Report Incident</h2>

            {message && (
                <div className={`message ${message.type}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Incident Type</label>
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="form-control"
                    >
                        <option value="General">General</option>
                        <option value="Fire">Fire</option>
                        <option value="Accident">Accident</option>
                        <option value="Flood">Flood</option>
                        <option value="Medical">Medical</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        className="form-control"
                        rows="3"
                        placeholder="Describe the situation..."
                    />
                </div>

                <div className="form-group">
                    <label>Location (Lat, Lng)</label>
                    <div className="geo-row">
                        <input
                            type="number"
                            name="lat"
                            placeholder="Lat"
                            value={formData.lat}
                            onChange={handleChange}
                            required
                            step="any"
                            className="form-control"
                        />
                        <input
                            type="number"
                            name="lng"
                            placeholder="Lng"
                            value={formData.lng}
                            onChange={handleChange}
                            required
                            step="any"
                            className="form-control"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleGeoLocate}
                        style={{ marginTop: '0.5rem', fontSize: '0.8em', padding: '5px 10px' }}
                        disabled={loading}
                    >
                        📍 Use My Location
                    </button>
                </div>

                <div className="form-group">
                    <label>Image URL (Optional)</label>
                    <input
                        type="text"
                        name="mediaUrl"
                        value={formData.mediaUrl}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="http://..."
                    />
                </div>

                <button type="submit" className="btn-submit" disabled={loading}>
                    {loading ? 'Submitting...' : 'REPORT INCIDENT'}
                </button>
            </form>
        </div>
    );
};

export default ReportIncidentForm;
