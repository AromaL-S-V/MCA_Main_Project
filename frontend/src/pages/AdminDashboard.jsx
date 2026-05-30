import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:5000/api/complaints/all"
      );
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints");
    }
  };

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/");
      return;
    }
    fetchComplaints();
  }, [navigate]);

  const updateStatus = async (id, status) => {
    try {
      await axios.post(
        "http://127.0.0.1:5000/api/complaints/update-status",
        {
          complaint_id: id,
          status: status,
        }
      );
      fetchComplaints();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
      <div style={{
    width: "100%",
    padding: "30px",
    boxSizing: "border-box"
  }}>

      <h2 style={{ textAlign: "center" }}>
        Admin Dashboard
      </h2>

      {complaints.length === 0 ? (
        <p>No complaints found</p>
      ) : (
        complaints.map((c) => (

          <div
            key={c.id}
            style={{
              background: "white",
              borderRadius: "8px",
              padding: "20px",
              marginBottom: "20px",
              width: "100%",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
            }}
          >

            <p>
              <b>Student:</b> {c.student_name} ({c.student_email})
            </p>

            <p>
              <b>Complaint:</b> {c.description}
            </p>

            <p>
              <b>Status:</b>{" "}
              <span
                style={{
                  color:
                    c.status === "approved"
                      ? "green"
                      : c.status === "rejected"
                      ? "red"
                      : "orange",
                  fontWeight: "bold",
                }}
              >
                {c.status}
              </span>
            </p>

            {/* AI Scores Section */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
              marginTop: "15px"
            }}>

              <p><b>Text AI:</b> {c.text_ai_score?.toFixed(2)}</p>
              <p><b>Image AI:</b> {c.image_ai_score?.toFixed(2)}</p>

              <p><b>Emotion AI:</b> {c.emotion_ai_score?.toFixed(2)}</p>
              <p><b>Video AI:</b> {c.video_ai_score ? c.video_ai_score.toFixed(2) : "N/A"}</p>

              <p><b>Image Time:</b> {c.image_timestamp || "Not available"}</p>
              <p><b>Location:</b> {c.image_location || "Not available"}</p>

            </div>

            {c.image_location && (
              <p>
                <a
                  href={`https://www.google.com/maps?q=${c.image_location}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#2563eb" }}
                >
                  View on Map
                </a>
              </p>
            )}

            {/* Credibility */}
            <p style={{ marginTop: "10px" }}>
              <b>Credibility Score:</b>{" "}
              <span
                style={{
                  color: c.credibility_score > 0.6 ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {c.credibility_score?.toFixed(2)}
              </span>
            </p>

            {/* Buttons */}
            <div style={{ marginTop: "15px" }}>

              <button
                onClick={() => updateStatus(c.id, "approved")}
                disabled={c.status !== "pending"}
                style={{
                  background: "green",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  marginRight: "10px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(c.id, "rejected")}
                disabled={c.status !== "pending"}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Reject
              </button>

            </div>

          </div>

        ))
      )}
    </div>
  );
}

export default AdminDashboard;