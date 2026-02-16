const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("show");

addBtn.addEventListener("click", () => {
    const taskInput_value = taskInput.value.trim();

    if (!taskInput_value) {
        alert("Input field empty");
        return;
    }

    const div = document.createElement("div");
    div.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom:10px;">
          <p id="para_value" style="margin:0;">${taskInput_value}</p>
          <div>
            <button class="btn btn-success done">Done</button>
            <button class="btn btn-danger delete">Delete</button>
          </div>
        </div>
      `;

    div.querySelector(".done").onclick = () => {
        const para_value = div.querySelector("#para_value");
        para_value.classList.toggle("text-decoration-line-through");
    };

    div.querySelector(".delete").onclick = () => div.remove();

    taskList.appendChild(div);
    taskInput.value = "";
});