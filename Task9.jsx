function Employees() {
  const employees = [];

  return (
    <div>
      {employees.length === 0 ? (
        <h3>No Employees Found</h3>
      ) : (
        employees.map((emp, i) => <p key={i}>{emp}</p>)
      )}
    </div>
  );
}

export default(Employees);