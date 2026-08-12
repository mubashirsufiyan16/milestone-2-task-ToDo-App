const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

addBtn.onclick = function () {

    if (input.value === "") {
        return;
    }

    const li = document.createElement("li");

    const text = document.createElement("p");
    text.textContent = input.value;

    const complete_btn = document.createElement("button");
    complete_btn.textContent = "Complete";
    complete_btn.classList.add("complete");

    const dlt_btn = document.createElement("button");
    dlt_btn.textContent = "Delete";
    dlt_btn.classList.add("delete");

    complete_btn.onclick = function () {
        text.classList.add("completed");
    };

    dlt_btn.onclick = function () {
        deleteTask(this);
    };

    li.appendChild(text);
    li.appendChild(complete_btn);
    li.appendChild(dlt_btn);

    list.appendChild(li);

    input.value = "";
};

function deleteTask(button) {
    button.parentElement.remove();
}