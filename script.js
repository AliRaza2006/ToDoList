let clrEl=document.getElementById("clr-el")
let addEl=document.getElementById("add-el")
let bgIn=document.getElementById("bg-in")
let txtIn=document.getElementById("txt-in")
let ulEl=document.getElementById("ul-el")
let inputEl=document.getElementById("input-el")
let bEl=document.getElementById("b-el")
let tasks=[]
let listitems=""
let tasksFromLocalStorage=JSON.parse(localStorage.getItem("tasks"))
if(tasksFromLocalStorage)
{
for(let j=0;j<tasksFromLocalStorage.length;j++)
{
    tasks[j]=tasksFromLocalStorage[j]
}
rendertasks()
}
addEl.addEventListener("click",function()
{  
    if(inputEl.value!="")
    {
   tasks.push(inputEl.value)
   inputEl.value=""
   rendertasks() 
    }
    localStorage.setItem("tasks",JSON.stringify(tasks))
})
function rendertasks() {
    listitems = ""; // Reset the listitems string
    for ( i=0; i < tasks.length; i++) {
        listitems += `
            <h3>Task ${i + 1}</h3>
            <div class='list'>
                <li>${tasks[i]}</li>
                <div class='rem-edit'>
                    <button class='btnicon rem-task' data-index='${i}'>
                        <span class="material-symbols-outlined">delete</span>
                    </button>
                    <button class='btnicon ed-task' data-index='${i}'>
                        <span class="material-symbols-outlined">edit</span>
                    </button>
                </div>
            </div>`;
    }
    ulEl.innerHTML = listitems; // Render the updated list
}
clrEl.addEventListener("dblclick",function()
{
    listitems=""
    ulEl.innerHTML=""
    tasks.length=0
    i=0
    localStorage.removeItem("tasks")
})
let txtLocalStorage=localStorage.getItem("Text")
let bgLocalStorage=localStorage.getItem("Background")
bgIn.addEventListener("input",function(){
    localStorage.setItem("Background",bgIn.value)
    bEl.style.backgroundColor=bgIn.value
})
txtIn.addEventListener("input",function(){
    ulEl.style.color=txtIn.value
    localStorage.setItem("Text",txtIn.value)
})
window.addEventListener("load",function(){
    if(bgLocalStorage)
    {
        bEl.style.backgroundColor=bgLocalStorage
        bgIn.value=bgLocalStorage
    }
    if(txtLocalStorage)
    {
        ulEl.style.color=txtLocalStorage
        txtIn.value=txtLocalStorage
    }
})
ulEl.addEventListener("click", function (event) {
    const target = event.target.closest("button"); // Get the closest button element
    if (!target) return; // Ignore clicks outside buttons

    const taskIndex = target.dataset.index; // Get the task index from the data attribute

    if (target.classList.contains("rem-task")) {
        // Remove task
        tasks.splice(taskIndex, 1); // Remove the task from the array
        rendertasks(); // Re-render the tasks
        localStorage.setItem("tasks", JSON.stringify(tasks)); // Update localStorage
    }

    if (target.classList.contains("ed-task")) {
        // Edit task
        const newTask = prompt("Edit your task:", tasks[taskIndex]); // Prompt user to edit task
        if (newTask !== null && newTask.trim() !== "") { // Validate the input
            tasks[taskIndex] = newTask.trim(); // Update the task
            rendertasks(); // Re-render the tasks
            localStorage.setItem("tasks", JSON.stringify(tasks)); // Update localStorage
        }
    }
});

