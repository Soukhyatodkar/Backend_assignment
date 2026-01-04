export default function Page() {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "40px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        lineHeight: 1.6,
      }}
    >
      <h1>Internship Backend API & Frontend</h1>

      <div style={{ background: "#f0f4ff", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <p style={{ margin: "0 0 10px 0", fontWeight: "bold", color: "#667eea" }}>
          ℹ️ This is a full-stack application that cannot be previewed in v0
        </p>
        <p style={{ margin: 0 }}>
          The project consists of a Java Spring Boot backend and React frontend that need to run on separate servers.
        </p>
      </div>

      <h2>Quick Start</h2>

      <h3>1. Download the Project</h3>
      <p>Click the download button (top right) to get all source code</p>

      <h3>2. Run Backend (Terminal 1)</h3>
      <pre
        style={{
          background: "#f5f5f5",
          padding: "15px",
          borderRadius: "4px",
          overflow: "auto",
        }}
      >
        {`cd backend
mvn spring-boot:run`}
      </pre>
      <p>
        Backend starts on: <code>http://localhost:8080</code>
      </p>

      <h3>3. Run Frontend (Terminal 2)</h3>
      <pre
        style={{
          background: "#f5f5f5",
          padding: "15px",
          borderRadius: "4px",
          overflow: "auto",
        }}
      >
        {`cd frontend
npm install
npm start`}
      </pre>
      <p>
        Frontend starts on: <code>http://localhost:3000</code>
      </p>

      <h2>Features Included</h2>
      <ul>
        <li>✅ User Authentication (JWT)</li>
        <li>✅ User Registration & Login</li>
        <li>✅ Role-Based Access Control (Admin/User)</li>
        <li>✅ User Management APIs</li>
        <li>✅ Task CRUD Operations</li>
        <li>✅ Admin Panel</li>
        <li>✅ PostgreSQL Database</li>
        <li>✅ Responsive React UI</li>
      </ul>

      <h2>Technology Stack</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          <tr style={{ borderBottom: "1px solid #ddd" }}>
            <td style={{ padding: "10px", fontWeight: "bold" }}>Backend</td>
            <td style={{ padding: "10px" }}>Java 17, Spring Boot 3.2, PostgreSQL, JWT</td>
          </tr>
          <tr style={{ borderBottom: "1px solid #ddd" }}>
            <td style={{ padding: "10px", fontWeight: "bold" }}>Frontend</td>
            <td style={{ padding: "10px" }}>React 18, React Router, Axios</td>
          </tr>
          <tr>
            <td style={{ padding: "10px", fontWeight: "bold" }}>Database</td>
            <td style={{ padding: "10px" }}>PostgreSQL with JPA/Hibernate</td>
          </tr>
        </tbody>
      </table>

      <h2>Files Included</h2>
      <ul>
        <li>
          <code>README.md</code> - Complete project documentation
        </li>
        <li>
          <code>SETUP_GUIDE.md</code> - Quick setup instructions
        </li>
        <li>
          <code>RUNNING_LOCALLY.md</code> - How to run locally
        </li>
        <li>
          <code>backend/</code> - Java Spring Boot application
        </li>
        <li>
          <code>frontend/</code> - React application
        </li>
      </ul>

      <h2>Next Steps</h2>
      <ol>
        <li>Download the project using the button at top right</li>
        <li>Extract the ZIP file</li>
        <li>Follow the Quick Start steps above</li>
        <li>Test all features before submission</li>
        <li>Submit the complete project folder</li>
      </ol>

      <p
        style={{
          marginTop: "40px",
          paddingTop: "20px",
          borderTop: "1px solid #ddd",
          color: "#666",
          fontSize: "14px",
        }}
      >
        This is a production-ready full-stack application ready for your internship assignment submission.
      </p>
    </div>
  )
}
