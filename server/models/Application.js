
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
            minlength: [2, "Company name must contain at least 2 characters"],
            maxlength: [100, "Company name cannot exceed 100 characters"]
        },

        role: {
            type: String,
            required: [true, "Job role is required"],
            trim: true,
            minlength: [2, "Job role must contain at least 2 characters"],
            maxlength: [100, "Job role cannot exceed 100 characters"] 
        },

        status: {
            type: String,
            enum: ["Applied", "Assessment", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },

        appliedDate: {
            type: Date,
            default: Date.now
        },
                followUpDate: {
            type: Date,
            default: null
        },

        location: {
            type: String,
            trim: true,
            maxlength: [100, "Location cannot exceed 100 characters"],
            default: ""
        },

        notes: {
            type: String,
            trim: true,
            maxlength: [1000, "Notes cannot exceed 1000 characters"],
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;
