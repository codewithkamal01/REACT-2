function Card({user,handleRemoveUser,id}) {
  return (
    <div className="w-48 h-full bg-zinc-100 rounded-lg flex flex-col items-center p-2">
      <div className="image w-[8vh] h-[8vh] bg-zinc-200 rounded-full overflow-hidden">
        <img className="w-full h-full object-cover" src={user.image} alt="" />
      </div>
      <h1 className="mt-1 text-xl font-semibold">{user.name}</h1>
      <h4 className="opacity-50 text-xs font-semibold">{user.email}</h4>
      <p className="mt-1 text-xs text-center leading-4 tracking-tight font-semibold">Lorem ipsum dolor sit amet consectetur adipisicing elit, numquam debitis doloremque officiis!</p>
      <button onClick={()=>handleRemoveUser(id)} className="mt-2 text-xs bg-red-600 text-white px-3 py-1 rounded-md font-semibold">Remove It</button>
    </div>
  );
}

export default Card;
