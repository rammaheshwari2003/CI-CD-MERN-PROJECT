import { useEffect, useState } from "react";
import api from "./api";

const App = () => {

  const [input, setInput] = useState({});
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState("");
  

  const handleInput = (e) => {
    const {name, value} = e.target;
    setInput({...input, [name]:value});
  }


  const handleSubmit = async(e) => {
    e.preventDefault();

      if(!input.title.trim()) return;

      if(editId){
        await api.put(`/tasks/update/${editId}`, input);
        setInput({title:"", description:""});

      } else {

      await api.post("/tasks/create", input);
      setInput({title:"", description:""});
     }
     setEditId("");
     getAll();
   };

  const getAll = async()=>{
    const res = await api.get("/tasks/getAll");
    setData(res.data.tasks);
  };

  useEffect(()=>{
    getAll();
  }, []);

  const handleDelete = async(id)=> {
    await api.delete(`/tasks/delete/${id}`);
    getAll();
  }

  const handleUpdate = async(task) => {
      setInput({title: task.title, description: task.description});
      setEditId(task._id);
    }

  return (
    <div>
      <h1>CI-CD MERN Task App</h1>
      <form onSubmit={handleSubmit}>
        <input 
        type="text"
        placeholder="Enter Title" 
        name="title"
        value={input.title}
        onChange={handleInput}
        />
        <input 
        type="text"
        placeholder="Enter description"
        name="description"
        value={input.description}
        onChange={handleInput} 
        />
        <button type="submit">
          {editId ? "Update Task" : "Add Task"}
          </button>
      </form>
      <hr />
      {data.length === 0 ? (<p>No record found</p>) : (
      data.map((task, index)=>(
       <>
        <div>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <button onClick={(e)=>handleUpdate(task)}>Update</button>
          <button onClick={(e)=>handleDelete(task._id)}>Delete</button>
        </div>
    <hr />
    </>
      ))
    ) }
    </div>
  )
};

export default App;