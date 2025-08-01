// let a = parseInt(prompt("Nhap a: "))
// let b = parseInt(prompt("Nhap b: "))
// let c = parseInt(prompt("Nhap c: "))

// let x = -b / a;
// let delta = (b * b) - (4 * a * c);

// function phuongTrinhBac1(a, b) {
//     if (a != 0) {
//         return `Phuong trinh co 1 an duy nhat ${x}`;
//     } else return "Phuong trinh vo so nghiem";
// }

// function phuongTrinhBac2(a, b, c) {
//     if (delta === 0) {
//         let x1 = x2 = -b / (2 * a);
//         return `Phuong trinh co nghiem kep la ${x1}`
//     } else if (delta > 0) {
//         let x1 = (-b - Math.sqrt(delta)) / (2 * a);
//         let x2 = (-b + Math.sqrt(delta)) / (2 * a);
//         return `Phuong trinh co 2 nghiem phan biet la ${x1} va ${x2}`;
//     } else return `Phuong trinh vo nghiem`;
// }

// console.log(phuongTrinhBac1(a, b));
// console.log(phuongTrinhBac2(a, b, c));


// let year = parseInt(prompt("Nhap nam: "));

// function tinhNamNhuan(year) {
//     if (((year % 4 == 0 && (year % 100 !== 0)) || year % 400 == 0)) {
//         return `${year} la nam nhuan`;
//     } else return `${year} khong la nam nhuan`;
// }

// console.log(tinhNamNhuan(year));

let inputValue = document.getElementById("myInput");
let btnAdd = document.getElementById("btn-add");
let titleContainer = document.getElementById("container");


inputValue.addEventListener("input", () => { console.log(inputValue.value); });
btnAdd.addEventListener("click", () => {
    let newElement = document.createElement("p");
    let deleteButton = document.createElement("button");
    let createContainer = document.createElement("container");
    createContainer.style.display = 'flex'
    deleteButton.style.margin = '10px'
    newElement.innerHTML = inputValue.value;
    deleteButton.innerHTML="Xoa";
  
    createContainer.appendChild(newElement);
    createContainer.appendChild(deleteButton);
    titleContainer.appendChild(createContainer);
    deleteButton.addEventListener("click", () => {
        titleContainer.removeChild(createContainer);
    })
    inputValue.value = "";
})

