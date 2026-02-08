import Card from "./Card";
function Cards({users,handleRemoveUser}) {
  return (
    <div className="w-full max-h-96 overflow-auto p-4 flex justify-center gap-4">
     {users.map((item,index)=>{
      return <Card user={item} key={index} handleRemoveUser={handleRemoveUser} id={index}/>
     })}
      
    </div>
  )
}

export default Cards