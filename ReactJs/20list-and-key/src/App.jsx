function App() {
  const students = ["Shrutika", "siya", "Rahul", "Sneha"];

  const data =[
    {
      id: 1, name : "shrutika",
      id: 2, name : "Pritesh",
      id: 3, name : "Vaibhavi",
      id: 4, name : "Raj",

    },

  ]


  let details=[
      {
   id:101 , nameOfStudent:"Shrutika Dhanad"
      },
      {
        id:102 , nameOfStudent:"Vaibhavi  Bornare"

      },
      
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

    <div>


    {
      details.map((det)=>(
        <p key={det.id}>
      
         {det.nameOfStudent} 

        </p>
      ))
    }

    </div>

    </div>
    
  );
}

export default App;