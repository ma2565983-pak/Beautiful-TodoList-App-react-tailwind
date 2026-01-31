import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";



function App() {
  const [todo, setTodo] = useState("");


  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos")
    return stored ? JSON.parse(stored) : []
  })

  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
  };

  const ToggleFinished = () => {
    setshowFinished(!showFinished)
  }

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleEdit = (e, id) => {
    let t = todos.filter(item => item.id === id)

    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
  };


  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
  };

  return (
    <>
      <Navbar />
      <div className="md:container bg-violet-200 mx-auto p-6 my-6 rounded-xl min-h-[80vh] md:w-[45%] shadow-2xl shadow-gray-600">

        <h1 className="font-bold text-xl text-center py-1.5 my-2">DoTodo - Manage Your Todos and Tasks easily 🌐</h1>
        <h2 className="font-bold text-lg">Add a Todo</h2>
        <div className="AddTodo flex md:flex-col justify-center gap-2">
          <input
            onChange={handleChange}
            value={todo}
            className="border border-black rounded-2xl bg-white md:w-full w-[90%] p-1 my-1 px-3"
            type="text"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length < 3}
            className="p-3 disabled:bg-violet-500 py-1 bg-violet-800 text-white rounded-3xl hover:bg-violet-900 hover:cursor-pointer my-2"
          >
            Save
          </button>
        </div>

        <input onChange={ToggleFinished} type="checkbox" checked={showFinished} /> Show Finished
        <h2 className="text-lg font-bold">Your Todos</h2>
        <div className="todos">

          {todos.length === 0 && <div className="m-3">No Todos to display</div>}

          {todos.map((item) => {
            return (showFinished || !item.isCompleted) && (
              <div
                key={item.id}
                className="todo flex justify-between items-center  my-4 w-full"
              >
                <div className="flex gap-8">
                  <input
                    onChange={handleCheckbox}
                    type="checkbox"
                    name={item.id}
                    checked={item.isCompleted}
                  />
                  <div className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </div>
                </div>

                <div className="buttons flex">
                  <button
                    onClick={(e) => handleEdit(e, item.id)}
                    className="p-3 py-1 bg-violet-800 text-white rounded-md hover:bg-violet-900 hover:cursor-pointer mx-4"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, item.id)}
                    className="p-3 py-1 bg-violet-800 text-white rounded-md hover:bg-violet-900 hover:cursor-pointer"
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
