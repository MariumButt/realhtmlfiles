export default function Assignment2() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>NESTED LIST</h1>

      <ul>
        <li><strong>A</strong></li>

        <li>
          <strong>B</strong>
          <ol>
            <li>B1</li>

            <li>
              B2
              <ul>
                <li>
                  B2a
                  <ul>
                    <li>B2aa</li>
                    <li>B2ab</li>
                  </ul>
                </li>
                <li>B2b</li>
                <li>B2c</li>
              </ul>
            </li>

            <li>B3</li>

            <ol>
              <li>B31</li>
              <li>B32</li>
            </ol>
          </ol>
        </li>
      </ul>

      <ul>
        <li><strong>C</strong></li>
      </ul>
    </div>
  );
}