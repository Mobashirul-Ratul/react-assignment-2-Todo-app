import React,{useState} from 'react'
import style from './Newtodo.module.css'

export default function Newtodo(props) {


  const [todo, setTodo] = useState({ title: "", desc: "" })

  const { title, desc } = todo;
 
  
  

  const handleInputChange = (event) => {
    const name = event.target.name;

    setTodo((oldTodo) => {
      
      return { ...oldTodo, [name]: event.target.value }
     
      
    })
     
    
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    props.onAddTodo(todo);
    setTodo({ title: '', desc: '' });
    
   }


  return (
    <form className={style.form} onSubmit={handleSubmit}>
      <div className={style['form-field']}>
        <label htmlFor="title">Title : </label>
        <input
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={handleInputChange}
        />
      </div>
      <div className={style['form-field']}>
        <label htmlFor="desc">Description : </label>
        <textarea
          type="text"
          name="desc"
          id="desc"
          value={desc}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <button type="submit">Add todo</button>
      </div>
    </form>
  );
}
