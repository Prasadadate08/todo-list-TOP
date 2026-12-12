import * as projectModule from "./projects.js"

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
    const projectHead = document.createElement('h2')
    projectHead.textContent='Projects'
    sidebar.appendChild(projectHead)

}