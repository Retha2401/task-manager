export default function AddTask(loadTasks){

const form=document.createElement("form");

form.innerHTML=`
<input type="text" id="name" placeholder="Task Name" required>
<input type="text" id="description" placeholder="Description" required>
<button>Add Task</button>
`;

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const name=document.getElementById("name").value;
const description=document.getElementById("description").value;

await fetch("http://localhost:5000/tasks",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,description})

});

form.reset();
loadTasks();

});

return form;

}