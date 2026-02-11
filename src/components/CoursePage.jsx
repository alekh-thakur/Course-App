import React, { useEffect, useState } from "react";
import axios from "axios";
const CoursePage = () => {
  const [course, setCourse] = useState([]);
   const[formData, setFormData] =  useState({
    id:"",
    name:"",
    desc:""
  })
  useEffect(() => {
    axios
      .get("http://localhost:8080/topics")
      .then((response) => {
        setCourse(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

 

  const handleData = (e) =>{
    setFormData({
        ...formData , [e.target.name]:e.target.value
    })
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();
    try{
        const res = await axios.post("http://localhost:8080/topics", formData);
        
        setTimeout(() => {
          window.location.reload()
        }, 2000);
        alert("Course saved successfully");
        setFormData({
          id:"",name:"", desc:""
        })        
    }
    catch(err){
        console.error(err);
        alert("Error in data saving")
        
    }
  }




  return (
    <div style={{
         display:"grid",
         placeItems:"center",
         height:"60vh",
         textAlign:"center"
        }}>
      <div>
        <h1>Welcome to courses</h1>

        <br />

        <h2>Available courses</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:"repeat(4,1fr)",
            gap:"30px"
        
          }}
        >
          {course.map((topic) => (
            <div
              key={topic.id}
              style={{
                border: "2px solid #ea1212",
                padding: "20px",
                width: "300px",
              }}
            >
              <h2>{topic.name}</h2>
              <p>{topic.desc}</p>
              <div style={{display:"flex", justifyContent:"space-around"}}>
                <button style={{cursor:"pointer",padding:"10px", backgroundColor:"yellow"}}>Edit</button>
                <button style={{cursor:"pointer",padding:"10px",backgroundColor:"red",color:"white"}}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
        
          marginTop: "40px",
          border: "1px solid white",
          padding: "40px",
          width:"420px"
        }}
      >
        <form
          action=""
         
        >
           <div style={{ marginTop: "13px", fontSize: "17px",display:"flex", alignItems:"center" }}>
            <label style={{width:"40px"}} htmlFor="">ID:</label>
            <input type="text"name="name" className="name" style={{margin:"auto auto"}} value={formData.id} onChange={handleData}/>
          </div>
          <div style={{ marginTop: "13px", fontSize: "17px",display:"flex", alignItems:"center" }}>
            <label style={{width:"40px"}} htmlFor="">Name:</label>
            <input type="text"name="name" className="name" style={{margin:"auto auto"}} value={formData.name} onChange={handleData}/>
          </div>
          <div style={{ marginTop: "13px", fontSize: "17px",display:"flex", alignItems:"center" }}>
            <label style={{width:"40px"}} htmlFor="">Decription:</label>
            <input type="text" name="desc" className="name" style={{margin:"auto auto"}} value={formData.desc} onChange={handleData}/>
          </div>
          <div style={{ marginTop: "13px", fontSize: "17px", display:"flex", justifyContent:"center" }}>
            <button style={{cursor:"pointer",padding:"10px",backgroundColor:"green",color:"white",border:"1px solid white",borderRadius:"8px"}} onClick={handleSubmit}>Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CoursePage;