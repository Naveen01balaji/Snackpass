const foods=[
    {
        name:"Dosa",
        price: 45,
        image:"https://www.cookwithkushi.com/wp-content/uploads/2024/10/crispy_sabudana_millet_dosa_green_chutney.jpg",
        category:"tiffin"
    
    },
    {
        name:"Burger",
        price: 75,
        category:"snacks",
        image:"https://hips.hearstapps.com/hmg-prod/images/chicken-burgers-index-667b185b5f528.jpg?crop=0.500xw:1.00xh;0.282xw,0&resize=1200:*"
    },
    {
        name:"Lappa",
        price: 65,
        category:"tiffin",
        image:"https://b.zmtcdn.com/data/dish_photos/d41/86a2e50ccf259882520d81687fdd9d41.jpeg"
    },
    {
        name:"Parotta",
        price: 35,
        category:"tiffin",
        image:"https://i0.wp.com/chitrasfoodbook.com/wp-content/uploads/2015/02/kerala-parotta.jpg?w=1200&ssl=1"
    },
    {
        name:"Coffee",
        price: 20,
        category:"drinks",
        image:"https://media.assettype.com/homegrown/2024-11-28/d8kdthmm/WhatsApp-Image-2024-11-27-at-16.08.06.jpeg?w=1200&h=900&auto=format%2Ccompress&fit=max&enlarge=true"
    },
    {
        name:"Veg Puff",
        price: 20,
        category:"snacks",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdtM6bZoV-IEqeqnu9ugTViAt-C8nD5z20Q5N2REiVIDhedVOGp06SAwQ&s=10"
    },
    {
        name:"Samosa",
        price: 10,
        category:"snacks",
        image:"https://static.toiimg.com/thumb/61050397.cms?imgsize=246859&width=800&height=800"
    },
    {
        name:"Pepsi",
        price: 20,
        category:"drinks",
        image:"https://www.pepsi.com/prod/s3fs-public/2026-01/product_image_pepsi_diet_0.png"
    },
    {
        name:"Coke",
        price: 20,
        category:"drinks",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUnH8MxgFbdwMxGjI8KxjFIgLuR66yY1f5GkZWs4u0rg&s"
    },
    {
        name:"Chocolate Milk",
        price: 35,
        category:"drinks",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNCC-0gJ_i4Lut-dHrTvnBOsyPcmy-49-VoURFOESvYO3LBc13Ku4seBk&s=10"
        
    },
    {
        name:"Gobi Briyani",
        price: 75,
        category:"lunch",
        image:"https://myfoodstory.com/wp-content/uploads/2026/02/Gobi-65-Biryani-2.jpg"
    }
];
const menu=document.getElementById("menu");
function displayFoods(foodlist){
  menu.innerHTML="";
   foodlist.forEach(food=>{

    menu.innerHTML +=`
    <div class="item">
    <h2>${food.name}</h2>
    <img src="${food.image}">
    <p>Rs${food.price}</p>
    <button class="add-cart">Add To Cart </button>
    </div>
    `;
});
}
displayFoods(foods);
const homebtn = document.querySelector(".home-btn");
const snacksbtn = document.querySelector(".snacks-btn");
const drinksbtn = document.querySelector(".drinks-btn");
const lunchbtn=document.querySelector(".lunch-btn");
const tiffinbtn=document.querySelector(".tiffin-btn");

let cartitmes = [];


const cartpopup=document.querySelector(".overlay");
const cart=document.querySelector(".cart")
 console.log(cartpopup);
 console.log(cart);
cart.addEventListener("click",()=>{
    console.log("CART CLICKED");
    cartpopup.style.display = "block";
});
const addbuttons=document.querySelectorAll(".add-cart");
addbuttons.forEach((button,index)=>{
    button.addEventListener("click",()=>{
        cartitmes.push(foods[index]);
        displaycart();
    });
});
function displaycart() {
    const cartcontainer=document.querySelector(".cart-items")
    cartcontainer.innerHTML="";
    let total=0;
    cartitmes.forEach(foods=>{
        cartcontainer.innerHTML+=`
        <p>${foods.name} - Rs${foods.price}</p>
        `;
        total += foods.price;
        });
        document.querySelector('.Total').textContent=`Total: Rs${total}`;

    }
const popupoverlay=document.querySelector(".popupoverlay")
cart.addEventListener("click",()=>{
    popupoverlay.style.display="block";
    
});
const close=document.querySelector(".close")
close.addEventListener("click",()=>{
    cartpopup.style.display="none";
    popupoverlay.style.display="none";
    
});
homebtn.addEventListener("click", () => {
    displayFoods(foods);
});
snacksbtn.addEventListener("click", () => {
    const snacks = foods.filter(food => food.category === "snacks");

    displayFoods(snacks);
});
drinksbtn.addEventListener("click", () => {
    const drinks = foods.filter(food => food.category === "drinks");

    displayFoods(drinks);
});
tiffinbtn.addEventListener("click", () => {
    const tiffin = foods.filter(food => food.category === "tiffin");

    displayFoods(tiffin);
});
lunchbtn.addEventListener("click", () => {
    const lunch = foods.filter(food => food.category === "lunch");

    displayFoods(lunch);
});

const checkoutBtn = document.querySelector(".checkout");
checkoutBtn.addEventListener("click", () => {

    const orderNumber = Math.floor(1000 + Math.random() * 9000);

    alert(`Order placed successfully!\nYour Order Number is: ${orderNumber}`);

    cartitmes = [];

    displaycart();

});