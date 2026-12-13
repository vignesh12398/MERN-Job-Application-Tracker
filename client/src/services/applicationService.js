
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/applications";

// Common response handler
const handleResponse = async (response, fallbackMessage) => {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || fallbackMessage);
    }

    return data;
};

// Fetch all applications
export const getApplications = async () => {
    const response = await fetch(API_URL);

    return handleResponse(response, "Failed to fetch applications");
};

// Add a new application
export const createApplication = async (applicationData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(applicationData)
    });

    return handleResponse(response, "Failed to create application");
};

// Update an application
export const updateApplication = async (id, updatedData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
    });

    return handleResponse(response, "Failed to update application");
};

// Delete an application
export const deleteApplication = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    return handleResponse(response, "Failed to delete application");
};
