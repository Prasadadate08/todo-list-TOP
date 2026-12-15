import "./style.css"
import * as taskModule from "./task.js"
import * as taskUIModule from "./taskUI.js"
import * as taskFormModule from "./taskForm.js"
import * as sidebarUIModule from "./sidebarUI.js"
import * as allTaskUIModule from "./allTaskUI.js"
import * as projectModule from "./projects.js"
import * as constants from "./constants.js"
import * as projectUIModule from "./projectUI.js"
import * as projectForm from "./projectForm.js"

console.log('Hello, This is start of Todo list')


taskUIModule.addTask()
projectUIModule.addProject()
// console.log(projectModule.getProjects()[0].id)
// // sidebarUIModule.drawSidebar()
// // projectUIModule.drawDefaultProject()

const projectOne = new projectModule.Project('Project One')

// // console.log(projectOne)

projectModule.addProjects(projectOne)

// console.log(projectModule.getProjects())
// for(let {id,name} of projectModule.getProjects()){
//     console.log(id, name)
// }

const naruto = new taskModule.Task("Naruto","watch it please",'20-07-2026','High pri',projectOne.id)
const bleach = new taskModule.Task('Bleach',"Ended in 2026",'Not sure','low')

taskModule.addTaskToList(naruto)
taskModule.addTaskToList(bleach)
// console.log(taskModule.accessTaskList())
// console.log(projectModule.getProjects())
// projectUIModule.drawProjects()

sidebarUIModule.drawSidebar()

const sidebar = document.querySelector('.sidebar')
const container = document.querySelector('.container')




document.addEventListener('click', (event) => {

    // const addTaskBtn = document.querySelector('.addTask-icon')

    // addTaskBtn.addEventListener('click', (event) => {
    //     taskFormModule.taskFormDOM(constants.DEFAULT_PROJECT_ID)
    // })

    if(event.target.classList.contains('addProject-icon')) {projectForm.drawProjectForm()}


    if(event.target.classList.contains('form-close')) {
            const formContainer = document.querySelector('.form-container')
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
    }

    if(event.target.matches('.default-projects')){
        const defaultArr = taskModule.getTasksByProject(constants.DEFAULT_PROJECT_ID)
        allTaskUIModule.drawAllTasks(defaultArr)
        taskUIModule.addTask()

        console.log(event.target, event.target.dataset.projectId)

        const addTaskBtn = document.querySelector('.addTask-icon')

        addTaskBtn.addEventListener('click', (event) => {
            taskFormModule.taskFormDOM(constants.DEFAULT_PROJECT_ID)
        })
    }

    if((event.target.matches('.todo') && event.target.closest('div').matches('.side-section'))){
        container.textContent=''
        taskUIModule.addTask()
        projectUIModule.addProject()

        console.log(event.target)

        const addTaskBtn = document.querySelector('.addTask-icon')

        addTaskBtn.addEventListener('click', (event) => {
            taskFormModule.taskFormDOM(constants.DEFAULT_PROJECT_ID)
        })
    }

    if(event.target.closest('div').matches('.project-item')){
        console.log(event.target, event.target.dataset.projectId)
        const projectBtnId = event.target.dataset.projectId
        console.log('project clicked!', projectBtnId)
        const projectArr = taskModule.getTasksByProject(event.target.dataset.projectId)
        allTaskUIModule.drawAllTasks(projectArr)
        taskUIModule.addTask()


        const addTaskBtn = document.querySelector('.addTask-icon')

        addTaskBtn.addEventListener('click', (event) => {
            taskFormModule.taskFormDOM(projectBtnId)
        })
    }

})



container.addEventListener('submit', (event) => {

    if(!event.target.matches('.task-form')) {return}

    const projectTaskBtnID = document.querySelector('.add-task')

    event.preventDefault()

    const data = Object.fromEntries(new FormData(event.target));

    const newTask = new taskModule.Task(data.title, data.description, data.duedate, data.priority, projectTaskBtnID.dataset.projectTaskId)

    console.log(newTask)

    const formContainer = document.querySelector('.form-container')
    formContainer.remove()
    
    console.log(`This is newTask: ${newTask}`)
    taskModule.addTaskToList(newTask)
    console.log(taskModule.accessTaskList())

    // allTaskUIModule.drawAllTasks(taskModule.accessTaskList())

    taskUIModule.addTask()
})


container.addEventListener('submit', (event) => {

    if(!event.target.matches('.project-form')) {return}
    event.preventDefault()

    const data = Object.fromEntries(new FormData(event.target));

    const newProject = new projectModule.Project(data.title,undefined,data.desc)

    console.log(`This is data: ${data}`)
    console.log(newProject)

    const formContainer = document.querySelector('.form-container')
    formContainer.remove()
    
    console.log(`This is newProject: ${newProject}`)
    projectModule.addProjects(newProject)
    console.log(projectModule.getProjects())

    sidebarUIModule.drawSidebar()
    
    taskUIModule.addTask()
    projectUIModule.addProject()
})

