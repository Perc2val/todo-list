let currentProject = "No Project"

let projects = [];

function addProject(){
    const projectValue = document.querySelector(".projectValue").value;
    projects.push(projectValue);
    console.log(projects)
}



export {currentProject, addProject}