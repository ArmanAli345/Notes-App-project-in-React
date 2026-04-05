import  { useState } from "react"


const App=()=>
{

  const [title,setTitle ]= useState("")
  const [details,setdetails]=useState("")
  const [task,setTask]=useState([])

  const SubmitHandler=(e)=>{
e.preventDefault()
    
const CopyTask=[...task];
CopyTask.push({title,details})
setTask(CopyTask)


    setTitle("")
    setdetails("")
  }

  const deletenote=(idx)=>{
const CopyTask=[...task];

CopyTask.splice(idx,1)
setTask(CopyTask)

  }


    return(


<>

<div className="h-screen lg:flex bg-black text-white  ">
  <form onSubmit={
    (e)=>{SubmitHandler(e)}
  
  } 
  className="flex items-start gap-4 lg:w-1/2 p-10 flex-col  ">

<h1 className="text-4xl font-bold">Add Notes</h1>

  <input type="text "
 placeholder="Enter Notes Heading" 
 className="px-5 py-2 border-2 rounded w-full font-medium outline-none " 
 value={title}
 onChange={
  (e)=>{
    setTitle(e.target.value)
  }
 }
 />

<textarea type="text"
 placeholder="Write Details"
 className="px-5 py-2 border-2 rounded h-32 font-medium w-full outline-none flex items-start flex-row "
 value={details}
 onChange={
  (e)=>{
    setdetails(e.target.value)
  }
 }
 />

 <button className="px-5 py-2 active:scale-95 border-2 rounded bg-white font-medium text-black w-full ">Add Note</button>


 

</form>


<div className="lg:border-l-2 p-10  lg:w-1/2">
<h1 className="text-4xl font-bold">Recent Notes</h1>
  <div className="flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]">
   {task.map(function(elem, idx){
    return  <div key={idx} className=" flex justify-between flex-col items-start  relative h-52 w-40 rounded-2xl bg-cover text-black pt-9 pb-8 px-4 bg-[url('https://upload.wikimedia.org/wikipedia/commons/6/6a/Notepad_clipart.png')]">
      <div>
        <h3 className=" leading-tight text-lg font-bold">{elem.title}</h3>
      <p className="mt-3 leading-tight text-xs font-semibold text-gray-600  ">{elem.details}</p>
      </div>
      <button onClick={()=>{
        deletenote(idx)
      }} className="w-full bg-red-500 cursor-pointer active:scale-95  py-1 ml-2 text-xs rounded font-bold  text-white ">Delete </button>
    </div>
   })}
   
    
    
  </div>
</div>
</div>
</>


) 
}

export default App