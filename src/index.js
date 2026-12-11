import "./style.css"
import * as taskModule from "./task.js"
import * as taskUIModule from "./taskUI.js"
import * as taskFormModule from "./taskForm.js"
import * as sidebarUIModule from "./sidebarUI.js"
import * as allTaskUIModule from "./allTaskUI.js"

console.log('Hello, This is start of Todo list')

console.log(taskModule.firstTask)

taskUIModule.addTask()
sidebarUIModule.drawSidebar()


const sidebar = document.querySelector('.sidebar')
const container = document.querySelector('.container')

document.addEventListener('click', (event) => {
    if(event.target.classList.contains('plus-icon')) {taskFormModule.taskFormDOM()}

    if(event.target.classList.contains('form-close')) {
            const formContainer = document.querySelector('.task-form-container')
            formContainer.remove()
            taskUIModule.addTask()
    }

    if(event.target.matches('.delete-task')){
        const id = event.target.dataset.taskId
        taskModule.removeTask(id)

        console.log(taskModule.accessTaskList())

        allTaskUIModule.drawAllTasks(taskModule.accessTaskList())
        taskUIModule.addTask()
    }
    
    if(event.target.classList.contains('all-task')){
        allTaskUIModule.drawAllTasks(taskModule.accessTaskList())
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
    taskModule.addTaskToList(taskMaker)
    console.log(taskModule.accessTaskList())

    allTaskUIModule.drawAllTasks(taskModule.accessTaskList())

    taskUIModule.addTask()
})

