import React from 'react'
import Todo from './Todo'
import style from './Todos.module.css'

export default function Todos(props) {
  return (
    <div className={style.todos}>
      {props.todos.map(todo => (
        <Todo
          todo={todo.event}
          key={todo.id}
          id={todo.id}
          onRemoveTodo={props.onRemoveTodo}
        />
      ))}
    </div>
  );
}
