import React from "react"
import TodoItem from "./components/TodoItem"

//Componente todolist que recebe a lista de tarefas para mostar

export default function todolist([todos, removeTask]){
    return(
        <ul style={style.list}>
            {todos.map((todo) =>(
                <TodoItem key = {todo.id} tod={todo}  removeTask={removeTask}/>
            ))}
        </ul>
    )

}
const style = {
    list: {
        listStyle:"none",
        padding: "0px"
    }
}