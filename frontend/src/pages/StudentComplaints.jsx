import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentComplaints() {

  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email");

    if (role !== "student") {
      navigate("/");
      return;
    }

    axios.post(
      "http://127.0.0.1:5000/api/complaints/my",
      { email }
    )
    .then(res => setComplaints(res.data))
    .catch(() => alert("Failed to fetch complaints"));

  }, [navigate]);


  const statusStyle = (status) => {

    if (status === "approved")
      return { background: "#d1fae5", color: "#065f46" };

    if (status === "rejected")
      return { background: "#fee2e2", color: "#991b1b" };

    return { background: "#fef3c7", color: "#92400e" };

  };


  return (

    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: "#f4f6f9"
      }}
    >

      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px"
        }}
      >
        My Complaints
      </h1>


      {complaints.length === 0 ? (

        <p style={{ textAlign: "center" }}>
          No complaints submitted
        </p>

      ) : (

        complaints.map((c) => (

          <div
            key={c.id}
            style={{
              background: "white",
              padding: "30px",
              marginBottom: "25px",
              borderRadius: "12px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
            }}
          >

            {/* Complaint Text */}

            <p
              style={{
                fontSize: "16px",
                marginBottom: "15px"
              }}
            >
              <b>Complaint:</b> {c.description}
            </p>


            {/* Status */}

            <div
              style={{
                marginBottom: "20px"
              }}
            >

              <span
                style={{
                  padding: "6px 12px",
                  borderRadius: "6px",
                  fontWeight: "bold",
                  ...statusStyle(c.status)
                }}
              >
                {c.status.toUpperCase()}
              </span>

            </div>


            {/* AI Scores */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                gap: "15px"
              }}
            >

              <div style={scoreBox}>
                Text AI
                <br />
                <b>{c.text_ai_score?.toFixed(2)}</b>
              </div>

              <div style={scoreBox}>
                Image AI
                <br />
                <b>{c.image_ai_score?.toFixed(2)}</b>
              </div>

              <div style={scoreBox}>
                Emotion AI
                <br />
                <b>{c.emotion_ai_score?.toFixed(2)}</b>
              </div>

              <div style={scoreBox}>
                Video AI
                <br />
                <b>{c.video_ai_score ? c.video_ai_score.toFixed(2) : "N/A"}</b>
              </div>

            </div>


            {/* Credibility Score */}

            <div
              style={{
                marginTop: "20px",
                fontWeight: "bold",
                color: c.credibility_score > 0.6 ? "green" : "red"
              }}
            >
              Credibility Score: {c.credibility_score?.toFixed(2)}
            </div>

          </div>

        ))

      )}

    </div>

  );

}

const scoreBox = {
  background: "#eef2ff",
  padding: "15px",
  borderRadius: "8px",
  textAlign: "center",
  fontSize: "14px"
};

export default StudentComplaints;