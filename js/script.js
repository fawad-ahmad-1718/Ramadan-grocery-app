const input = document.getElementById("itemInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("list");

button.addEventListener("click", function () {

    const itemText = input.value.trim();

    if (itemText === "") {
        return;
    }

    // Create new <li>
    const li = document.createElement("li");

    // Add Bootstrap class
    li.classList.add("list-group-item");

    // Add text
    li.textContent = itemText;

    // Attach to list
    list.appendChild(li);

    // Clear input
    input.value = "";

});