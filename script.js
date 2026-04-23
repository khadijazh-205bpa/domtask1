
const root = document.createElement("div");
root.className = "wrapper";


const title = document.createElement("h2");
title.textContent = "X Task";


const form = document.createElement("form");
form.className = "task-form";

const input = document.createElement("input");
input.placeholder = "Task yaz...";
input.className = "task-input";

const addBtn = document.createElement("button");
addBtn.textContent = "+";
addBtn.className = "add-btn";


const list = document.createElement("ul");
list.className = "task-list";

/
form.append(input, addBtn);
root.append(title, form, list);
document.body.append(root);


form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!input.value.trim()) return;

  const item = document.createElement("li");
  item.className = "task-item";

  const text = document.createElement("span");
  text.textContent = input.value;

  const actions = document.createElement("div");

  const okBtn = document.createElement("button");
  okBtn.textContent = "✔";

  const delBtn = document.createElement("button");
  delBtn.textContent = "✖";

  actions.append(okBtn, delBtn);
  item.append(text, actions);
  list.append(item);

  input.value = "";
});


list.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (e.target.textContent === "✔") {
    li.querySelector("span").style.textDecoration = "line-through";
  }

  if (e.target.textContent === "✖") {
    li.remove();
  }
});