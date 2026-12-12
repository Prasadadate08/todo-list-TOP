export default console.log('Hi this is sidebar working!')

const drawSidebar = () => {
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

export{drawSidebar}