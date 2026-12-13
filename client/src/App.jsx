
import "./App.css";
import { useState, useEffect } from "react";
import {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication
} from "./services/applicationService";

function App() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [statusFilter, setStatusFilter] = useState("All");

    const initialFormData = {
    company: "",
    role: "",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    location: "",
    notes: ""
};
    const [formData, setFormData] = useState(initialFormData);

    // Dashboard statistics
    const totalApplications = applications.length;

    const appliedCount = applications.filter(
        (app) => app.status === "Applied"
    ).length;                                               
    const interviewCount = applications.filter(
        (app) => app.status === "Interview"
    ).length;

    const selectedCount = applications.filter(
        (app) => app.status === "Selected"
    ).length;

    // Search and status filtering
    const filteredApplications = applications.filter((app) => {
        const matchesSearch =
            app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.role.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || app.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Fetch applications
    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getApplications();
                setApplications(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Handle form changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add application
    const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const company = formData.company.trim();
    const role = formData.role.trim();

    if (!company || !role || !formData.status) {
        setError("Please fill in company, role and status.");
        return;
    }

    const applicationData = {
        ...formData,
        company,
        role
    };
setIsSaving(true);
    try {
        if (editingId) {
            const updatedApplication = await updateApplication(
                editingId,
                applicationData
            );

            setApplications((prev) =>
                prev.map((item) =>
                    item._id === editingId ? updatedApplication : item
                )
            );

            setEditingId(null);
        } else {
            const newApplication = await createApplication(applicationData);

            setApplications((prev) => [newApplication, ...prev]);
        }

        setFormData({ ...initialFormData });
        setSuccessMessage(
    editingId
        ? "Application updated successfully!"
        : "Application added successfully!"
);
    } catch (err) {
        setError(err.message || "Unable to save application.");
    }
    finally {
    setIsSaving(false);
}
};
    // Edit application status
    const handleEdit = (application) => {
    setEditingId(application._id);

    setFormData({
        company: application.company,
        role: application.role,
        status: application.status,
        appliedDate: application.appliedDate
            ? new Date(application.appliedDate).toISOString().split("T")[0]
            : "",
        location: application.location || "",
        notes: application.notes || ""
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ ...initialFormData });
    setError("");
};
    // Delete application
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this application?")) {
            return;
        }

        try {
            await deleteApplication(id);

            setApplications((prev) =>
                prev.filter((item) => item._id !== id)
            );
setSuccessMessage("Application deleted successfully!");
setError("");
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return <h2>Loading applications...</h2>;
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Job Application Tracker</h1>
                <p>Manage your job search journey in one place.</p>
            </header>

            {/* Dashboard */}
            <div className="dashboard-stats">
                <div className="stat-card">
                    <h3>Total Applications</h3>
                    <p>{totalApplications}</p>
                </div>

                <div className="stat-card">
                    <h3>Applied</h3>
                    <p>{appliedCount}</p>
                </div>

                <div className="stat-card">
                    <h3>Interviews</h3>
                    <p>{interviewCount}</p>
                </div>

                <div className="stat-card">
                    <h3>Selected</h3>
                    <p>{selectedCount}</p>
                </div>
            </div>

            <div className="main-layout">
                {/* Add form */}
                <section className="panel">
                   <h2>{editingId ? "Edit Application" : "Add Application"}</h2>

                    <form className="application-form" onSubmit={handleSubmit}>
                        <input
                            name="company"
                            placeholder="Company Name"
                            value={formData.company}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="role"
                            placeholder="Job Role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                        />
                        <input
    type="date"
    name="appliedDate"
    value={formData.appliedDate}
    onChange={handleChange}
    required
/>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Select Status</option>
                            <option value="Applied">Applied</option>
                            <option value="Assessment">Assessment</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <input
                            name="location"
                            placeholder="Location"
                            value={formData.location}
                            onChange={handleChange}
                        />

                        <textarea
                            name="notes"
                            placeholder="Notes"
                            value={formData.notes}
                            onChange={handleChange}
                        />

                       <button type="submit" disabled={isSaving}>
    {isSaving
        ? "Saving..."
        : editingId
            ? "Update Application"
            : "Add Application"}
</button>
{editingId && (
    <button
        type="button"
        onClick={handleCancelEdit}
        disabled={isSaving}
    >
        Cancel
    </button>

)}
                    </form>
                </section>

                {/* Application list */}
                <section className="panel">
                    <div className="application-list-header">
                        <h2>My Applications ({totalApplications})</h2>
                    </div>

                    <div className="filters">
                        <input
                            placeholder="Search company or role..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Applied">Applied</option>
                            <option value="Assessment">Assessment</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}
                    {successMessage && (
    <p className="success-message">{successMessage}</p>
)}

                    {filteredApplications.length === 0 ? (
                        <p>No matching applications found.</p>
                    ) : (
                        filteredApplications.map((application) => (
                            <div
                                className="application-card"
                                key={application._id}
                            >
                                <h3>{application.company}</h3>
                                <p><strong>Role:</strong> {application.role}</p>
                                <p>
    Applied on: {new Date(application.appliedDate).toLocaleDateString("en-IN")}
</p>
                                <p><strong>Status:</strong> {application.status}</p>
                                <p>
                                    <strong>Location:</strong>{" "}
                                    {application.location || "Not specified"}
                                </p>

                                {application.notes && (
                                    <p><strong>Notes:</strong> {application.notes}</p>
                                )}

                                <div className="card-actions">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(application)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(application._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </section>
            </div>
        </div>
    );
}

export default App;
