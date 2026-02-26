import { useState, useEffect } from 'react'
import Navbar from './Navbar.jsx'
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfinished, setshowfinished] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }

  }, [])

  const togglefinished = (e) => {
    setshowfinished(!showfinished)
  }

  const savetols = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }


  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
    settodo("")
    savetols()
    // console.log(todos)
  }
  const handleEdit = (e, id) => {
    let tada = todos.filter(item =>
      item.id === id

    )
    settodo(tada[0].todo)
    let newtodos = todos.filter(item => {
      return item.id !== id
    })
    settodos(newtodos)
    savetols()

  }
  const handleDelete = (e, id) => {
    let newtodos = todos.filter(item => {
      return item.id !== id
    })
    settodos(newtodos)
    savetols()

  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    console.log(id)
    let index = todos.findIndex(item => {
      return item.id === id
    })
    console.log(index)
    let newtodos = [...todos]
    newtodos[index].iscompleted = !newtodos[index].iscompleted
    settodos(newtodos)
    savetols()

  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-10 bg-blue-300 w-[70vw] min-h-[70vh]">

        <div className="addtodo">
          <h1 className='text-xl font-bold'>Add your Todo</h1>
          <input onChange={handleChange} value={todo} className='bg-gray-400 p-1 rounded-md font-bold w-1/2 border-black' type="text" />
          <button onClick={handleAdd} disabled={todo.length < 3} className='bg-blue-600 p-1 px-5 py-1 mx-5 rounded-md  hover:bg-blue-800 text-white disabled:bg-blue-950'>Add</button>

        </div>
        <input onChange={togglefinished} type="checkbox" checked={showfinished} name="" id="" />Show finished
        <h1 className='text-xl font-bold'>Your Todos</h1>
        <div className="todos">
          {todos.length == 0 && <div className='m-5 font-medium'>Oops!!Nothing to display🥲</div>}
          {todos.map(item => {
            return (showfinished || !item.iscompleted) && <div key={item.id} className="todo flex w-1/2 justify-between items-center  my-2 space-x-2 font-bold bg-blue-200 p-3 rounded-xl">
              <div className="inputcheck flex space-x-2">
                <input onChange={handleCheckbox} type="checkbox" checked={item.iscompleted} name={item.id} id="" />
                <div className={item.iscompleted ? "line-through" : ""} >{item.todo}</div>
              </div>
              <div className="buttons flex space-x-3">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-blue-600 p-1 px-5 py-1  rounded-md hover:bg-blue-800 text-white'>Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-blue-600 p-1 py-1 px-5 rounded-md hover:bg-blue-800 text-white'>Delete</button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
