import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{
      background: "#1e3a8a",
      padding: "15px",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>

      <h2>AI Anti Ragging System</h2>

      <div>

        {role === "student" && (
          <>
            <Link to="/student" style={linkStyle}>Dashboard</Link>
            <Link to="/complaint" style={linkStyle}>Submit Complaint</Link>
            <Link to="/my-complaints" style={linkStyle}>My Complaints</Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link to="/admin" style={linkStyle}>Admin Dashboard</Link>
          </>
        )}

        {role && (
          <button onClick={logout} style={logoutStyle}>Logout</button>
        )}

      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none",
  fontWeight: "bold"
};

const logoutStyle = {
  background: "red",
  color: "white",
  border: "none",
  padding: "6px 10px",
  cursor: "pointer"
};

export default Navbar;