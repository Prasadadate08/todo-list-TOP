import * as projectUIModule from "./projectUI.js"


const sidebar = document.querySelector('.sidebar') 

const drawSideTop = () => {
    const sideElement = [
        {name:'ToDo'},
        {name:'All Task'}
    ]   
    
    for(let item of sideElement) {
        const section = document.createElement('div')   
        const allTaskBtn = document.createElement('button')
        
        sidebar.appendChild(section)
        section.classList.add('side-section')

        allTaskBtn.textContent=item.name
        allTaskBtn.classList.add((item.name).replace(' ','-').toLowerCase())

        section.appendChild(allTaskBtn)
    }

}


const drawSidebar = () => {
    sidebar.textContent=''
    drawSideTop()
    projectUIModule.drawDefaultProject()
    projectUIModule.drawProjects()
    
}


export{drawSideTop, drawSidebar}