const Incident = require('../models/Incident');
const checkDuplicate = require('../utils/duplicateCheck');

exports.createIncident = async (req, res) => {
    try {
        const { type, description, lat, lng, mediaUrl } = req.body;

        // Check for duplicates
        const duplicate = await checkDuplicate(type, lat, lng);

        if (duplicate) {
            // Increment duplicate count or upvotes on the original incident?
            // Requirement says "increment reportCount" but schema doesn't have reportCount explicitly yet, using upvotes or adding it?
            // Re-reading schema plan: "reportCount: Number (default: 1)" was in plan but not in schema.
            // Let's increment upvotes for now as a proxy for "verification" via multiple reports, 
            // OR simply return the existing one. For hackathon, incrementing upvotes is a good visual indicator.

            duplicate.upvotes += 1;
            await duplicate.save();

            req.io.emit('incident:updated', duplicate);

            return res.status(200).json({
                message: 'Duplicate incident detected. Upvoted existing report.',
                incident: duplicate,
                isDuplicate: true
            });
        }

        const incident = new Incident({
            type,
            description,
            location: { lat, lng },
            mediaUrl
        });

        await incident.save();

        req.io.emit('incident:new', incident);

        res.status(201).json({
            message: 'Incident reported successfully',
            incident
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getIncidents = async (req, res) => {
    try {
        const incidents = await Incident.find().sort({ createdAt: -1 });
        res.status(200).json(incidents);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.upvoteIncident = async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({ message: 'Incident not found' });
        }

        incident.upvotes += 1;
        await incident.save();

        req.io.emit('incident:updated', incident);

        res.status(200).json(incident);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateIncidentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({ message: 'Incident not found' });
        }

        incident.status = status;
        await incident.save();

        req.io.emit('incident:updated', incident);

        res.status(200).json(incident);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
