import { renderHomePage, renderHomePageNav } from "../pages/home";
import { clearNav, clearProjectInput } from "./clear";
import { closeProjectDialog, renderProjectDialog, toggleDialog, toggleProjectDialog } from "./dialog";
import { addProject } from "./project";





function createEventListener(){
    const openModal = document.querySelector(".openModal");
    openModal.addEventListener("click", ()=> {
    toggleDialog();
    })

    const newProject = document.querySelector(".projectButton");
    newProject.addEventListener("click", () => {
        toggleProjectDialog();
    })

    
}

function createProjectEventListener(){
    const newProjectSubmit = document.querySelector(".projectSubmitButton");
    newProjectSubmit.addEventListener("click", (e)=>{
        e.preventDefault();
        addProject();
        closeProjectDialog();
        clearProjectInput();
        clearNav();
        renderHomePageNav();
        createEventListener();
    })
}




export {createEventListener, createProjectEventListener}