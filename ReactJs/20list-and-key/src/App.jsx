function App() {
  const students = ["Shrutika", "siya", "Rahul", "Sneha"];

  const data =[
    {
      id: 1, name : "shrutika",
      id: 2, name : "Pritesh",
      id: 3, name : "Vaibhavi",
      id: 4, name : "Raj",

    }
  ]
  return (
    <div>
      <h1>Student List</h1>

      {students.map((stud)=>(
          <h2>{stud}</h2>
        ))}


    <hr />

    <div>
      <h2>Student data</h2>
      {
        data.map((dt)=>(
          <h3 key={dt.id}>
            {dt.name}
           

          </h3>
        ))
      }
    </div>

    </div>
    
  );
}

export default App;