export class Project{
    constructor(name, id=crypto.randomUUID()){
        this.id = id;
        this.name=name
    }
}

const projectList = [];

export const getProjects = () => {return projectList}

export const addProjects = (project) => {projectList.push(project)}

export const defaultProject = new Project('Default','default')

addProjects(defaultProject)