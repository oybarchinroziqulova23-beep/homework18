const loadBtn = document.getElementById("loadBtn");
const booksList = document.getElementById("booksList");
const errorDiv = document.getElementById("error");

loadBtn.addEventListener("click", fetchBooks);

async function fetchBooks() {
  booksList.innerHTML = "";
  errorDiv.textContent = "";

  try {
    const response = await fetch("https://library.softly.uz/api/app/books?size=20&page=1&order=DESC");
    if (!response.ok) {
      throw new Error(`HTTP xato! Status: ${response.status}`);
    }
    const result = await response.json();
    const books = result.data; 

    if (!Array.isArray(books) || books.length === 0) {
      booksList.innerHTML = "<li>Kitob topilmadi.</li>";
      return;
    }

    books.forEach(book => {
      const li = document.createElement("li");
      li.textContent = book.title || "Noma'lum sarlavha";
      booksList.appendChild(li);
    });
  } catch (err) {
    console.error(err);
    errorDiv.textContent = "Kitoblarni yuklashda xatolik yuz berdi.";
  }
}
