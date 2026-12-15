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


const addTask = (id) => {
    const container = document.querySelector('.container')
    const addIcon = document.createElement('div')
    const addTaskBtn = document.createElement('button')

    addIcon.classList.add('add-icon')
    container.appendChild(addIcon)
    
    addTaskBtn.textContent='+ New Task'
    addTaskBtn.classList.add('addTask-icon')
    addTaskBtn.setAttribute('data-project-task-id', id)

    addIcon.appendChild(addTaskBtn)

}


export{addTask}