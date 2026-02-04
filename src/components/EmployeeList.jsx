const EmployeeList = ({ employees, loading, onDelete }) => {
  if (loading) return <p>Loading...</p>;
  if (!loading && employees.length === 0) {
  return <p>No employees found</p>;
}


  return (
    <ul>
      {employees.map(emp => (
        <li key={emp.id}>
          {emp.name} - {emp.role}
          <button onClick={() => onDelete(emp.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default EmployeeList;
