const listContainer =document.getElementById("list-container");
const inputBox = document.getElementById("input-text");

function saveTask(){
    localStorage.setItem("data",listContainer.innerHTML);
}

function addTask() {
    if (inputBox.value.trim() === '') {
        alert("Enter The Un-Completed Task")
    } else {
        let li = document.createElement("li");
        // textContent, not innerHTML: a task like "<img src=x onerror=...>"
        // would otherwise run as code, and be saved and re-run on every visit.
        li.textContent = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);

    }
    inputBox.value="";
    saveTask();
}

listContainer.addEventListener("click",function(e){
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveTask();
    }else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveTask();
    }

});


function showTask(){
    listContainer.innerHTML =localStorage.getItem("data");
}
showTask();

inputBox.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("myBtn").click();
  }
});