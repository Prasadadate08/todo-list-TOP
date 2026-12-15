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


taskUIModule.addTask(constants.DEFAULT_PROJECT_ID)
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

console.log(taskModule.accessTaskList())
console.log(taskModule.removeTask('1'))
console.log(taskModule.accessTaskList())


document.addEventListener('click', (event) => {

    if(event.target.matches('.addTask-icon')){
        console.log('add new task icon', event.target)
        const projectBtnId = event.target.dataset.projectTaskId
        console.log('this is project btnid',projectBtnId)

        // taskFormModule.taskFormDOM(projectBtnId)

        if(projectBtnId){
            taskFormModule.taskFormDOM(projectBtnId)
        }
        else{
            taskFormModule.taskFormDOM(constants.DEFAULT_PROJECT_ID)
        }
    }

    if(event.target.classList.contains('addProject-icon')) {projectForm.drawProjectForm()}


    if(event.target.classList.contains('form-close')) {
        const formContainer = document.querySelector('.form-container')
        const projectBtnId = event.target.dataset.projectTaskId

        const projectArr = taskModule.getTasksByProject(projectBtnId)

        allTaskUIModule.drawAllTasks(projectArr)

        formContainer.remove()
        taskUIModule.addTask(projectBtnId)
    }

    if(event.target.matches('.delete-task')){
        const id = event.target.dataset.taskId
        const projectBtnId = event.target.dataset.projectTaskId
        taskModule.removeTask(id)
        console.log(taskModule.accessTaskList())
        const projectArr = taskModule.getTasksByProject(projectBtnId)

        console.log(projectArr.length)
        allTaskUIModule.drawAllTasks(projectArr)

        taskUIModule.addTask(projectBtnId)
    }
    
    if(event.target.classList.contains('all-task')){
        allTaskUIModule.drawAllTasks(taskModule.accessTaskList())
    }

    if(event.target.matches('.default-projects')){
        const defaultArr = taskModule.getTasksByProject(constants.DEFAULT_PROJECT_ID)
        allTaskUIModule.drawAllTasks(defaultArr)
        taskUIModule.addTask(constants.DEFAULT_PROJECT_ID)

        console.log(event.target, event.target.dataset.projectId)
    }

    if((event.target.matches('.todo') && event.target.closest('div').matches('.side-section'))){
        container.textContent=''
        taskUIModule.addTask(constants.DEFAULT_PROJECT_ID)
        projectUIModule.addProject()

        console.log(event.target)
    }

    if(event.target.closest('.project-item')){
        console.log(event.target, event.target.dataset.projectId)

        const projectBtnId = event.target.dataset.projectId

        console.log('project clicked!', projectBtnId)

        const projectArr = taskModule.getTasksByProject(event.target.dataset.projectId)

        allTaskUIModule.drawAllTasks(projectArr)
        taskUIModule.addTask(projectBtnId)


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
    
    console.log(`This is newTask: ${{newTask}}`)
    taskModule.addTaskToList(newTask)
    console.log(taskModule.accessTaskList())

    const projectArr = taskModule.getTasksByProject(projectTaskBtnID.dataset.projectTaskId)
    allTaskUIModule.drawAllTasks(projectArr)

    taskUIModule.addTask(projectTaskBtnID.dataset.projectTaskId)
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
    
    // taskUIModule.addTask(constants.DEFAULT_PROJECT_ID)
    projectUIModule.addProject()
})

