const wrapper = document.querySelector(".wrapper");
const input = document.querySelector(".input");

const countText = document.querySelector(".card-btn-count");


let allProducts = [];

fetch("https://jsonbek.uz/api/products")
  .then((response) => response.json())
    .then((json) => {
        allProducts = json;
        MalumotOl(allProducts);
  })
  .catch((error) => {
    console.log(error);
    wrapper.innerHTML = `<p>Ma'lumotlarni yuklashda xatolik yuz berdi.</p>`;
  });

function MalumotOl(arr) {
  wrapper.innerHTML = "";

  if (!arr.length) {
    wrapper.innerHTML = `<p>Qidiruv bo‘yicha mahsulot topilmadi.</p>`;
    return;
  }

  arr.forEach((prod) => {
    wrapper.innerHTML += `
      <div class="card" data-id="${prod.id}">
          <div class="card-img-box">
              <img src="${prod.image}" alt="${prod.title}">
              <span class="badge in-stock">${prod.available ? "Sotuvda bor" : "Sotuvda yoq"}</span>
          </div>
          <div class="card-body">
              <div class="card-meta">
                  <span>${prod.id}</span>
                  <span>📍 ${prod.origin}</span>
                  <span>⭐ ${prod.rate}</span>
              </div>
              <h3 class="card-title">${prod.title}</h3>
              <p class="card-desc">${prod.description ?? prod.title}</p>
              <div class="card-footer">
                  <span class="card-price">${prod.price ?? prod.title} so'm</span>
                  <button class="card-btn" onclick="savatgaQosh()" >Savatga</button>
              </div>
          </div>
      </div>
    `;
  });
}

input.addEventListener("input", (e) => {
    let input_text = e.target.value.toLowerCase().trim();

    const finleted = allProducts.filter((prod) =>
        prod.title.toLowerCase().trim().includes(input_text)
    );

    MalumotOl(finleted);
});

let count=0;
countText.textContent = count;

function savatgaQosh(){
    count++;
  countText.textContent = count; localStorage.setItem("count", count);
 
}
countText.textContent = localStorage.getItem("count");
count = localStorage.getItem("count");