export default function EmployeeCard({ employee, isTopPerformer }) {
    return (
      <div
        style={{
          border: "1px solid #ccc",
          padding: "15px",
          marginBottom: "10px",
          borderRadius: "8px",
          backgroundColor: isTopPerformer ? "#d1fae5" : "#f9fafb"
        }}
      >
        <h3>{employee.name}</h3>
        <p>Department: {employee.department}</p>
        <p>Performance Score: {employee.score}</p>
        {isTopPerformer && <strong>🏆 Top Performer</strong>}
      </div>
    );
  }
  