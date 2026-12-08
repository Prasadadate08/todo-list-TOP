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
    if(event.target.classList.contains('plus-icon')) {taskForm.taskFormDOM()}
    if(event.target.classList.contains('form-close')) {
            const formContainer = document.querySelector('.task-form-container')
            formContainer.remove()
            taskUIModule.addTask()
    }

    
})

container.addEventListener('submit', (event) => {

    if(!event.target.matches('.task-form')) {return}
    event.preventDefault()

    const data = Object.fromEntries(new FormData(event.target));

    const taskMaker = new taskModule.Task(data.title, data.description, data.duedate, data.priority)

    console.log(taskMaker)

    const formContainer = document.querySelector('.task-form-container')
    formContainer.remove()

    console.log(taskMaker)
    taskMaker.addTaskToList()
    console.log(taskMaker.accessTaskList())
    taskUIModule.addTask()
    console.log(taskMaker.accessTaskList() === taskModule.firstTask.accessTaskList())
})
