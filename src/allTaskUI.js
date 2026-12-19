import { format, parseISO } from 'date-fns'

const drawTasks = (valueArr) => {
    const container = document.querySelector('.container')
    const taskListDiv = document.createElement('div')

    if(valueArr.length === 0) {
        container.textContent=''
        const emptyHead = document.createElement('p')
        emptyHead.textContent="There is no task added! Are you working!"
        container.appendChild(emptyHead)
        }
        else{
            container.textContent =''
            container.appendChild(taskListDiv)
            taskListDiv.classList.add('all-task-itemlist')

            for(let item of valueArr){
                const taskItem = document.createElement('div')
                const taskNote = document.createElement('div')
                const taskDetails =document.createElement('div')
                const taskHead = document.createElement('h3')
                const taskHead2 = document.createElement('time')
                const taskTitle = document.createElement('span')
                const taskDesc = document.createElement('p')
                const taskDue = document.createElement('time')
                const taskPriority = document.createElement('span')
                const btnRemoveTask = document.createElement('button')
                const btnEditTask = document.createElement('button')

                const formattedDate = format(parseISO(item.dueDate), 'do MMM, yyyy')
                
                taskListDiv.appendChild(taskItem)
                taskItem.appendChild(taskNote)
                taskItem.appendChild(taskDetails)
                
                taskNote.classList.add('task-note')
                taskDetails.classList.add('task-details')

                taskHead.textContent=item.title
                taskHead2.textContent=formattedDate

                taskNote.append(taskHead,taskHead2)

                taskTitle.textContent=item.title
                taskDesc.textContent=item.desc
                taskDue.textContent=formattedDate
                taskPriority.textContent=item.priority


                taskItem.classList.add('task-item-details')
                taskItem.classList.add('priority-' + item.priority.toLowerCase())
                taskItem.setAttribute("data-task-id",item.id)

                btnRemoveTask.textContent='Delete'
                btnRemoveTask.classList.add('delete-task')
                btnRemoveTask.setAttribute("data-task-id",item.id)

                btnEditTask.textContent='Edit'
                btnEditTask.classList.add('edit-task')
                btnEditTask.setAttribute('data-task-id',item.id)

                taskDetails.append(taskTitle,taskDesc,taskDue,taskPriority,btnEditTask, btnRemoveTask)
        }
    }

}


export {drawTasks}