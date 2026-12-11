export class project{
    constructor(name){
        this.projectId=crypto.randomUUID ;
        this.name=name
    }
}

const projectList = [];

export const getProjects = () => {return projectList}

export const addProjects = (project) => {projectList.push.(project)}

