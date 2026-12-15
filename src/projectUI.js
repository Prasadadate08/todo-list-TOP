import * as projectModule from "./projects.js"

export const addProject = () => {
    const container = document.querySelector('.container')
    const addIcon = document.createElement('div')
    const addProjectBtn = document.createElement('button')

    addIcon.classList.add('add-icon')
    container.appendChild(addIcon)
    
    addProjectBtn.textContent='+ New Project'
    addProjectBtn.classList.add('addProject-icon')

    addIcon.appendChild(addProjectBtn)
}

export const drawDefaultProject = () => {
    const sidebar = document.querySelector('.sidebar')
    const defaultSection = document.createElement('div')
    const defaultBtn = document.createElement('button')

    defaultSection.classList.add('default-section')
    sidebar.appendChild(defaultSection)
    defaultBtn.textContent='Default'
    defaultSection.appendChild(defaultBtn)
    defaultBtn.classList.add('default-projects')
}

export const drawProjects = () => {

    const sidebar = document.querySelector('.sidebar')
    const headDiv = document.createElement('div')
    const projectHead = document.createElement('h2')

    headDiv.classList.add('project-heading')
    projectHead.textContent='Projects'
    sidebar.appendChild(headDiv)
    headDiv.appendChild(projectHead)

    for(let {id, name} of projectModule.getProjects()){
        if(id === 'default') {continue}
        const projectSection = document.createElement('div')
        const projectBtn = document.createElement('button')

        projectSection.classList.add('project-item')
        projectSection.setAttribute('data-project-id',id)

        projectBtn.textContent=name
        projectBtn.setAttribute('data-project-id',id)

        headDiv.appendChild(projectSection)
        projectSection.appendChild(projectBtn)
    }

}