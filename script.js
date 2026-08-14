// get total
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let cout = document.getElementById("cout");
let categoryt = document.getElementById("categoryt");
let submit = document.getElementById("submit");

let mood = "create";
let tmp;

console.log(title, price, taxes, ads, discount, total, cout, categoryt, submit);
// 1 ___ get total
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "";
    total.style.background = "red";
  }
}

//create product
let stored = localStorage.getItem("product");
let datapro = [];
if (stored) {
  let parsed = JSON.parse(stored);
  datapro = Array.isArray(parsed) ? parsed : [];
}

submit.onclick = function () {
  let newpro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    categoryt: categoryt.value.toLowerCase(),
    cout: cout.value,
  };

  if(title.value !='' && price.value !='' && categoryt.value!=''
    && newpro.cout < 100
  ){
     if (mood == "create") {
    if (newpro.cout > 1) {
      for (let i = 0; i < newpro.cout; i++) {
        datapro.push(newpro);
      }
    } else {
      datapro.push(newpro);
    }
  } else {
    datapro[tmp] = newpro;
    mood = "create";
    submit.innerHTML = "create";
    cout.style.display = "block";
  }
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  cout.value = "";
  categoryt.value = "";
  }
 

  localStorage.setItem("product", JSON.stringify(datapro));
  console.log(datapro);
  
  showData();
};

//save local storage
//cler inputs
function clearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  cout.value = "";
  categoryt.value = "";
}

//read
function showData() {
  getTotal();
  let tabel = "";
  for (let i = 0; i < datapro.length; i++) {
    tabel += `
           <tr>
                <td>${i+1}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].categoryt}</td>
                
                <td><button onclick="updateData(${i})" id="update">update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
            </tr>
    
    
    `;
  }

  document.getElementById("tbody").innerHTML = tabel;
  let btnDelete = document.getElementById("deleteAll");
  if (datapro.length > 0) {
    btnDelete.innerHTML = `<button onclick ="deleteAll()">deleteAll(${datapro.length})</button>`;
  } else {
    btnDelete.innerHTML = "";
  }
}
showData();

//_____________________________________________________________________________________________________________________________

//_______delete_____
function deleteData(i) {
  datapro.splice(i, 1);
  localStorage.product = JSON.stringify(datapro);
  showData();
}

function deleteAll() {
  localStorage.clear();
  datapro.splice(0);
  showData();
}
//_______count______

//_______update_____
function updateData(i) {
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  taxes.value = datapro[i].taxes;
  ads.value = datapro[i].ads;
  discount.value = datapro[i].discount;
  getTotal();
  cout.style.display = "none";
  categoryt.value = datapro[i].categoryt;
  submit.innerHTML = "update";
  mood = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
  
}

//_______search_____
let searchMood = "title";

function getSearchMood(id) {
  let search = document.getElementById("search");
  if (id == "searchtitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
  }
  search.placeholder = "search by" + searchMood;
  search.focus();
  search.value = "";
  showData();
}

function searchData(value) {
  let tabel = "";
  for (let i = 0; i < datapro.length; i++) {
    if (searchMood == "title") {
      if (datapro[i].title.includes(value.toLowerCase())) {
        tabel += `
           <tr>
                <td>${i}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].categoryt}</td>
                
                <td><button onclick="updateData(${i})" id="update">update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
            </tr>
    
    
    `;
      }
    } else {
      if (datapro[i].categoryt.includes(value.toLowerCase())) {
        tabel += `                                         
           <tr>
                <td>${i}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].categoryt}</td>
                
                <td><button onclick="updateData(${i})" id="update">update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
            </tr>
    
    
    `;
      }
    }
  }
  document.getElementById("tbody").innerHTML = tabel;
}

//_____clean data___