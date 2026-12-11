export default console.log("This is task js file")


let taskList = []

class Task {

    constructor(title, desc, dueDate, priority) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.desc = desc;
        this.dueDate = dueDate;
        this.priority=priority;
    }

}

const addTaskToList = (task) => {
        taskList.push(task)
    }

const accessTaskList = () => {return taskList}

const removeTask = (id) => {
    if(id === -1) {return}
    const index = accessTaskList().findIndex( (task) => task.id === id);
    accessTaskList().splice(index,1)
}

const firstTask = new Task('Testing first task', 'test desc','2026-12-04','p2')

addTaskToList(firstTask)

export{firstTask, Task, addTaskToList, accessTaskList, removeTask}