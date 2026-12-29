import React, { useState } from 'react'
import './JobApplication.css'

function JobApplication() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [qualification, setQualification] = useState("");
    const [skills, setSkills] = useState("");
    const [experience, setExperience] = useState("");
    const [details, setDetails] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();

        setDetails({
            name, email, mobile,
            qualification, skills, experience
        });

        alert("Application Submitted Successfully!");
    }

    return (
        <div className="job-container">

            <h1>Job Application Form</h1>
            <p className="subtitle">Start your career journey with us</p>

            <form onSubmit={handleSubmit}>

                <label>Full Name</label>
                <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Mobile Number</label>
                <input
                    type="tel"
                    placeholder="Enter mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                />

                <label>Qualification</label>
                <input
                    type="text"
                    placeholder="Enter your qualification"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    required
                />

                <label>Technical Skills</label>
                <textarea
                    placeholder="Example: Java, React, HTML, CSS"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    required
                />

                <label>Experience</label>
                <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    required
                >
                    <option value="">Select Experience</option>
                    <option>Fresher</option>
                    <option>Less than 1 year</option>
                    <option>1 - 2 years</option>
                    <option>3 - 5 years</option>
                    <option>Above 5 years</option>
                </select>

                <button type="submit">
                    Submit Application
                </button>

            </form>

            {details && (
                <div className="result">

                    <h2>Submitted Application</h2>

                    <p>Name: {details.name}</p>
                    <p>Email: {details.email}</p>
                    <p>Mobile: {details.mobile}</p>
                    <p>Qualification: {details.qualification}</p>
                    <p>Skills: {details.skills}</p>
                    <p>Experience: {details.experience}</p>

                </div>
            )}

        </div>
    )
}

export default JobApplication