

const body = document.querySelector("body");




function renderDialog(){
    const dialog = document.createElement("dialog");
    const form = document.createElement("form");
    const title = document.createElement("input");
    const description = document.createElement("textarea");
    const dueDate = document.createElement("input");
    const priority = document.createElement("select");
    const project = document.createElement("select");
    const newProject = document.createElement("button");
    const submitToDo = document.createElement("button");

    const high = document.createElement("option");
    const medium = document.createElement("option");
    const low = document.createElement("option");

    const noProject = document.createElement("option");

    body.appendChild(dialog);
    dialog.appendChild(form);
    form.append(title, description, dueDate, priority, project, newProject, submitToDo);
    priority.append(high, medium, low);
    project.append(noProject);

    newProject.classList.add("projectsButton")
    dialog.classList.add("dialogToDo")
    

    title.setAttribute("placeholder", "Title");
    description.setAttribute("placeholder", "Describe the task");
    dueDate.setAttribute("type", "date");

    high.textContent = "High";
    medium.textContent = "Medium";
    low.textContent = "Low";

    noProject.textContent = "No Project"
    newProject.textContent = "New Project"

    submitToDo.textContent = "Submit"

}

function toggleDialog(){
    const dialog = document.querySelector("dialog");
    dialog.showModal();
}

function renderProjectDialog(){
    const dialog = document.createElement("dialog");
    dialog.classList.add("projectDialog");
    const form = document.createElement("form");
    form.classList.add("projectForm");
    const project = document.createElement("input");
    project.classList.add("projectValue")
    const projectSubmitButton = document.createElement("button");
    projectSubmitButton.classList.add("projectSubmitButton")

    body.appendChild(dialog);
    dialog.appendChild(form);
    form.append(project, projectSubmitButton);

    project.setAttribute("placeholder", "ProjectName")
    projectSubmitButton.textContent = "Submit"
}

function toggleProjectDialog(){
    const dialog = document.querySelector(".projectDialog");
    dialog.showModal();
}

function closeProjectDialog(){
    const dialog = document.querySelector(".projectDialog");
    dialog.close();
}

export {renderDialog, toggleDialog, toggleProjectDialog, renderProjectDialog, closeProjectDialog}