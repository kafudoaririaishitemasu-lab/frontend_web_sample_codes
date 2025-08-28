const url = "http://localhost:8080/api/v1/Restaurant/get/allRestaurant";
let body = document.querySelector("body");

let button = document.getElementById("listbutton");

async function get_Cat_detail(){
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    if (Array.isArray(data)) {
        data.forEach(user => {
        let div = document.createElement("div");
        let h2 = document.createElement("h2");
        let p = document.createElement("p");
        let p2 = document.createElement("p");
        // let p3 = document.createElement("p");
        h2.innerHTML = `${user.restaurantName}`;
        p.innerHTML = `${user.phoneNumber}`;
        p2.innerHTML = `${user.foodItems.foodName}`;
        div.style.backgroundColor = "red"
        div.style.border = "5px, red"
        h2.style.color = "white"
        div.append(h2,p,p2);
        body.append(div);
        });
    }

}

button.addEventListener('click',get_Cat_detail);


// ownerId
// : 
// 202
// phoneNumber
// : 
// "7463890034"
// restaurantId
// : 
// 102
// restaurantName
// : 
// "dip hotel"


// address
// : 
// "parsa"
// foodItems
// : 
// Array(3)
// 0
// : 
// foodAvailability
// : 
// true
// foodDescription
// : 
// "best tandoor"
// foodId
// : 
// 252
// foodName
// : 
// "tandoor"
// foodPrice
// : 
// 110
// restaurantId
// : 
// 102