const products=[
{id:1,name:"Casual T-Shirt",category:"Clothes",price:299,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"},
{id:2,name:"Sneakers",category:"Shoes",price:799,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"},
{id:3,name:"Handbag",category:"Bags",price:599,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"},
{id:4,name:"Headphones",category:"Gadgets",price:999,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"},
{id:5,name:"Jacket",category:"Clothes",price:850,image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"},
{id:6,name:"Sports Shoes",category:"Shoes",price:1200,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"},
{id:7,name:"Shoulder Bag",category:"Bags",price:450,image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"},
{id:8,name:"Smart Watch",category:"Gadgets",price:1500,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"}
];
let cart=[];

function displayProducts(list){
 const container=document.getElementById("product-list");container.innerHTML="";
 if(!list.length){container.innerHTML="<p>No products found.</p>";return;}
 list.forEach(product=>{container.innerHTML+=`
 <div class="product-card">
 <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x300?text=Product'">
 <h3>${product.name}</h3><p>${product.category}</p>
 <p class="price">₱${product.price.toFixed(2)}</p>
 <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
 </div>`;});
}
function addToCart(id){
 const product=products.find(p=>p.id===id),existing=cart.find(item=>item.id===id);
 if(existing)existing.quantity++;else cart.push({...product,quantity:1});
 updateCart();alert(product.name+" added to cart!");
}
function updateCart(){
 const cartItems=document.getElementById("cart-items");cartItems.innerHTML="";
 let total=0,count=0;
 cart.forEach(item=>{
 const subtotal=item.price*item.quantity;total+=subtotal;count+=item.quantity;
 cartItems.innerHTML+=`<div class="cart-item"><div><strong>${item.name}</strong>
 <p>₱${item.price.toFixed(2)}</p><p>Subtotal: ₱${subtotal.toFixed(2)}</p></div>
 <div><button class="quantity-btn" onclick="changeQuantity(${item.id},-1)">-</button>
 ${item.quantity}<button class="quantity-btn" onclick="changeQuantity(${item.id},1)">+</button>
 <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button></div></div>`;
 });
 if(!cart.length)cartItems.innerHTML="<p>Your cart is empty.</p>";
 document.getElementById("total").textContent=total.toFixed(2);
 document.getElementById("cart-count").textContent=count;
 document.getElementById("checkout-total").textContent=total.toFixed(2);
}
function changeQuantity(id,amount){
 const item=cart.find(p=>p.id===id);if(!item)return;
 item.quantity+=amount;if(item.quantity<=0)removeItem(id);else updateCart();
}
function removeItem(id){cart=cart.filter(item=>item.id!==id);updateCart();}
function showCart(){
 document.getElementById("cart-section").style.display="block";
 document.getElementById("checkout-section").style.display="none";
 document.getElementById("cart-section").scrollIntoView({behavior:"smooth"});
}
function hideCart(){document.getElementById("cart-section").style.display="none";}
function showCheckout(){
 if(!cart.length){alert("Your shopping cart is empty!");return;}
 document.getElementById("cart-section").style.display="none";
 document.getElementById("checkout-section").style.display="block";
 document.getElementById("checkout-section").scrollIntoView({behavior:"smooth"});
}
function hideCheckout(){document.getElementById("checkout-section").style.display="none";}
function filterCategory(category){
 displayProducts(category==="All"?products:products.filter(p=>p.category===category));
 document.getElementById("products").scrollIntoView({behavior:"smooth"});
}
function searchProducts(){
 const keyword=document.getElementById("search").value.toLowerCase();
 displayProducts(products.filter(p=>p.name.toLowerCase().includes(keyword)||p.category.toLowerCase().includes(keyword)));
}
document.getElementById("checkout-form").addEventListener("submit",function(event){
 event.preventDefault();if(!cart.length){alert("Your cart is empty!");return;}
 const name=document.getElementById("customer-name").value;
 const address=document.getElementById("customer-address").value;
 const phone=document.getElementById("customer-phone").value;
 const payment=document.getElementById("payment").value;
 const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
 alert("ORDER SUCCESSFUL!\n\nCustomer: "+name+"\nAddress: "+address+
 "\nPhone: "+phone+"\nPayment: "+payment+"\nTotal: ₱"+total.toFixed(2)+
 "\n\nThank you for shopping at EasyShop!");
 cart=[];updateCart();document.getElementById("checkout-form").reset();hideCheckout();
 window.scrollTo({top:0,behavior:"smooth"});
});
displayProducts(products);updateCart();
