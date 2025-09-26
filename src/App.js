import React , {useState} from "react";
import TodoList from "./components/todoList";

// Componente principal da aplicação

export default function App(){
  //Ver estado que guarda a lista de tarefa
const [todos, setTodos] = useState([]);
  //ver estado de input da tarefa
const [newTask, setNewTask] = useState("");
//Função que adiciona uma nova tarefa ba lista de tarefa
const addTask = () =>{
  if(newTask.trim()=== "") return;
  //Cria um objeto tarefa
  const newTodo = {id:DataTransfer.now(), text:newTask}

  //Atualiza a lista armazenada em "todos"
  setTodos([...todos, newTodo]);
}


}