async function getBooks() {
  try {
    const response = await fetch("https://library.softly.uz/api/app/books?size=20&page=1&order=DESC");
    if (!response.ok) throw new Error("HTTP error " + response.status);
    const data = await response.json();

    const wrapper = document.querySelector(".blank_wrapper");
    if (!wrapper) {
      console.error("Element .blank_wrapper topilmadi. HTML da class atributini tekshiring.");
      return;
    }
    console.log(data.items)
    wrapper.innerHTML = "";

    data?.items?.forEach(book => {
      const div = document.createElement("div");
      div.className = "blank";
      div.innerHTML = `
        <img src="${book.image || ''}" alt="${book.name || ''}" width="120">
        <h3 class="name">${book.name || 'No title'}</h3>
        <p class="author">${book.author.name || 'No author'}</p>
        <button class="btn" style="font-size: 25px; ">Batafsil</button>
      `;
      wrapper.appendChild(div);
    });

  } catch (err) {
    console.error("Xatolik yuz berdi:", err);
  }
}

document.addEventListener("DOMContentLoaded", getBooks);
