export default console.log('Hi this is sidebar working!')

const drawSidebar = () => {
    const sideElement = [
        {name:'ToDo'},
        {name:'All Task'},
        {name: 'Default Project'}
    ]

    const sidebar = document.querySelector('.sidebar')    
    
    for(let item of sideElement) {
        const section = document.createElement('div')   
        const paraHead = document.createElement('button')
        
        sidebar.appendChild(section)
        section.classList.add('side-section')

        paraHead.textContent=item.name
        paraHead.classList.add((item.name).replace(' ','-').toLowerCase())

        section.appendChild(paraHead)
    }

}

export{drawSidebar}