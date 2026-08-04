import mongoose from "mongoose";
const incidentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    faultStartPole: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pole",
        required: true,
    },
    faultEndPole: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pole",
        required: true,
    },
    confidence: {
        type: Number,
        required: true,
        min: 0,
        max: 100,
    },
    status: {
        type: String,
        enum: [
            "DETECTED",
            "ACKNOWLEDGED",
            "CREW_ASSIGNED",
            "RESOLVED",
            "VERIFIED",
            "CLOSED",
        ],
        default: "DETECTED",
    },
    verificationStatus: {
        type: String,
        enum: ["PENDING", "VERIFIED", "REJECTED"],
        default: "PENDING",
    },
    resolvedAt: {
        type: Date,
        default: null,
    },
    verifiedAt: {
        type: Date,
        default: null,
    },
}, { timestamps: true });

incidentSchema.index({ status: 1 });
incidentSchema.index({ createdAt: -1 });
const Incident = mongoose.model("Incident", incidentSchema);

export default Incident;