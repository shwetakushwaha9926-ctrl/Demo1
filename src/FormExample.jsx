import React, { useState,useEffect } from "react";

function FormExample() {
  const [data, setData] = useState({ name: "", email: "" });

  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      setData(JSON.parse(savedData)); 
    }
  }, []);

  
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("formData", JSON.stringify(data)); 
    console.log("Data saved:", data);
    alert("Data saved to LocalStorage!");
  };


  
  
  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={data.name} onChange={handleChange} placeholder="Name" /> <br/>
      <input name="email" value={data.email} onChange={handleChange} placeholder="Email" /> <br/>
      <input name="password" value={data.password} onChange={handleChange} placeholder="password" />
      <br/>
      <button type="submit">Submit</button>
    </form>
  );
}

export default FormExample;
