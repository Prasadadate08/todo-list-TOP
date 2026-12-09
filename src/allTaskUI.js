import * as tasks from "./task.js"

export default console.log('This is alltaskui page')


const drawAllTasks = (valueArr) => {
    const container = document.querySelector('.container')
    
    for(let item of valueArr){
        const taskDiv = document.createElement('div')
        const taskTitle = document.createElement('span')
        const taskDesc = document.createElement('p')
        const taskDue = document.createElement('span')
        const taskPriority = document.createElement('span')

        taskTitle.textContent=item.title
        taskDesc.textContent=item.desc
        taskDue.textContent=item.dueDate
        taskPriority.textContent=item.priority

        container.appendChild(taskDiv)
        taskDiv.classList.add('task-item', item.title.replaceAll(' ','-'))

        taskDiv.appendChild(taskTitle)
        taskDiv.appendChild(taskDesc)
        taskDiv.appendChild(taskDue)
        taskDiv.appendChild(taskPriority)
    }

}


export {drawAllTasks}