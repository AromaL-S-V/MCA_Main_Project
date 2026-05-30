import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");

  const navigate=useNavigate();

  const handleLogin=async(e)=>{
    e.preventDefault();
    setError("");

    try{

      const res=await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        {email,password}
      );

      if(res.data.role==="student"){
        localStorage.setItem("role",res.data.role);
        localStorage.setItem("name",res.data.name);
        localStorage.setItem("email",email);
        navigate("/student");
      }

      if(res.data.role==="admin"){
        localStorage.setItem("role",res.data.role);
        localStorage.setItem("name",res.data.name);
        localStorage.setItem("email",email);
        navigate("/admin");
      }

    }catch(err){
      setError("Invalid email or password");
    }
  };

  return(

    <div style={{
      display:"flex",
      height:"100vh",
      width:"100vw",
      margin:"0",
      padding:"0",
      overflow:"hidden",
      fontFamily:"Arial, sans-serif"
    }}>

      {/* LEFT SIDE */}

      <div style={{
        width:"50%",
        background:"#1e3a8a",
        color:"white",
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        textAlign:"center",
        padding:"40px"
      }}>

        <h1 style={{
          fontSize:"42px",
          marginBottom:"20px"
        }}>
          AI Anti Ragging System
        </h1>

        <p style={{
          fontSize:"18px",
          maxWidth:"400px",
          lineHeight:"1.6"
        }}>
          AI-powered platform for detecting and reporting ragging incidents in educational institutions.
        </p>

      </div>


      {/* RIGHT SIDE */}

      <div style={{
        width:"50%",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:"#f4f6f9"
      }}>

        <div style={{
          width:"420px",
          background:"white",
          padding:"40px",
          borderRadius:"10px",
          boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
        }}>

          <h2 style={{
            textAlign:"center",
            marginBottom:"30px"
          }}>
            Login
          </h2>

          <form onSubmit={handleLogin}>

            <label>Email</label>

            <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
            style={{
              width:"100%",
              padding:"12px",
              marginTop:"6px",
              marginBottom:"20px",
              borderRadius:"6px",
              border:"1px solid #ccc"
            }}
            />

            <label>Password</label>

            <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
            style={{
              width:"100%",
              padding:"12px",
              marginTop:"6px",
              marginBottom:"20px",
              borderRadius:"6px",
              border:"1px solid #ccc"
            }}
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
              cursor:"pointer",
              fontSize:"16px"
            }}
            >
              Login
            </button>

          </form>

          {error && (
            <p style={{
              color:"red",
              textAlign:"center",
              marginTop:"10px"
            }}>
              {error}
            </p>
          )}

          <p style={{
            textAlign:"center",
            marginTop:"20px"
          }}>
            Don't have an account? <Link to="/register">Register</Link>
          </p>

        </div>

      </div>

    </div>

  );
}

export default Login;