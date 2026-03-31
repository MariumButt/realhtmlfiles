import React from "react";

function Assignment8() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        STUDENT REGISTRATION FORM
      </h1>

      <form>
        <h3>
          First Name{" "}
          <input type="text" name="firstName" /> (max 30 characters a-z and A-Z)
        </h3>

        <h3>
          Last Name{" "}
          <input type="text" name="lastName" /> (max 30 characters a-z and A-Z)
        </h3>

        <h3>
          Date of Birth{" "}
          <select name="day">
            <option>Day</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
          </select>

          <select name="month">
            <option>Month</option>
            <option>Jan</option>
            <option>Feb</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
          </select>

          <select name="year">
            <option>Year</option>
            <option>2023</option>
            <option>2024</option>
            <option>2025</option>
            <option>2026</option>
            <option>2027</option>
          </select>
        </h3>

        <h3>
          Email ID <input type="email" name="email" />
        </h3>

        <h3>
          Mobile Number{" "}
          <input type="text" name="mobile" /> (10 digit number)
        </h3>

        <h3>
          Gender{" "}
          Male <input type="radio" name="gender" />
          Female <input type="radio" name="gender" />
        </h3>

        <h3>
          Address <br />
          <textarea cols="50" rows="5"></textarea>
        </h3>

        <h3>
          City <input type="text" name="city" /> (max 30 characters)
        </h3>

        <h3>
          Pin Code <input type="text" name="pin" /> (6 digit number)
        </h3>

        <h3>
          State <input type="text" name="state" />
        </h3>

        <h3>
          Country <input type="text" name="country" />
        </h3>

        <h3>
          Hobbies{" "}
          Drawing <input type="checkbox" />
          Singing <input type="checkbox" />
          Dancing <input type="checkbox" />
          Sketching <input type="checkbox" />
          Others <input type="checkbox" /> <input type="text" />
        </h3>

        <h3>Qualification</h3>
        <table border="1">
          <thead>
            <tr>
              <th>SI.No.</th>
              <th>Examination</th>
              <th>Board</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Class X</td>
              <td><input type="text" /></td>
            </tr>
            <tr>
              <td>2</td>
              <td>Class XII</td>
              <td><input type="text" /></td>
            </tr>
            <tr>
              <td>3</td>
              <td>Graduation</td>
              <td><input type="text" /></td>
            </tr>
            <tr>
              <td>4</td>
              <td>Masters</td>
              <td><input type="text" /></td>
            </tr>
          </tbody>
        </table>

        <h3>
          Courses Applied For <br />
          BCA <input type="radio" name="course" />
          B.Com <input type="radio" name="course" />
          B.Sc <input type="radio" name="course" />
          B.A <input type="radio" name="course" />
        </h3>

        <br />

        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </form>
    </div>
  );
}

export default Assignment8;