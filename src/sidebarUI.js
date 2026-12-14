export default console.log('Hi this is sidebar working!')
import * as projectUIModule from "./projectUI.js"


const drawSideTop = () => {
    const sideElement = [
        {name:'ToDo'},
        {name:'All Task'}
    ]

    const sidebar = document.querySelector('.sidebar')    
    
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
    const sidebar = document.querySelector('.sidebar')

    sidebar.textContent=''
    drawSideTop()
    projectUIModule.drawDefaultProject()
    projectUIModule.drawProjects()
    
}


export{drawSideTop, drawSidebar}