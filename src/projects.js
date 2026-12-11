export class Project{
    constructor(name){
        this.id =crypto.randomUUID() ;
        this.name=name
    }
}

const projectList = [];

export const getProjects = () => {return projectList}

export const addProjects = (project) => {projectList.push(project)}

export const defaultProject = new Project('Default')

addProjects(defaultProject)