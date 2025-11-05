
const inputBox = document.getElementById("input-box")
const createTask = document.getElementById("create-task")
const listContainer = document.getElementById("list-container")


function addTask() {
    if (inputBox.value === "") {
        alert("Task nomini kiriting !")
    } else {
        let li = document.createElement("li")
        li.innerHTML = inputBox.value
        listContainer.appendChild(li)
        let deleteBtn = document.createElement("span")
        deleteBtn.innerHTML = "❌"
        li.appendChild(deleteBtn)
        inputBox.value = ""
    }
}

listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked")
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove()
    }


})























