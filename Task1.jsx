function Students() {
  const students = [
    { name: "Ali", age: 15, class: "9th" },
    { name: "Sara", age: 16, class: "10th" },
    { name: "Ahmed", age: 14, class: "8th" }
  ];

  return (
    <div>
      <h2>Students List</h2>
      {students.map((s, index) => (
        <p key={index}>
          {s.name} - {s.age} - {s.class}
        </p>
      ))}
    </div>
  );
}


export default(Students);