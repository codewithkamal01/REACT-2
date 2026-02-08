import Cards from "./components/Cards";
import Form from "./components/Form";
import { useState } from "react"

function App() {
  const [users, setUsers] = useState([]);

  const handleFormSubmitData=(data)=>{
    setUsers([...users,data])
  }
  const handleRemoveUser=(id)=>{
    setUsers(()=>users.filter((item,index)=>index!==id))
  }


  return (
    <div className="w-full h-screen bg-zinc-200 flex items-center justify-center">
      <div className="container mx-auto">
        <Cards handleRemoveUser={handleRemoveUser} users={users}/>
        <Form handleFormSubmitData={handleFormSubmitData} />
      </div>
    </div>
  );
}

export default App;
