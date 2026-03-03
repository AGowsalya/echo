let products = [];
let editIndex = null;
let currentPage = 1;
let itemsPerPage = 5;

function renderTable() {
  const table = document.getElementById("productTable");
  const search = document.getElementById("searchInput").value.toLowerCase();

  table.innerHTML = "";

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search)
  );

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let paginated = filtered.slice(start, end);

  paginated.forEach((product, index) => {
    table.innerHTML += `
      <tr>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.stock}</td>
        <td>
          <button onclick="editProduct(${start + index})">Edit</button>
          <button onclick="deleteProduct(${start + index})">Delete</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("pageNumber").innerText = currentPage;
}

function showForm() {
  document.getElementById("formContainer").style.display = "block";
}

function closeForm() {
  document.getElementById("formContainer").style.display = "none";
  clearForm();
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("stock").value = "";
  editIndex = null;
}

function saveProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const stock = document.getElementById("stock").value;

  if (!name || !price || !stock) {
    alert("All fields required!");
    return;
  }

  if (editIndex !== null) {
    products[editIndex] = { name, price, stock };
  } else {
    products.push({ name, price, stock });
  }

  closeForm();
  renderTable();
}

function editProduct(index) {
  const product = products[index];
  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("stock").value = product.stock;
  editIndex = index;
  showForm();
}

function deleteProduct(index) {
  if (confirm("Are you sure you want to delete?")) {
    products.splice(index, 1);
    renderTable();
  }
}

function nextPage() {
  if ((currentPage * itemsPerPage) < products.length) {
    currentPage++;
    renderTable();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
}

document.getElementById("searchInput").addEventListener("input", renderTable);

renderTable();