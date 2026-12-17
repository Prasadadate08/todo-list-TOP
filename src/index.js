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

const projectOne = new projectModule.Project('Project One')
projectModule.addProjects(projectOne)

const naruto = new taskModule.Task("Naruto","watch it please",'2026-12-19','P1',projectOne.id)
const bleach = new taskModule.Task('Bleach',"Ended in 2026",'2026-12-17','P4')

taskModule.addTaskToList(naruto)
taskModule.addTaskToList(bleach)

sidebarUIModule.drawSidebar()

const sidebar = document.querySelector('.sidebar')
const container = document.querySelector('.container')
let currentView ='home'

const render = () => {

    if(currentView === 'home'){
        container.textContent=''
        taskUIModule.addTask(constants.DEFAULT_PROJECT_ID)
        projectUIModule.addProject()
        return
    }


    if(currentView === 'all'){
        console.log(taskModule.accessTaskList())
        allTaskUIModule.drawTasks(taskModule.accessTaskList())
        return
    }

    allTaskUIModule.drawTasks(taskModule.getTasksByProject(currentView))
    taskUIModule.addTask(currentView)
}

render()

document.addEventListener('click', (event) => {

    if(event.target.matches('.addTask-icon')){
        console.log('add new task icon', event.target)

        taskFormModule.taskFormDOM(event.target.dataset.projectId)
    }

    if(event.target.classList.contains('addProject-icon')) {projectForm.drawProjectForm()}


    if(event.target.classList.contains('form-close')) {
        render()
    }

    if(event.target.matches('.delete-task')){
        const id = event.target.dataset.taskId
        taskModule.removeTask(id)
        render()
    }
    
    if(event.target.classList.contains('all-task')){
        currentView='all'
        render()
    }

    if(event.target.matches('.default-projects')){
        currentView=constants.DEFAULT_PROJECT_ID
        render()
    }

    if((event.target.matches('.todo') && event.target.closest('div').matches('.side-section'))){
        currentView='home'
        render()
    }

    if(event.target.closest('.project-item')){
        console.log(event.target, event.target.dataset.projectId)
        currentView=event.target.dataset.projectId
        render()
    }

    if (event.target.closest('.task-item-details') && !event.target.closest('.delete-task') &&!event.target.closest('.edit-task')) {
        event.target.closest('.task-item-details').classList.toggle('expanded')
    }

    if(event.target.matches('.edit-task')){
        console.log(taskModule.getTaskByID(event.target.dataset.taskId))
        const task = taskModule.getTaskByID(event.target.dataset.taskId)
        taskFormModule.taskFormDOM(task.projectId,task)
    }

})



container.addEventListener('submit', (event) => {

    if(!event.target.matches('.task-form')) {return}
    event.preventDefault()

    const editTask = event.target.querySelector('.save')

    if(editTask){
        const task = taskModule.getTaskByID(editTask.dataset.taskId)
        const data = Object.fromEntries(new FormData(event.target));
        Object.assign(task,{title:data.title, desc:data.desc, dueDate:data.duedate, priority:data.priority, projectId:task.projectId})
        render()
        return
    }

    const data = Object.fromEntries(new FormData(event.target));
    const projectId = event.target.querySelector('.add-task').dataset.projectId
    const newTask = new taskModule.Task(data.title, data.desc, data.duedate, data.priority, projectId)

    taskModule.addTaskToList(newTask)

    currentView=projectId
    render()
})


container.addEventListener('submit', (event) => {

    if(!event.target.matches('.project-form')) {return}
    event.preventDefault()

    const data = Object.fromEntries(new FormData(event.target))
    const newProject = new projectModule.Project(data.title,undefined,data.desc)
    projectModule.addProjects(newProject)

    sidebarUIModule.drawSidebar()

    currentView=newProject.id
    render()
})

