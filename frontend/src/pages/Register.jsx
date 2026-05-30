import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    try{

      await axios.post(
        "http://127.0.0.1:5000/api/auth/register",
        {name,email,password}
      );

      setMessage("Registration successful");
      setTimeout(()=>navigate("/"),1500);

    }catch(err){

      setMessage("Registration failed");

    }

  };

  return(

    <div
      style={{
        display:"flex",
        height:"100vh",
        width:"100%",
        fontFamily:"Arial"
      }}
    >

      {/* LEFT SIDE */}

      <div
        style={{
          width:"50%",
          background:"#1e3a8a",
          color:"white",
          display:"flex",
          flexDirection:"column",
          justifyContent:"center",
          alignItems:"center",
          padding:"40px",
          textAlign:"center"
        }}
      >

        <h1 style={{fontSize:"40px",marginBottom:"20px"}}>
          AI Anti Ragging System
        </h1>

        <p style={{maxWidth:"400px",fontSize:"18px"}}>
          AI powered platform for detecting and reporting ragging incidents in educational institutions.
        </p>

      </div>


      {/* RIGHT SIDE */}

      <div
        style={{
          width:"50%",
          display:"flex",
          justifyContent:"center",
          alignItems:"center",
          background:"#f4f6f9"
        }}
      >

        <div
          style={{
            width:"400px",
            background:"white",
            padding:"40px",
            borderRadius:"10px",
            boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
          }}
        >

          <h2 style={{textAlign:"center",marginBottom:"30px"}}>
            Register
          </h2>


          <form onSubmit={handleRegister}>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
              style={inputStyle}
            />


            <button
              type="submit"
              style={{
                width:"100%",
                padding:"12px",
                background:"#2563eb",
                color:"white",
                border:"none",
                borderRadius:"6px",
                fontSize:"16px",
                cursor:"pointer"
              }}
            >
              Register
            </button>

          </form>


          {message && (
            <p style={{textAlign:"center",marginTop:"15px"}}>
              {message}
            </p>
          )}

          <p style={{textAlign:"center",marginTop:"20px"}}>
            Already have an account? <Link to="/">Login</Link>
          </p>

        </div>

      </div>

    </div>

  );

}

const inputStyle = {
  width:"100%",
  padding:"12px",
  marginBottom:"15px",
  borderRadius:"6px",
  border:"1px solid #ccc"
};

export default Register;