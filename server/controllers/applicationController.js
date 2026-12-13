
import mongoose from "mongoose";
import Application from "../models/Application.js";

// GET: Fetch all applications
export const getApplications = async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (error) {
        console.error("Error fetching applications:", error);

        res.status(500).json({
            message: "Unable to fetch applications. Please try again later."
        });
    }
};

// POST: Add a new application
export const createApplication = async (req, res) => {
    try {
        const {
    company,
    role,
    status,
    appliedDate,
    followUpDate,
    location,
    notes
} = req.body;

        if (
            typeof company !== "string" ||
            typeof role !== "string" ||
            !company.trim() ||
            !role.trim()
        ) {
            return res.status(400).json({
                message: "Company name and job role are required."
            });
        }

        const application = await Application.create({
    company,
    role,
    status,
    appliedDate,
    followUpDate,
    location,
    notes
});

        res.status(201).json(application);
    } catch (error) {
        console.error("Error creating application:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to create application. Please try again later."
        });
    }
};

// PUT: Update an application
export const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid application ID."
            });
        }

        const application = await Application.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found."
            });
        }

        res.status(200).json(application);
    } catch (error) {
        console.error("Error updating application:", error);

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to update application. Please try again later."
        });
    }
};

// DELETE: Remove an application
export const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid application ID."
            });
        }

        const application = await Application.findByIdAndDelete(id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found."
            });
        }

        res.status(200).json({
            message: "Application deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting application:", error);

        res.status(500).json({
            message: "Unable to delete application. Please try again later."
        });
    }
};
