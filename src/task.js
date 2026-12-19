import * as constants from "./constants.js"
import * as storage from "./storage.js"

const taskList = storage.loadData(constants.TASKS_KEY)

const saveTask = () => {
    storage.saveData(constants.TASKS_KEY,taskList)
}

class Task {
    constructor(title, desc, dueDate, priority, projectId=constants.DEFAULT_PROJECT_ID, completed=false) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.desc = desc;
        this.dueDate = dueDate;
        this.priority=priority;
        this.projectId=projectId
        this.completed=completed
    }

}

const addTaskToList = (task) => {
        taskList.push(task)
        saveTask()
    }

const accessTaskList = () => {return taskList}

const removeTask = (id) => {
    const index = accessTaskList().findIndex( (task) => task.id === id);
    if(index === -1) {return}
    accessTaskList().splice(index,1)
    saveTask()
}

const getTasksByProject = (id) => {
    return accessTaskList().filter((task) => task.projectId === id)
}

const getTaskByID = (id) => {
    return accessTaskList().find((task) => task.id === id)
}

const editTask = (id, change) => {
    const task = getTaskByID(id)
    if(!task) {return}
    Object.assign(task, change)
    saveTask()
}

const toggleCompleted = (id) => {
    const task = getTaskByID(id)
    if(!task) {return}
    task.completed=!task.completed
    saveTask()

}

export{Task, addTaskToList, accessTaskList, removeTask, getTasksByProject, getTaskByID, editTask, toggleCompleted}
