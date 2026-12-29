import React, { useState } from 'react'
import './Admission.css'

function Admission() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");
  const [address, setAddress] = useState("");
  const [student, setStudent] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    setStudent({
      name, email, mobile, gender, course, address
    });

    alert("Admission Submitted Successfully!");
  }

  return (
    <div className="container">

      <h1>Student Admission Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required />

        <label>Email</label>
        <input type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required />

        <label>Mobile Number</label>
        <input type="tel"
          placeholder="Enter mobile number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          pattern="[0-9]{10}"
          maxLength={10}
          required />

        <label>Gender</label>
        <select value={gender}
          onChange={(e) => setGender(e.target.value)}
          required>

          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>

        </select>

        <label>Course</label>
        <select value={course}
          onChange={(e) => setCourse(e.target.value)}
          required>

          <option value="">Select Course</option>
          <option>B.Sc</option>
          <option>BCA</option>
          <option>B.Com</option>
          <option>BA</option>
          <option>M.Sc</option>
          <option>MCA</option>

        </select>

        <label>Address</label>
        <textarea
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required />

        <button type="submit">Submit Admission</button>

      </form>

      {student && (
        <div className="result">

          <h2>Submitted Student Details</h2>

          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <p>Mobile: {student.mobile}</p>
          <p>Gender: {student.gender}</p>
          <p>Course: {student.course}</p>
          <p>Address: {student.address}</p>

        </div>
      )}

    </div>
  )
}

export default Admission