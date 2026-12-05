import * as taskModule from "./task.js"

function importAllAsObject(r){
    const imgs ={}

    r.keys().forEach(path => {
        const cleanName = path.replace('./', '').replace(/\.[^/.]+$/, '').replaceAll('-','').replaceAll(' ','');
        imgs[cleanName] = r(path)
        
    });
    return imgs

}

const images = importAllAsObject(import.meta.webpackContext('../asset', {recursive: false, regExp: /\.(png|jpe?g|svg)$/,}));
console.log(images)


const addTask = () => {
    const sidebar = document.querySelector('.sidebar')
    const container = document.querySelector('.container')
    const addIcon = document.createElement('div')
    const addTaskBtn = document.createElement('button')
    const addIconSpan = document.createElement('p')

    const inboxHead = document.createElement('h1')
    inboxHead.textContent='ToDo'
    sidebar.appendChild(inboxHead)

    addIcon.classList.add('add-icon')
    container.appendChild(addIcon)
    
    addIconSpan.textContent='Add Task'
    addTaskBtn.textContent='+'
    addTaskBtn.classList.add('plus-icon')

    addIcon.appendChild(addIconSpan)
    addIcon.appendChild(addTaskBtn)

}


export{addTask}