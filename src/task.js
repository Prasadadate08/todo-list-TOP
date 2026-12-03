export default console.log("This is task js file")

class createTask {
    constructor(title, desc, dueDate, priority) {
        this.title = title;
        this.desc = desc;
        this.dueDate = dueDate;
        this.priority=priority;
    }
}

const firstTask = new createTask('Testing first task', 'test desc','2026-12-04','p2')

export{firstTask}