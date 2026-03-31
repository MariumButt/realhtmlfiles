import React from "react";

function Assignment9() {
  return (
    <div>
        <h1 style={{ textAlign: "center" }}>RESUME</h1>

      <img
        src="https://via.placeholder.com/250"
        width="250"
        alt="profile"
      />

      <h2>SUMMARY</h2>
      <p>
        Detail oriented student seeking opportunities to apply academic
        knowledge and develop real-world skills.
      </p>

      <h2>EDUCATION</h2>
      <ul>
        <li>
          Matric <br />
          F.G Public School <br />
          2021-2023
        </li>

        <li>
          Intermediate <br />
          Fazaia Intermediate College <br />
          2023-2025
        </li>
      </ul>

      <h2>WORK EXPERIENCE</h2>
      <ul>
        <li>
          Internship - Web Development
          <ul>
            <li>ABC Company</li>
            <li>Worked with team members on projects</li>
          </ul>
        </li>
      </ul>

      <h2>SKILLS</h2>
      <ul>
        <li>HTML</li>
        <li>Python</li>
      </ul>

      <h2>AWARDS AND CERTIFICATES</h2>
      <ul>
        <li>Cisco Networking Academy</li>
      </ul>
    </div>
  );
}

export default Assignment9;