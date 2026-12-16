import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./humanreport.css";
import LocationPicker from "../components/locationpicker";
import api from "../api/axiosConfig";

function HumanReport() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        incident_type: "",
        description: "",
        address: "",
        latitude: "",
        longitude: "",
    });

    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    // Handle normal form inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle location selected from map
    const handleLocationSelect = (location) => {
        setFormData((prevData) => ({
            ...prevData,
            latitude: Number(location.lat.toFixed(6)),
            longitude: Number(location.lng.toFixed(6)),
        }));
    };

    // Handle image uploads
    const handleImageChange = (e) => {
        const selectedImages = Array.from(e.target.files);

        if (selectedImages.length > 5) {
            alert("You can upload a maximum of 5 images.");
            e.target.value = "";
            setImages([]);
            return;
        }

        const validImages = selectedImages.every((image) => {
            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp",
            ];

            return (
                allowedTypes.includes(image.type) &&
                image.size <= 5 * 1024 * 1024
            );
        });

        if (!validImages) {
            alert(
                "Only JPG, JPEG, PNG and WEBP images up to 5 MB are allowed."
            );
            e.target.value = "";
            setImages([]);
            return;
        }

        setImages(selectedImages);
    };

    // Submit report to Django backend
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (images.length < 1) {
            alert("Please upload at least one image.");
            return;
        }

        if (!formData.latitude || !formData.longitude) {
            alert("Please select a rescue location on the map.");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to submit a rescue report.");
            return;
        }

        // Create multipart form data
        const data = new FormData();

        data.append("incident_type", formData.incident_type);
        data.append("description", formData.description);
        data.append("address", formData.address);
        data.append("latitude", formData.latitude);
        data.append("longitude", formData.longitude);

        images.forEach((image) => {
            data.append("images", image);
        });

        try {
            setLoading(true);

            const response = await api.post(
                "rescue-reports/human/",
                data,
                {
                    headers: {
                        Authorization: `Token ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            console.log("Report submitted:", response.data);

            // Display success message
            setSuccessMessage(
                "Human rescue report submitted successfully! Redirecting to Home..."
            );

            // Redirect to Home after 2 seconds
            setTimeout(() => {
                navigate("/");
            }, 2000);

            // Reset form
            setFormData({
                incident_type: "",
                description: "",
                address: "",
                latitude: "",
                longitude: "",
            });

            setImages([]);
            e.target.reset();

        } catch (error) {
            console.error(
                "Report submission error:",
                error.response?.data || error
            );

            if (error.response?.status === 401) {
                alert("Your session is invalid. Please login again.");
            } else if (error.response?.status === 403) {
                alert("You are not authorized to submit rescue reports.");
            } else if (error.response?.data) {
                alert(
                    "Submission failed: " +
                    JSON.stringify(error.response.data)
                );
            } else {
                alert("Unable to connect to the server. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-container">

            <div className="report-card">

                {/* Success Message */}
                {successMessage && (
                    <div className="success-message">
                        {successMessage}
                    </div>
                )}

                <h1>Human Rescue Report</h1>

                <p className="report-subtitle">
                    Help us identify and rescue people who need assistance.
                </p>

                <form onSubmit={handleSubmit}>

                    {/* Incident Type */}
                    <div className="form-group">
                        <label>Incident Type</label>

                        <select
                            name="incident_type"
                            value={formData.incident_type}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Incident Type</option>
                            <option value="HOMELESS">Homeless Person</option>
                            <option value="INJURED">Injured Person</option>
                            <option value="MISSING">Missing Person</option>
                            <option value="ABANDONED">Abandoned Person</option>
                            <option value="OTHER">Other</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            name="description"
                            placeholder="Describe the situation..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Address */}
                    <div className="form-group">
                        <label>Location / Address</label>

                        <textarea
                            name="address"
                            placeholder="Enter the complete location..."
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Map Location Picker */}
                    <div className="form-group">
                        <label>Select Rescue Location</label>

                        <p>
                            Click on the map or drag the marker
                            to select the exact location.
                        </p>

                        <LocationPicker
                            onLocationSelect={handleLocationSelect}
                        />
                    </div>

                    {/* Selected Coordinates */}
                    <div className="form-row">

                        <div className="form-group">
                            <label>Latitude</label>

                            <input
                                type="text"
                                value={formData.latitude}
                                placeholder="Selected from map"
                                readOnly
                            />
                        </div>

                        <div className="form-group">
                            <label>Longitude</label>

                            <input
                                type="text"
                                value={formData.longitude}
                                placeholder="Selected from map"
                                readOnly
                            />
                        </div>

                    </div>

                    {/* Image Upload */}
                    <div className="form-group">
                        <label>Upload Images</label>

                        <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp"
                            multiple
                            onChange={handleImageChange}
                            required
                        />

                        <small>
                            Upload 1–5 images. Maximum size: 5 MB per image.
                        </small>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="submit-report-btn"
                        disabled={loading || successMessage !== ""}
                    >
                        {loading ? "Submitting..." : "Submit Rescue Report"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default HumanReport;