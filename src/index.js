import "./style.css"
import * as taskModule from "./task.js"
import * as taskUIModule from "./taskUI.js"
import * as taskForm from "./taskForm.js"
import * as sidebarUIModule from "./sidebarUI.js" 

console.log('Hello, This is start of Todo list')

console.log(taskModule.firstTask)

taskUIModule.addTask()
sidebarUIModule.drawSidebar()

const sidebar = document.querySelector('.sidebar')
const container = document.querySelector('.container')

container.addEventListener('click', (event) => {
    if(!event.target.classList.contains('plus-icon')) {return}
    console.log('Plus icon clicked')
    taskForm.taskFormDOM()
})

container.addEventListener('click', (event) => {
    if(!event.target.classList.contains('add-task')) {return}

    let form = document.querySelector('form')
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log(data)

    const taskOne = new taskModule.createTask(data.title, data.description, data.duedate, data.priority)

    console.log(taskOne)

    const formContainer = document.querySelector('.task-form-container')
    // formContainer.textContent =''
    formContainer.remove()

    console.log(taskOne)
    taskUIModule.addTask()
})

container.addEventListener('click', (event) => {
    event.preventDefault()
    if(!event.target.classList.contains('form-close')) {return}
    console.log('form close clicked!')
    const formContainer = document.querySelector('.task-form-container')
    // formContainer.textContent =''
    formContainer.remove()
    taskUIModule.addTask()
})