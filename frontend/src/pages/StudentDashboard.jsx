import { useNavigate, Link } from "react-router-dom";

function StudentDashboard() {

  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (

    <div style={{width:"100%",minHeight:"100vh"}}>

      {/* Navbar */}

      


      {/* Dashboard */}

      <div className="dashboard-container">

        <h1 className="dashboard-title">Student Dashboard</h1>

        <p className="dashboard-subtitle">
          Welcome, <b>{name}</b>
        </p>


        {/* Cards */}

        <div className="cards">

          <div
            className="card"
            onClick={() => navigate("/complaint")}
          >
            <h2>📝</h2>
            <h3>Submit Complaint</h3>
            <p>Report ragging incidents with evidence</p>
          </div>


          <div
            className="card"
            onClick={() => navigate("/my-complaints")}
          >
            <h2>📄</h2>
            <h3>My Complaints</h3>
            <p>View the status of your submitted reports</p>
          </div>

        </div>


        <div className="logout-container">
          <button className="logout-big" onClick={logout}>
            Logout
          </button>
        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;