var siteName = document.getElementById("siteName");
var SiteURL = document.getElementById("SiteURL");
var info = [];


if (localStorage.getItem("bookmarks") !== null) {
  info = JSON.parse(localStorage.getItem("bookmarks"));
  displayInputs();
}



function addinputs() {
  if (validateInputs() === true) {
    var allinput = {
      siteName: siteName.value.trim(),
      SiteURL: SiteURL.value.trim(),
    };

    info.push(allinput);

    localStorage.setItem("bookmarks", JSON.stringify(info));

    displayInputs();
    clearInputs();
    closeModal();
  } else {
    showModal();
  }
}

function clearInputs() {
  siteName.value = "";
  SiteURL.value = "";
}

function displayInputs() {
  var cartona = `
    <table class="table">
      <thead>
        <tr>
          <th>Index</th>
          <th>Website Name</th>
          <th>Visit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
  `;


  for (var i = 0; i < info.length; i++) {
    cartona += `
      <tr>
        <td>${i + 1}</td>
        <td>${info[i].siteName}</td>
        <td>
          <a href="${info[i].SiteURL}" target="_blank" class="btn btn-success">
            Visit <i class="fa-solid fa-eye"></i>
          </a>
        </td>
        <td>
          <button onclick="deleteProduct(${i})" class="btn-danger btnDelete ">
            Delete <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
  }

  cartona += `
      </tbody>
    </table>
  `;
  document.getElementById("tttt").innerHTML = cartona;
}

function deleteProduct(index) {
  info.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(info));

  displayInputs();
}

//  Validation 
function validateInputs() {
  var nameRegex = /^[A-Z][a-z]{3,9}$/;
  var urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-z]{2,}(\S*)$/;

  var nameValid = nameRegex.test(siteName.value.trim());
  var urlValid = urlRegex.test(SiteURL.value.trim());

  return nameValid && urlValid;
}


function showModal() {
  document.getElementById("validationModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("validationModal").style.display = "none";
}