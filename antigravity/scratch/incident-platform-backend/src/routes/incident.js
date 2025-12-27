const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incidentController');

// Helper to validate input for hackathon speed
const validateIncident = (req, res, next) => {
    const { type, description, lat, lng } = req.body;
    if (!type || !description || !lat || !lng) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    next();
};

// Routes
// POST /api/incidents
router.post('/', validateIncident, incidentController.createIncident);

// GET /api/incidents
router.get('/', incidentController.getIncidents);

// POST /api/incidents/:id/upvote
router.post('/:id/upvote', incidentController.upvoteIncident);

// PUT /api/incidents/:id/status
router.put('/:id/status', incidentController.updateIncidentStatus);

module.exports = router;
