


// تعريف ال VAR



var productNameInput = document.getElementById('prodName')
var productCategoryInput = document.getElementById('prodCategory')
var productPriceInput = document.getElementById('prodPrice')
var productCategoryList = document.getElementById('categoryList')
var productImageInput = document.getElementById('prodImage')
var productDescInput = document.getElementById('prodDesc')
var searchInput = document.getElementById('searchInput')

var updatebtn = document.getElementById('updateBtn');
var addbtn = document.getElementById('addBtn');

var myindex


var productList = [];


if (localStorage.getItem("ProductContainer") !== null) {


  productList = JSON.parse(localStorage.getItem("ProductContainer"));

  displayProduct();


}





// Add product

function addProduct() {

  if (validateAllInputs(productNameInput) == true && validateAllInputs(productPriceInput) == true &&

    validateAllInputs(productDescInput) == true && validateAllInputs(productCategoryInput) == true) {



    var product = {
      name: productNameInput.value,
      category: productCategoryInput.value,
      price: productPriceInput.value,
      Descrption: productDescInput.value,
      img: productImageInput.files[0]?.name || ''



    };

    productList.push(product);

    localStorage.setItem("ProductContainer", JSON.stringify(productList));

    displayProduct();
    console.log(productList);

  }


}







// clearform()



// Clear product

function clearform() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productDescInput.value = null;
  productCategoryInput.value = null;
  productImageInput.value = null;


}

// Display product

function displayProduct() {
  var cartona = " ";

  for (var i = 0; i < productList.length; i++) {
    cartona +=
      `
     <div class="col-md-3 ">

          <div class="border shadow-lg p-2">
            <img src="./images/${productList[i].img}" alt="${productList[i].name}" class="w-100 ">

            <h4>Name:${productList[i].name} </h4>
            <h5>Category:${productList[i].category}  </h5>
            <span>Price:${productList[i].price} EGP </span>
            <p>${productList[i].Descrption}</p>
            <button onclick="updateData(${i})"  class="btn w-100 my-3 btn-warning">Updata Product</button>
            <button onclick="deleteProduct(${i})" class="btn w-100 btn-danger">Delete Product</button>
          </div>
        </div>
    
    `
  }
  document.getElementById('productData').innerHTML = cartona;
}



function deleteProduct(index) {
  productList.splice(index, 1);
  localStorage.setItem("ProductContainer", JSON.stringify(productList));
  displayProduct();

}

// localStorage.setItem(" Name ", "Asmaa")

function searchData() {

  var term = searchInput.value;



  var cartona = " ";

  for (var i = 0; i < productList.length; i++) {

    if (productList[i].name.toLowerCase().includes(term.toLowerCase())) {
      cartona +=
        `
     <div class="col-md-3 ">

          <div class="border shadow-lg p-2">
            <img src="./images/${productList[i].img}" alt="${productList[i].name}" class="w-100">

            <h4>Name:${productList[i].name} </h4>
            <h5>Category:${productList[i].category}  </h5>
            <span>Price:${productList[i].price}  </span>
            <p>${productList[i].Descrption}</p>
            <button class="btn w-100 my-3 btn-warning">Updata Product</button>
            <button onclick="deleteProduct(${i})" class="btn w-100 btn-danger">Delete Product</button>
          </div>
        </div>
    
    `

    }


  }
  document.getElementById('productData').innerHTML = cartona;
}


function updateData(index) {

  myindex = index;
  productNameInput.value = productList[index].name;
  productPriceInput.value = productList[index].price;
  productCategoryInput.value = productList[index].category;
  productDescInput.value = productList[index].Descrption;



  addbtn.classList.add('d-none');
  updatebtn.classList.remove('d-none');


}

function updateProduct() {

  productList[myindex].name = productNameInput.value;
  productList[myindex].price = productPriceInput.value;
  productList[myindex].category = productCategoryInput.value;
  productList[myindex].Descrption = productDescInput.value;


  if (productImageInput.files.length > 0) {
    productList[myindex].img = productImageInput.files[0].name;
  }



  localStorage.setItem("ProductContainer", JSON.stringify(productList));
  displayProduct();


  updatebtn.classList.add('d-none');
  addbtn.classList.remove('d-none');



}




function validateAllInputs(element) {

  var val = element.value;
  var id = element.id;


  var regex = {
    prodName: /^[A-Z][a-z]{3,9}$/,
    prodPrice: /^[1-9][0-9]{1,8}$/,
    prodCategory: /^(tv|screens|laptop|mobile)$/,
    prodDesc: /^.{6,20}$/
  }

  if (regex[id].test(val) == true) {
    console.log('match');

    element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    element.nextElementSibling.classList.replace('d-block', 'd-none');
    return true;

  } else {
    console.log('no match');
    element.classList.add('is-invalid');
    element.classList.remove('is-valid');
    element.nextElementSibling.classList.replace('d-none', 'd-block');

    return false;
  }

}




































// document.getElementById('demo').innerHTML='welcome';
// window.alert('hello');
// console.log('Hello JS')

// var userName = window.prompt(userName);
// console.log ('Hello', userName , 'Your age is ' )


var productNameInput = document.getElementById('prodName')
var productCategoryInput = document.getElementById('prodCategory')
var productPriceInput = document.getElementById('prodPrice')
var productCategoryList = document.getElementById('categoryList')
var productImageInput = document.getElementById('prodImage')
var productDescInput = document.getElementById('prodDesc')

var searchInput = document.getElementById('searchInput')

var AllProduct = []


function addProduct() {


    var product = {
        name: productNameInput.value,
        category: productCategoryInput.value,
        price: productPriceInput.value,
        Descrption: productDescInput.value,
    }
    AllProduct.push(product)
    displayProduct()
    console.log(product);
    document.getElementById('all')

    clearinputs()
}
/* دي هتشتغل لما اكتب inputs  و عملت الكول فوق عشان بعد ما يضيف يمسح */
function clearinputs() {
    productCategoryInput.value = null;
    productCategoryList.value = null;
    productDescInput.value = null;
    productNameInput.value = null;
    productPriceInput.value = null;



}


function displayProduct() {

    var cartona = ''

    for (var i = 0; i < AllProduct.length; i++) {
        cartona += `


  <div class="col-md-3 ">

          <div class="border shadow-lg p-2">
            <img src="./images/pexels-eberhardgross-1421903.jpg" alt="" class="w-100">
            <h4>Name: ${AllProduct[i].name}</h4>
            <h5>Category: ${AllProduct[i].category}</h5>
            <span>Price: ${AllProduct[i].price}</span>
            <button class="btn w-100 my-3 btn-warning">Updata Product</button>
            <button class="btn w-100 btn-danger">Delete Product</button>
          </div>
        </div>


    
     

  `
    }

    document.getElementById('productData').innerHTML = cartona

}


localStorage.setItem(" Name ", "Asmaa")
sessionStorage.setItem("age", 23)


console.log(
  'ASMAA'.toLowerCase().includes("m")

);


/* validateName & validatePrice*/ 
if (validateName() == true && validatePrice() == true) {   نحط هنا ال function بتاعت add product }
function validateName() {
  var regexname = /^[A-Z][a-z]{3,9}$/
  var productName = productNameInput.value;
  var alertName = document.getElementById('alertName')


  if (regexname.test(productName) == true) {
    console.log('match');
    productNameInput.classList.add('is-valid');
    productNameInput.classList.remove('is-invalid');
    alertName.classList.replace('d-block', 'd-none');
    return true;

  }

  else {
    console.log('no match');

    productNameInput.classList.add('is-invalid');
    productNameInput.classList.remove('is-valid');
    alertName.classList.replace('d-none', 'd-block');

    return false;
  }
}

function validatePrice() {
  var regexprice = /^[1-9][0-9]{1,8}$/;
  var productPrice = productPriceInput.value;
  var alertprice = document.getElementById('alertprice');


  if (regexprice.test(productPrice) == true) {

    console.log('match ');

    productPriceInput.classList.add('is-vaild');
    productPriceInput.classList.remove('is-invalid');
    alertprice.classList.replace('d-block', 'd-none');
    return true;


  } else {
    console.log('no match');
    productPriceInput.classList.add('is-invaild')
    productPriceInput.classList.remove('is-valid');
    alertprice.classList.replace('d-none', 'd-block');

    return false;
  }


}


