export default console.log('This is alltaskui page')

const drawAllTasks = (valueArr) => {
    const container = document.querySelector('.container')

    if(valueArr.length === 0) {
        container.textContent=''
        const emptyHead = document.createElement('p')
        emptyHead.textContent="There is no task added! Are you working!"
        container.appendChild(emptyHead)
        }
        else{
            container.textContent =''
            
            for(let item of valueArr){
                const taskDiv = document.createElement('div')
                const taskTitle = document.createElement('span')
                const taskDesc = document.createElement('p')
                const taskDue = document.createElement('span')
                const taskPriority = document.createElement('span')
                const btnRemoveTask = document.createElement('button')

                taskTitle.textContent=item.title
                taskDesc.textContent=item.desc
                taskDue.textContent=item.dueDate
                taskPriority.textContent=item.priority

                container.appendChild(taskDiv)
                taskDiv.classList.add('task-item')
                taskDiv.setAttribute("data-task-id",item.id)

                btnRemoveTask.textContent='Delete'
                btnRemoveTask.classList.add('delete-task')
                btnRemoveTask.setAttribute("data-task-id",item.id)
                btnRemoveTask.setAttribute('data-project-task-id',item.projectId)

                taskDiv.appendChild(taskTitle)
                taskDiv.appendChild(taskDesc)
                taskDiv.appendChild(taskDue)
                taskDiv.appendChild(taskPriority)
                taskDiv.appendChild(btnRemoveTask)
        }
    }

}


export {drawAllTasks}