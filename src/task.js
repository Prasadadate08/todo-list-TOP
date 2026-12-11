export default console.log("This is task js file")


let taskList = []

class Task {

    constructor(title, desc, dueDate, priority, projectId='default') {
        this.id = crypto.randomUUID();
        this.title = title;
        this.desc = desc;
        this.dueDate = dueDate;
        this.priority=priority;
        this.projectId=projectId
    }

}

const addTaskToList = (task) => {
        taskList.push(task)
    }

const accessTaskList = () => {return taskList}

const removeTask = (id) => {
    const index = accessTaskList().findIndex( (task) => task.id === id);
    if(index === -1) {return}
    accessTaskList().splice(index,1)
}


export{Task, addTaskToList, accessTaskList, removeTask}
