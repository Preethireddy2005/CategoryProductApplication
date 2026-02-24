const url = "http://localhost:8080/categories";

// ADD CATEGORY
function addCategory() {

    const name = document.getElementById("name").value;
    const desc = document.getElementById("desc").value;

    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: name,
            description: desc
        })
    });

    alert("Category added!");
}

// GET ALL CATEGORIES
function getCategories() {

    fetch(url)
        .then(response => response.json())
        .then(data => {

            const list = document.getElementById("list");
            list.innerHTML = "";

            data.forEach(cat => {
                const item = document.createElement("li");
                item.textContent = cat.name + " - " + cat.description;
                list.appendChild(item);
            });
        });
}