import React,{useState} from 'react'
import Todos from './Todos'
import style from './Home.module.css'
import Newtodo from './Newtodo';
import { v4 as uuidv4 } from 'uuid';



export default function Home() {

  const [todos, setTodos] = useState([]);
  

  const handleNewTodo = (event) => {
    setTodos((prevTodos) => {
      return [...prevTodos, { id: uuidv4(), event }]
    })
    
  };
    const handleRemoveTodo = (id) => {
    
      setTodos((prevtodos) => {
          const filteredTodos = todos.filter(todo => todo.id !== id);
        return filteredTodos;
      });
    };
  
  return (
    <div className={style.container}>
      <h1 style={{ color: 'white' }}>Todo App</h1>
      <Newtodo onAddTodo={handleNewTodo} />
      <Todos todos={todos} onRemoveTodo={handleRemoveTodo} />
    </div>
  );
}
