// ===== 1. Data source (array of objects) =====
const stockData = [
  { id: 1, name: "Laptop", qty: 12, price: 750.0, category: "Electronics" },
  { id: 2, name: "Notebook", qty: 80, price: 1.5, category: "Stationery" },
  { id: 3, name: "Rice 25kg", qty: 4, price: 22.0, category: "Food" },
];

const stockForm = document.getElementById("stockForm");
const stockTable = document
  .getElementById("stockTable")
  .getElementsByTagName("tbody")[0];

let editIndex = -1; // -1 = add mode, otherwise = rowIndex of the row being edited

// ===== 2. Load data from array into table =====
function loadData() {
  stockData.forEach((item) => {
    addItem(item.id, item.name, item.qty, item.price, item.category);
  });
}

// ===== 3. Add =====
function addItem(id, name, qty, price, category) {
  const newRow = stockTable.insertRow();
  newRow.insertCell(0).textContent = id;
  newRow.insertCell(1).textContent = name;
  newRow.insertCell(2).textContent = qty;
  newRow.insertCell(3).textContent = Number(price).toFixed(2);
  newRow.insertCell(4).textContent = category;

  const actions = newRow.insertCell(5);
  actions.innerHTML = `
    <button onclick="editItem(this)"><i class="fas fa-edit"></i></button>
    <button onclick="deleteItem(this)"><i class="fas fa-trash"></i></button>
  `;

  markLowStock(newRow);
}

// ===== 4. Edit: copy row values back into the form =====
function editItem(button) {
  const row = button.parentElement.parentElement;

  document.getElementById("itemId").value = row.cells[0].textContent;
  document.getElementById("itemName").value = row.cells[1].textContent;
  document.getElementById("itemQty").value = row.cells[2].textContent;
  document.getElementById("itemPrice").value = row.cells[3].textContent;
  document.getElementById("itemCategory").value = row.cells[4].textContent;

  editIndex = row.rowIndex;
  document.getElementById("addItem").textContent = "Update Item";
}

// ===== 5. Update: write form values into the row being edited =====
function updateItem(id, name, qty, price, category) {
  const row = stockTable.rows[editIndex - 1]; // -1 because thead is row 0
  row.cells[0].textContent = id;
  row.cells[1].textContent = name;
  row.cells[2].textContent = qty;
  row.cells[3].textContent = Number(price).toFixed(2);
  row.cells[4].textContent = category;

  markLowStock(row);
  editIndex = -1;
  document.getElementById("addItem").textContent = "Add Item";
}

// ===== 6. Delete =====
function deleteItem(button) {
  const row = button.parentElement.parentElement;

  // If the row being edited is deleted (or shifts), leave edit mode
  if (editIndex !== -1) {
    stockForm.reset();
    editIndex = -1;
    document.getElementById("addItem").textContent = "Add Item";
  }

  stockTable.deleteRow(row.rowIndex - 1);
}

// ===== Extra: highlight rows with quantity below 5 =====
function markLowStock(row) {
  const qty = Number(row.cells[2].textContent);
  row.classList.toggle("low-stock", qty < 5);
}

// ===== Form submit: decide Add or Update =====
stockForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const id = document.getElementById("itemId").value;
  const name = document.getElementById("itemName").value;
  const qty = document.getElementById("itemQty").value;
  const price = document.getElementById("itemPrice").value;
  const category = document.getElementById("itemCategory").value;

  if (editIndex === -1) {
    addItem(id, name, qty, price, category);
  } else {
    updateItem(id, name, qty, price, category);
  }
  stockForm.reset();
});

loadData();
