import * as constants from "./constants.js"
import * as storage from "./storage.js"

export class Project{
    constructor(name, id=crypto.randomUUID(), desc){
        this.id = id;
        this.name=name
        this.desc=desc
    }
}

export const defaultProject = new Project('Default',constants.DEFAULT_PROJECT_ID)

const projectList = [defaultProject, ...storage.loadData(constants.PROJECTS_KEY)];

const saveProjects = () => {
    storage.saveData(
        constants.PROJECTS_KEY, 
        projectList.filter((p) => p.id !== constants.DEFAULT_PROJECT_ID)
    )
} 

export const getProjects = () => {return projectList}

export const addProjects = (project) => {
    projectList.push(project)
    saveProjects()
}