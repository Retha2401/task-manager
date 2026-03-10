import DeleteTask from "./DeleteTask.js";

export default async function TaskList(loadTasks){

const res=await fetch("http://localhost:5000/tasks");

const tasks=await res.json();

const ul=document.createElement("ul");

tasks.forEach(task=>{

const li=document.createElement("li");

li.innerHTML=`
${task.name} - ${task.description} (${task.status})
`;

li.appendChild(DeleteTask(task._id,loadTasks));

ul.appendChild(li);

});

return ul;

}