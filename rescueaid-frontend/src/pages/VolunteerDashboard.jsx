import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "./volunteerdashboard.css";

function VolunteerDashboard() {

    const [humanReports, setHumanReports] = useState([]);
    const [animalReports, setAnimalReports] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingReport, setUpdatingReport] = useState(null);

    // Fetch assigned reports
    const fetchAssignedReports = async () => {

        const token = localStorage.getItem("token");

        try {

            const headers = {
                Authorization: `Token ${token}`
            };

            const [humanResponse, animalResponse] = await Promise.all([
                api.get("volunteers/my-assigned/human/", { headers }),
                api.get("volunteers/my-assigned/animal/", { headers })
            ]);

            setHumanReports(humanResponse.data);
            setAnimalReports(animalResponse.data);

            setError("");

        } catch (err) {

            console.error(err.response?.data || err);
            setError("Unable to load assigned rescue reports.");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchAssignedReports();
    }, []);

    // Update report status
    const updateStatus = async (reportType, reportId, newStatus) => {

        const token = localStorage.getItem("token");

        const reportKey = `${reportType}-${reportId}`;

        try {

            setUpdatingReport(reportKey);

            await api.patch(
                `volunteers/update-status/${reportType}/${reportId}/`,
                {
                    status: newStatus
                },
                {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            );

            alert(`Report status updated to ${newStatus.replaceAll("_", " ")}.`);

            await fetchAssignedReports();

        } catch (err) {

            console.error(err.response?.data || err);

            alert(
                err.response?.data?.error ||
                "Unable to update report status."
            );

        } finally {

            setUpdatingReport(null);

        }
    };

    // Generate Google Maps directions
    const getDirections = (report) => {

        let mapUrl;

        if (report.latitude && report.longitude) {

            mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${report.latitude},${report.longitude}`;

        } else {

            mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(report.address)}`;

        }

        window.open(mapUrl, "_blank", "noopener,noreferrer");
    };

    // Dashboard statistics
    const allReports = [...humanReports, ...animalReports];

    const totalReports = allReports.length;

    const inProgressReports = allReports.filter(
        report => report.status === "IN_PROGRESS"
    ).length;

    const resolvedReports = allReports.filter(
        report => report.status === "RESOLVED"
    ).length;

    // Reusable report card
    const renderReportCard = (report, reportType) => {

        const reportKey = `${reportType}-${report.id}`;

        const isUpdating = updatingReport === reportKey;

        return (

            <div className="volunteer-report-card" key={reportKey}>

                <div className="report-card-header">

                    <div>
                        <h3>
                            {reportType === "human" ? "🤝 Human Rescue" : "🐾 Animal Rescue"}
                            {" "}#{report.id}
                        </h3>

                        <p className="report-category">
                            {report.incident_type || report.animal_type}
                        </p>
                    </div>

                    <span className={`status-badge ${report.status.toLowerCase().replaceAll("_", "-")}`}>
                        {report.status.replaceAll("_", " ")}
                    </span>

                </div>

                <div className="report-details">

                    <p>
                        <strong>Description:</strong> {report.description}
                    </p>

                    <p>
                        <strong>Location:</strong> {report.address}
                    </p>

                    <p>
                        <strong>Submitted:</strong>{" "}
                        {new Date(report.created_at).toLocaleString()}
                    </p>

                </div>

                {/* Uploaded images */}
                {report.uploaded_images?.length > 0 && (

                    <div className="report-images">

                        {report.uploaded_images.map((image, index) => {

                            const imageUrl = typeof image === "string"
                                ? image
                                : image.image;

                            return (
                                <a
                                    href={imageUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    key={index}
                                >
                                    <img
                                        src={imageUrl}
                                        alt={`Rescue report ${index + 1}`}
                                    />
                                </a>
                            );
                        })}

                    </div>
                )}

                {/* Report Actions */}
                <div className="report-actions">

                    <button
                        className="direction-btn"
                        onClick={() => getDirections(report)}
                        disabled={!report.address && (!report.latitude || !report.longitude)}
                    >
                        📍 Get Directions
                    </button>

                    {report.status === "ASSIGNED" && (

                        <button
                            className="start-btn"
                            disabled={isUpdating}
                            onClick={() => updateStatus(reportType, report.id, "IN_PROGRESS")}
                        >
                            {isUpdating ? "Updating..." : "Start Rescue"}
                        </button>

                    )}

                    {report.status === "IN_PROGRESS" && (

                        <button
                            className="resolve-btn"
                            disabled={isUpdating}
                            onClick={() => {

                                if (window.confirm("Are you sure this rescue has been completed?")) {
                                    updateStatus(reportType, report.id, "RESOLVED");
                                }

                            }}
                        >
                            {isUpdating ? "Updating..." : "Mark as Resolved"}
                        </button>

                    )}

                </div>

            </div>

        );
    };

    if (loading) {
        return <h2 className="dashboard-message">Loading Volunteer Dashboard...</h2>;
    }

    if (error) {
        return <h2 className="dashboard-message">{error}</h2>;
    }

    return (

        <div className="volunteer-dashboard">

            <header className="volunteer-header">

                <h2>
                    Rescue<span>Aid</span>
                </h2>

                <p>Volunteer Portal</p>

            </header>

            <main className="volunteer-main">

                <h1>Welcome, Volunteer!</h1>

                <p>Manage your assigned rescue operations.</p>

                {/* Statistics */}
                <section className="dashboard-stats">

                    <div className="stat-card">
                        <h3>Total Assigned</h3>
                        <h2>{totalReports}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>In Progress</h3>
                        <h2>{inProgressReports}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Resolved</h3>
                        <h2>{resolvedReports}</h2>
                    </div>

                </section>

                {/* Human Reports */}
                <section className="assigned-reports">

                    <h2>Human Rescue Reports</h2>

                    {humanReports.length === 0 ? (

                        <p className="empty-message">
                            No human rescue reports assigned.
                        </p>

                    ) : (

                        humanReports.map(report =>
                            renderReportCard(report, "human")
                        )

                    )}

                    {/* Animal Reports */}
                    <h2>Animal Rescue Reports</h2>

                    {animalReports.length === 0 ? (

                        <p className="empty-message">
                            No animal rescue reports assigned.
                        </p>

                    ) : (

                        animalReports.map(report =>
                            renderReportCard(report, "animal")
                        )

                    )}

                </section>

            </main>

        </div>

    );

}

export default VolunteerDashboard;