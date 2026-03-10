import AddTask from "./components/AddTask.js";
import TaskList from "./components/TaskList.js";

export default async function App(){

const root=document.getElementById("root");

async function loadTasks(){

root.innerHTML="";

root.appendChild(AddTask(loadTasks));

const list=await TaskList(loadTasks);

root.appendChild(list);

}

loadTasks();

}