import { useState } from "react";
import axios from "axios";

function Complaint() {

  const [description,setDescription]=useState("");
  const [image,setImage]=useState(null);
  const [video,setVideo]=useState(null);
  const [message,setMessage]=useState("");

  const handleSubmit=async(e)=>{
    e.preventDefault();

    const email=localStorage.getItem("email");

    const formData=new FormData();
    formData.append("description",description);
    formData.append("email",email);

    if(image){
      formData.append("image",image);
    }

    if(video){
      formData.append("video",video);
    }

    try{

      await axios.post(
        "http://127.0.0.1:5000/api/complaints/submit",
        formData,
        {
          headers:{
            "Content-Type":"multipart/form-data"
          }
        }
      );

      setMessage("Complaint submitted successfully");
      setDescription("");
      setImage(null);
      setVideo(null);

    }catch(err){
      setMessage("Submission failed");
    }

  };

  return(

    <div
      style={{
        minHeight:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:"#f4f6f9",
        padding:"40px"
      }}
    >

      <div
        style={{
          width:"500px",
          background:"white",
          padding:"40px",
          borderRadius:"10px",
          boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        <h2
          style={{
            textAlign:"center",
            marginBottom:"30px"
          }}
        >
          Submit Ragging Complaint
        </h2>


        <form onSubmit={handleSubmit}>

          <label>Description</label>

          <textarea
            placeholder="Describe your complaint..."
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            rows="5"
            required
            style={{
              width:"100%",
              padding:"12px",
              marginTop:"8px",
              marginBottom:"20px",
              borderRadius:"6px",
              border:"1px solid #ccc",
              resize:"none"
            }}
          />



          <label>Upload Image (optional)</label>

          <input
            type="file"
            accept="image/*"
            onChange={(e)=>setImage(e.target.files[0])}
            style={{
              width:"100%",
              marginTop:"8px",
              marginBottom:"20px"
            }}
          />



          <label>Upload Video (optional)</label>

          <input
            type="file"
            accept="video/*"
            onChange={(e)=>setVideo(e.target.files[0])}
            style={{
              width:"100%",
              marginTop:"8px",
              marginBottom:"25px"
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
              fontSize:"16px",
              cursor:"pointer"
            }}
          >
            Submit Complaint
          </button>

        </form>


        {message && (
          <p
            style={{
              textAlign:"center",
              marginTop:"20px",
              color:"green"
            }}
          >
            {message}
          </p>
        )}

      </div>

    </div>

  );

}

export default Complaint;