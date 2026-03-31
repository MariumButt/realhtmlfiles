import React from "react";

function Assignment5() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>REGISTER</h1>

      <form>
        <label>
          First Name:{" "}
          <input type="text" name="firstName" placeholder="John" />
        </label>

        {"  "}

        <label>
          Last Name:{" "}
          <input type="text" name="lastName" placeholder="Smith" />
        </label>

        <br /><br />

        <label>
          <input type="radio" name="gender" value="Male" /> Male
        </label>

        <label>
          <input type="radio" name="gender" value="Female" /> Female
        </label>

        <label>
          <input type="radio" name="gender" value="Other" /> Other
        </label>

        <br /><br />

        <label>
          Email:{" "}
          <input type="email" name="email" placeholder="your email" />
        </label>

        {"  "}

        <label>
          Password:{" "}
          <input type="password" name="password" placeholder="your password" />
        </label>

        <br /><br />

        <label>
          Birthday:
          <select name="month">
            <option>Month</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
            <option>August</option>
            <option>September</option>
            <option>October</option>
            <option>November</option>
            <option>December</option>
          </select>

          <select name="day">
            <option>Day</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>

          <select name="year">
            <option>Year</option>
          </select>
        </label>

        <br /><br />

        <label>
          <input type="checkbox" name="terms" /> I agree to the terms and conditions
        </label>

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Assignment5;