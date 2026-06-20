
function clearProjectInput(){
    const clear = document.querySelector(".projectForm");
    clear.reset();
}

function clearNav(){
    const myNode = document.querySelector("header");
    while (myNode.firstChild) {
    myNode.removeChild(myNode.lastChild);
  }
}


export {clearProjectInput, clearNav}