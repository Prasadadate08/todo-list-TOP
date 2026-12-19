import * as taskModule from "./task.js"

const addTask = (id) => {
    const container = document.querySelector('.container')
    const addIcon = document.createElement('div')
    const addTaskBtn = document.createElement('button')

    addIcon.classList.add('add-icon')
    container.appendChild(addIcon)
    
    addTaskBtn.textContent='+ New Task'
    addTaskBtn.classList.add('addTask-icon')
    addTaskBtn.setAttribute('data-project-id', id)

    addIcon.appendChild(addTaskBtn)

}

export{addTask}