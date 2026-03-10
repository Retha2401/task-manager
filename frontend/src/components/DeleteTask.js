export default function DeleteTask(id,loadTasks){

const btn=document.createElement("button");

btn.innerText="Delete";

btn.onclick=async()=>{

await fetch(`http://localhost:5000/tasks/${id}`,{
method:"DELETE"
});

loadTasks();

};

return btn;

}