function showPage(page) {
  document.getElementById("home").style.display = "none";
  document.getElementById("add").style.display = "none";
  document.getElementById("list").style.display = "none";

  document.getElementById(page).style.display = "block";

  if (page === "list") loadBooks();
}

function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;

  if (!title || !author) {
    alert("Fill all fields");
    return;
  }

  fetch("/api/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author }),
  })
    .then((res) => res.json())
    .then(() => {
      alert("Book Added ✅");
      document.getElementById("title").value = "";
      document.getElementById("author").value = "";
      loadBooks();
    })
    .catch((err) => {
      console.log(err);
      alert("Error ❌");
    });
}

function loadBooks() {
  fetch("/api/books")
    .then((res) => res.json())
    .then((data) => {
      let html = "";
      data.forEach((b) => {
        html += `<div class="book"><b>${b.title}</b><br>${b.author}</div>`;
      });
      document.getElementById("bookList").innerHTML = html;
    });
}

showPage("home");
