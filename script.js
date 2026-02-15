let name = document.querySelector("#name");

let surname = document.querySelector("#surname");

let fname = document.querySelector("#fname");

let phone = document.querySelector("#phone");
let phoneLabel = document.querySelector('label[for="phone"]');

let form = document.querySelector("form");

form.addEventListener("submit", function(event) {

  if (phone.value.trim().length !== 11) {
    phoneLabel.textContent = "Телефон (нужно 11 цифр)";
  }
  else {
    phoneLabel.textContent = "Телефон";
  }

  event.preventDefault();
}
);

phone.addEventListener("input", function(event) {

  if (phone.value.trim().length !== 11) {
    phoneLabel.textContent = "Телефон (нужно 11 цифр)";
  }
  else {
    phoneLabel.textContent = "Телефон";
  }
}
);