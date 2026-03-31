import React from "react";

function Assignment6() {
  return (
    <div>
      <h2 style={{ textAlign: "center", textDecoration: "underline" }}>
        STUDENT REGISTRATION FORM
      </h2>

      <form>
        <table>
          <tbody>
            <tr>
              <td>FIRST NAME</td>
              <td>
                <input type="text" /> (max 30 characters a-z and A-Z)
              </td>
            </tr>

            <tr>
              <td>LAST NAME</td>
              <td>
                <input type="text" /> (max 30 characters a-z and A-Z)
              </td>
            </tr>

            <tr>
              <td>DATE OF BIRTH</td>
              <td>
                <select><option>Day</option></select>
                <select><option>Month</option></select>
                <select><option>Year</option></select>
              </td>
            </tr>

            <tr>
              <td>EMAIL ID</td>
              <td><input type="email" /></td>
            </tr>

            <tr>
              <td>MOBILE NUMBER</td>
              <td>
                <input type="text" /> (10 digit number)
              </td>
            </tr>

            <tr>
              <td>GENDER</td>
              <td>
                Male <input type="radio" name="gender" />
                Female <input type="radio" name="gender" />
              </td>
            </tr>

            <tr>
              <td>ADDRESS</td>
              <td>
                <textarea cols="40" rows="5"></textarea>
              </td>
            </tr>

            <tr>
              <td>CITY</td>
              <td>
                <input type="text" /> (max 30 characters a-z and A-Z)
              </td>
            </tr>

            <tr>
              <td>PIN CODE</td>
              <td>
                <input type="text" /> (6 digit number)
              </td>
            </tr>

            <tr>
              <td>STATE</td>
              <td>
                <input type="text" /> (max 30 characters a-z and A-Z)
              </td>
            </tr>

            <tr>
              <td>COUNTRY</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td>HOBBIES</td>
              <td>
                Drawing <input type="checkbox" />
                Singing <input type="checkbox" />
                Dancing <input type="checkbox" />
                Sketching <input type="checkbox" />
                Others <input type="checkbox" /> <input type="text" />
              </td>
            </tr>

            <tr>
              <td>QUALIFICATION</td>
              <td>
                <table border="1">
                  <thead>
                    <tr>
                      <th>SI.No.</th>
                      <th>Examination</th>
                      <th>Board</th>
                      <th>Percentage</th>
                      <th>Year of Passing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Class X</td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>XII</td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>Graduation</td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td>Masters</td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>

            <tr>
              <td>COURSES APPLIED FOR</td>
              <td>
                BCA <input type="radio" name="course" />
                B.Com <input type="radio" name="course" />
                B.Sc <input type="radio" name="course" />
                B.A <input type="radio" name="course" />
              </td>
            </tr>

            <tr>
              <td colSpan="2" style={{ textAlign: "center" }}>
                <input type="submit" value="Submit" />
                <input type="reset" value="Reset" />
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
}

export default Assignment6;