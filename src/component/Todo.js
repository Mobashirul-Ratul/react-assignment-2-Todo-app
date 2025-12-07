import React from 'react';
import { FaRegTrashAlt } from 'react-icons/fa';
import style from './Todo.module.css'


export default function Todo(props) {
  const { title, desc } = props.todo;
  const { id } = props;

  const handleDelete = (id) => {
    props.onRemoveTodo(id)
  }

  return (
    <div className={style.todo}>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>

      <div>
        <button className={style.btn} onClick={() => {
          handleDelete(id);
        }}>
          <i>
            <FaRegTrashAlt />
          </i>
        </button>
      </div>
    </div>
  );
}
