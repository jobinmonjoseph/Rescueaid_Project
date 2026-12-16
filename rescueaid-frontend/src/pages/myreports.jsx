import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "./myreports.css";

function MyReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        const token = localStorage.getItem("token");

        try {
            const headers = {
                Authorization: `Token ${token}`,
            };

            const [humanResponse, animalResponse] = await Promise.all([
                api.get("rescue-reports/human/my-reports/", { headers }),
                api.get("rescue-reports/animal/my-reports/", { headers }),
            ]);

            const humanReports = humanResponse.data.map((report) => ({
                ...report,
                reportType: "Human Rescue",
            }));

            const animalReports = animalResponse.data.map((report) => ({
                ...report,
                reportType: "Animal Rescue",
            }));

            const allReports = [...humanReports, ...animalReports];

            allReports.sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );

            setReports(allReports);

        } catch (err) {
            console.error("Error fetching reports:", err.response?.data || err);
            setError("Unable to load your rescue reports.");
        } finally {
            setLoading(false);
        }
    };

    const getStatusClass = (status) => {
        return status?.toLowerCase().replaceAll("_", "-");
    };

    if (loading) {
        return <h2 className="reports-message">Loading your reports...</h2>;
    }

    if (error) {
        return <h2 className="reports-message">{error}</h2>;
    }

    return (
        <div className="my-reports-container">

            <h1>My Rescue Reports</h1>

            <p className="reports-subtitle">
                Track the progress of your submitted rescue reports.
            </p>

            {reports.length === 0 ? (
                <div className="no-reports">
                    <h3>No Rescue Reports Found</h3>
                    <p>You haven't submitted any rescue reports yet.</p>
                </div>
            ) : (
                <div className="reports-list">

                    {reports.map((report) => (
                        <div className="report-item" key={`${report.reportType}-${report.id}`}>

                            <div className="report-header">
                                <h3>
                                    {report.reportType} #{report.id}
                                </h3>

                                <span className={`status-badge ${getStatusClass(report.status)}`}>
                                    {report.status.replaceAll("_", " ")}
                                </span>
                            </div>

                            <p>
                                <strong>Type:</strong>{" "}
                                {report.incident_type || report.animal_type}
                            </p>

                            <p>
                                <strong>Description:</strong>{" "}
                                {report.description}
                            </p>

                            <p>
                                <strong>Location:</strong>{" "}
                                {report.address}
                            </p>

                            <p>
                                <strong>Submitted:</strong>{" "}
                                {new Date(report.created_at).toLocaleString()}
                            </p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MyReports;