import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid'

function App() {
  const [Todo, setTodo] = useState("")
  const [Todos, setTodos] = useState([])
  const [finised, setfinised] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("Todos")
    if (todostring) {
      let Todos = JSON.parse(localStorage.getItem("Todos") || "null")
      setTodos(Todos)
    }
  }, [])

  useEffect(() => {
    if (Todos.length > 0) {
      localStorage.setItem("Todos", JSON.stringify(Todos));
    }
  }, [Todos]);

  const saveToLS = (params) => {
    localStorage.setItem("Todos", JSON.stringify(Todos))
  }

  const toggleFinished = (e) => {
    setfinised(!finised);
  }

  const HandleAdd = () => {
    if (Todo) {
      setTodos([...Todos, { id: uuidv4(), Todo, iscompleted: false }])
      setTodo("")
      saveToLS()
    }
  }

  const handlechange = (e) => {
    setTodo(e.target.value)
  }

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = Todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = [...Todos];
    newTodos[index].iscompleted = !newTodos[index].iscompleted;
    setTodos(newTodos);
    saveToLS()
  }

  const HandleDelete = (e, id) => {
    let newTodos = Todos.filter(item => {
      return item.id !== id
    });
    if (confirm("Are you sure! want to delete?")) {
      setTodos(newTodos);
      saveToLS()
    }
  }

  const HandleEdit = (e, id) => {
    let t = Todos.filter(i => i.id === id)
    setTodo(t[0].Todo)
    let newTodos = Todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className="md:container bg-blue-200 md:w-1/2 my-4 mx-auto rounded-xl p-5 min-h-[70vh]">
        <div className="addtodo my-2 flex gap-4 flex-col">
          <h2 className='text-2xl font-bold'>Add the Todo</h2>
          <input onChange={handlechange} value={Todo} type="text" className='w-full rounded-lg p-2 text-lg' />
          <button onClick={HandleAdd} className='bg-blue-600 hover:bg-blue-700 p-3 text-white rounded-md font-bold w-full py-1.5 px-5 text-lg'>Save </button>
        </div>

          <input onChange={toggleFinished} type="checkbox" checked={finised} className='my-4'/> Show Finished
          <h2 className='text-xl font-bold'>Your Todo</h2>

        <div className="Todos">
          {Todos.length === 0 && <div className='m-5'>No Todos to Display</div>}

          {Todos.map(items => {
            return (finised || !items.iscompleted) && <div key={items.id} className="Todo flex justify-between md:w-1/2 items-center w-3/4 my-2">
              <div className='flex gap-6'>
                <input type="checkbox" name={items.id} onChange={handlecheckbox} checked={items.iscompleted} id="" />
                <div className={items.iscompleted ? "line-through" : ""}>{items.Todo}</div>
              </div>

              <div className="buttons flex h-full">
                <button onClick={(e) => HandleEdit(e, items.id)} className='bg-blue-600 hover:bg-blue-700 p-3 text-white rounded-md m-1 mx-1 font-bold text-sm py-1'><FaEdit /></button>
                <button onClick={(e) => HandleDelete(e, items.id)} className='bg-blue-600 hover:bg-blue-700 p-3 text-white rounded-md m-1 mx-1 font-bold text-sm py-1'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
