const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

addBtn.onclick = function () {

    if (input.value === "") {
        return;
    }

    list.innerHTML += `
        <li>
            <span>
                ${input.value}
            </span>

            <button class="delete" onclick="deleteTask(this)">
                Delete
            </button>

            <button class="complete" onclick="completeTask(this)">
                complete
            </button>
        </li>
    `;

    input.value = "";
};
function completeTask(button) {
    button.parentElement
    .querySelector("span")
    .classList
    .add("completed");
}


function deleteTask(button) {
    button.parentElement
    .remove();
}