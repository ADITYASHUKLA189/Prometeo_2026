const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        lat: {
            type: Number,
            required: true
        },
        lng: {
            type: Number,
            required: true
        }
    },
    mediaUrl: {
        type: String,
        default: null
    },
    severity: {
        type: String,
        default: 'medium',
        enum: ['low', 'medium', 'high', 'critical']
    },
    status: {
        type: String,
        default: 'unverified',
        enum: ['unverified', 'verified', 'resolved', 'spam']
    },
    upvotes: {
        type: Number,
        default: 0
    },
    isDuplicate: {
        type: Boolean,
        default: false
    },
    duplicateOf: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Incident',
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Incident', incidentSchema);
