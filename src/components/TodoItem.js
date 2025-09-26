import react from "react";
// componente que mostra a tarefa a ser realizada
export default function TodoItem({todo, removeTask}){
    return(
        <li>
            {todo.date}---{todo.hora}---{todo.text}
            <button onClick={()=>removeTask(todo.id)}>Delete</button>
        </li>
    )
}
const styles = {
    item :{
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "15px",
        display: "flex",
        justifycontent: "space-between",
        alingnitens: "center"
    },
    button: {
        backround : "red",
        color: "withe",
        borde: "none",
        padding: "5px",
        cursor: "pointer",
        borderRadius: "5px"

    },
}