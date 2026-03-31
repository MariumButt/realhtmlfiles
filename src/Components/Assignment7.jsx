import React from "react";

function Assignment7() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>HTML CV</h1>
      <img
        src="https://via.placeholder.com/200"
        width="200"
        alt="profile"/>

      <h3><strong>MARIUM BUTT</strong></h3>
      <p>Email: marium02butt@gmail.com</p>
      <p>Phone No: 03284779191</p>

      <br />

      <h3><strong>CAREER OBJECTIVE</strong></h3>
      <p>
        <em>
          A motivated and dedicated student seeking an opportunity to utilize
          skills and knowledge in a professional environment to achieve
          organizational goals and personal growth.
        </em>
      </p>

      <br />

      <h3><strong>EDUCATION</strong></h3>
      <table border="1">
        <thead>
          <tr>
            <th>Degree</th>
            <th>Institute</th>
            <th>Board</th>
            <th>Year</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Intermediate</td>
            <td>Fazaia College</td>
            <td>FBISE</td>
            <td>2023</td>
          </tr>
          <tr>
            <td>Matric</td>
            <td>F.G Public School</td>
            <td>FBISE</td>
            <td>2021</td>
          </tr>
        </tbody>
      </table>

      <br />

      <h3><strong>SKILLS</strong></h3>
      <ul>
        <li>HTML</li>
        <li>Essential Python</li>
      </ul>

      <br />

      <h3><strong>INFORMATION</strong></h3>
      <table border="1">
        <tbody>
          <tr>
            <td><strong>Father Name</strong></td>
            <td>Imran Butt</td>
          </tr>
          <tr>
            <td><strong>Date of Birth</strong></td>
            <td>
              09<sup>th</sup> January 1980
            </td>
          </tr>
          <tr>
            <td><strong>Nationality</strong></td>
            <td>Pakistan</td>
          </tr>
        </tbody>
      </table>

      <br />

      <h3><strong>LANGUAGES</strong></h3>
      <ol>
        <li>English</li>
        <li>Urdu</li>
      </ol>

      <br />

      <h3><strong>REFERENCES</strong></h3>
      <p>Available upon request.</p>

      <br />

      <form>
        <label>Position Applied For: </label>
        <select>
          <option>Web Development</option>
        </select>

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Assignment7;