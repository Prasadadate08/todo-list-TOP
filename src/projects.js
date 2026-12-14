import * as constants from "./constants.js"

export class Project{
    constructor(name, id=crypto.randomUUID(), desc){
        this.id = id;
        this.name=name
        this.desc=desc
    }
}

const projectList = [];

export const getProjects = () => {return projectList}

export const addProjects = (project) => {projectList.push(project)}

export const defaultProject = new Project('Default',constants.DEFAULT_PROJECT_ID)

addProjects(defaultProject)