const productForm = document.getElementById("productForm");
const productTable = document.getElementById("productTable");
const totalProducts = document.getElementById("totalProducts");
const averagePrice = document.getElementById("averagePrice");
const cheapestProduct = document.getElementById("cheapestProduct");
const mostExpensiveProduct = document.getElementById("mostExpensiveProduct");

let products = JSON.parse(localStorage.getItem("products")) || [];

renderTable();
updateStats();

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const description = document
    .getElementById("productDescription")
    .value.trim();
  const price = parseFloat(document.getElementById("productPrice").value);
  const category = document.getElementById("productCategory").value;

  if (!name || !description || !price || !category) {
    alert("يرجى تعبئة جميع الحقول!");
    return;
  }

  products.push({ name, description, price, category });
  saveToLocalStorage();
  renderTable();
  updateStats();

  productForm.reset();
});

function renderTable() {
  productTable.innerHTML = "";

  products.forEach((product, index) => {
    const row = productTable.insertRow();
    row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td>${product.category}</td>
            <td>
                <button onclick="viewDetails(${index})">التفاصيل</button>
                <button onclick="deleteProduct(${index})">حذف</button>
            </td>
        `;
  });
}

function updateStats() {
  if (products.length === 0) {
    totalProducts.textContent = "إجمالي المنتجات: 0";
    averagePrice.textContent = "متوسط السعر: 0";
    cheapestProduct.textContent = "أرخص منتج: N/A";
    mostExpensiveProduct.textContent = "أغلى منتج: N/A";
    return;
  }

  const total = products.reduce((sum, product) => sum + product.price, 0);
  const avg = (total / products.length).toFixed(2);
  const cheapest = products.reduce((min, product) =>
    product.price < min.price ? product : min
  );
  const mostExpensive = products.reduce((max, product) =>
    product.price > max.price ? product : max
  );

  totalProducts.textContent = `إجمالي المنتجات: ${products.length}`;
  averagePrice.textContent = ` متوسط السعر: ${avg}`;
  cheapestProduct.textContent = ` أرخص منتج: ${cheapest.name} (${cheapest.price})`;
  mostExpensiveProduct.textContent = ` أغلى منتج: ${mostExpensive.name} (${mostExpensive.price})`;
}

function viewDetails(index) {
  const product = products[index];
  alert(
    ` تفاصيل المنتج:\n` +
      `الاسم: ${product.name}\n` +
      ` الوصف: ${product.description}\n` +
      ` السعر: ${product.price}\n` +
      `الفئة: ${product.category}`
  );
}

function deleteProduct(index) {
  if (confirm("هل أنت متأكد أنك تريد حذف هذا المنتج؟")) {
    products.splice(index, 1);
    saveToLocalStorage();
    renderTable();
    updateStats();
  }
}

function saveToLocalStorage() {
  localStorage.setItem("products", JSON.stringify(products));
}

function sortProducts(order = "asc") {
  products.sort((a, b) =>
    order === "asc" ? a.price - b.price : b.price - a.price
  );
  renderTable();
  updateStats();
}
