let phones = [
  { name: "iphone 11", price: 200, qty: 2 },
  { name: "iphone 12", price: 400, qty: 4 },
  { name: "iphone 13", price: 600, qty: 8 },
];

let isEdit = false;
let phoneIndexToEdit = null;
let phoneName = document.querySelector("#phoneName");
let phonePrice = document.querySelector("#phonePrice");
let phoneQty = document.querySelector("#phoneQty");
let table = document.querySelector("table tbody");

let showPhones = () => {
  table.innerHTML = "";
  phones.forEach((el, index) => {
    let row = `
           <tr>
            <td>${index + 1}</td>
            <td>${el.name}</td>
            <td>${el.price} $</td>
            <td>${el.qty}</td>
            <td>
              <div class="d-flex gap-2">
                <button onclick="deletePhone(${index})" class="btn btn-danger">Del</button>
                <button onclick="editPhone(${index})" class="btn btn-warning">Edit</button>
              </div>
            </td>
          </tr>`;
    table.innerHTML += row;
  });
};

showPhones();

let addNewPhone = () => {
  let newPhone = {
    name: phoneName.value,
    price: +phonePrice.value,
    qty: +phoneQty.value,
  };
  phones.push(newPhone);
  showPhones();
  phoneName.value = '';
  phonePrice.value = '';
  phoneQty.value = '';
};

let deletePhone = (index) => {
  let sureIndex = confirm("Are you sure you to delete");
  if (sureIndex) {
    phones.splice(index, 1);
    showPhones();
  }
};

let editBtn = document.querySelector("#editBtn");
let addBtn = document.querySelector("#addBtn");

let editPhone = (index) => {
  isEdit = true;
  phoneIndexToEdit = index;
  editBtn.classList.remove("d-none");
  addBtn.classList.add("d-none");
  phoneName.value = phones[index].name;
  phonePrice.value = phones[index].price;
  phoneQty.value = phones[index].qty;
};

let savePhoneData = () => {
  let newPhone = {
    name: phoneName.value,
    price: +phonePrice.value,
    qty: +phoneQty.value,
  };
  phones[phoneIndexToEdit] = newPhone;
  showPhones();
  phoneName.value = '';
  phonePrice.value = '';
  phoneQty.value = '';
  isEdit = false;
  phoneIndexToEdit = null;
  editBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
};
