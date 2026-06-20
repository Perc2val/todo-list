import { ToDoListElement } from "./utils/createToDoListObject";
import { renderHomePage } from "./pages/home";
import "./styles/styles.css"
import { renderDialog, renderProjectDialog } from "./utils/dialog";
import { createEventListener, createProjectEventListener } from "./utils/eventListener";

renderHomePage();

renderDialog();
renderProjectDialog();
createEventListener();
createProjectEventListener();