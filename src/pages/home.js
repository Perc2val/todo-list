import { taskDoneToday, taskDoneWeek, taskDoneAllTime} from "../utils/stats";
import { currentProject } from "../utils/project";


const body = document.querySelector("body");
const header = document.createElement("header");
body.appendChild(header);

function renderHomePage() {
    renderHomePageNav();
    renderHomePageContent();
    
}

function renderHomePageNav(){
    
    

        const nav = document.createElement("nav");
        header.appendChild(nav);

            const navTopDiv = document.createElement("div");
            navTopDiv.classList.add("navTopDiv");

                const navTopDivToday = document.createElement("button");
                    navTopDivToday.textContent = "Today";
                const navTopDivWeek = document.createElement("button");
                    navTopDivWeek.textContent = "Week";
                const navTopDivImportant = document.createElement("button");
                    navTopDivImportant.textContent = "Important";
                const navTopDivDone = document.createElement("button");
                    navTopDivDone.textContent = "Done";
                navTopDiv.append(navTopDivToday, navTopDivWeek, navTopDivImportant, navTopDivDone);

            const navMidDiv = document.createElement("div");
            navMidDiv.classList.add("navMidDiv");
                const navMidDivYourProjects = document.createElement("h3");
                    navMidDivYourProjects.textContent = "Your Projects"
                const navMidDivYourProjectsList = document.createElement("div");

                const navMidDivYourProjectsButton = document.createElement("button");
                    navMidDivYourProjectsButton.textContent = "New Project";
                    navMidDivYourProjectsButton.classList.add("projectButton")
                navMidDiv.append(navMidDivYourProjects, navMidDivYourProjectsList, navMidDivYourProjectsButton);

            const navBottomDiv = document.createElement("div");
            navBottomDiv.classList.add("navBottomDiv")
                const navBottomDivTaskDone = document.createElement("h3");
                    navBottomDivTaskDone.textContent = "Tasks done";
                const navBottomDivElementsContainerOne = document.createElement("div");
                    const navBottomDivTaskDoneToday = document.createElement("h3");
                        navBottomDivTaskDoneToday.textContent = "Today";
                    const navBottomDivTaskDoneTodayValue = document.createElement("p");
                        navBottomDivTaskDoneTodayValue.textContent = taskDoneToday;
                    navBottomDivElementsContainerOne.append(navBottomDivTaskDoneToday, navBottomDivTaskDoneTodayValue);
                const navBottomDivElementsContainerTwo = document.createElement("div");
                    const navBottomDivTaskDoneWeek = document.createElement("h3");
                        navBottomDivTaskDoneWeek.textContent = "Week";
                    const navBottomDivTaskDoneWeekValue = document.createElement("p");
                        navBottomDivTaskDoneWeekValue.textContent = taskDoneWeek;
                    navBottomDivElementsContainerTwo.append(navBottomDivTaskDoneWeek, navBottomDivTaskDoneWeekValue);
                const navBottomDivElementsContainerThree = document.createElement("div");
                    const navBottomDivTaskDoneAllTime = document.createElement("h3");
                        navBottomDivTaskDoneAllTime.textContent = "All Time";
                    const navBottomDivTaskDoneAllTimeValue = document.createElement("p");
                        navBottomDivTaskDoneAllTimeValue.textContent = taskDoneAllTime;
                    navBottomDivElementsContainerThree.append(navBottomDivTaskDoneAllTime, navBottomDivTaskDoneAllTimeValue)
                navBottomDiv.append(navBottomDivTaskDone, navBottomDivElementsContainerOne, navBottomDivElementsContainerTwo, navBottomDivElementsContainerThree);
            nav.append(navTopDiv, navMidDiv, navBottomDiv);

}

function renderHomePageContent() {
    const contentDiv = document.createElement("div");
    body.appendChild(contentDiv);
        contentDiv.classList.add("content");
        const taskContainer = document.createElement("div");
        taskContainer.classList.add("taskContainer")
        const createToDoList = document.createElement("button");
        createToDoList.classList.add("openModal");
        const titleContent = document.createElement("h3");
            titleContent.textContent = currentProject;
        const headingDiv = document.createElement("div");
        contentDiv.append(headingDiv, taskContainer);
        headingDiv.append(createToDoList, titleContent);
        headingDiv.classList.add("headingDiv")
        createToDoList.textContent = "NEW";

}
export {renderHomePage,renderHomePageNav};