
const products = [
  {id:1, name:"Modern Lounge Chair", price:240, image:"assets/chair1.jpg"},
  {id:2, name:"Classic Wooden Chair", price:180, image:"assets/chair2.jpg"},
  {id:3, name:"Leather Recliner", price:390, image:"assets/chair3.jpg"},
  {id:4, name:"Minimalist Dining Chair", price:210, image:"assets/chair4.jpg"},
  {id:5, name:"Ergonomic Office Chair", price:320, image:"assets/chair5.jpg"},
  {id:6, name:"Vintage Armchair", price:275, image:"assets/chair6.jpg"},
  {id:7, name:"Scandinavian Chair", price:260, image:"assets/chair7.jpg"},
  {id:8, name:"Rustic Rocking Chair", price:330, image:"assets/chair8.jpg"}
];

function loadProducts(){
  const container = document.querySelector('.product-grid');
  if(!container) return;
  container.innerHTML = products.map(p=>`
  <div class='product-card'>
    <img src='${p.image}' alt='${p.name}' />
    <h2>${p.name}</h2>
    <p class='price'>$${p.price}</p>
    <button class='btn' onclick='addToCart(${p.id})'>Add to Cart</button>
  </div>`).join('');
}

function addToCart(id){
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const prod = products.find(p=>p.id===id);
  const existing = cart.find(i=>i.id===id);
  if(existing){existing.qty+=1;} else {cart.push({...prod, qty:1});}
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart!');
}

function loadCart(){
  const container = document.getElementById('cart-items');
  if(!container) return;
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  if(cart.length===0){
    container.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }
  container.innerHTML = cart.map(item=>`
    <div class='cart-item'>
      <img src='${item.image}' alt='${item.name}' />
      <div>
        <h3>${item.name}</h3>
        <p>Qty: ${item.qty}</p>
        <p>$${item.price * item.qty}</p>
        <button onclick='removeItem(${item.id})'>Remove</button>
      </div>
    </div>`).join('');
  const total = cart.reduce((sum,i)=>sum+i.price*i.qty,0);
  document.getElementById('cart-total').innerText = "Total: $" + total;
}

function removeItem(id){
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  cart = cart.filter(i=>i.id!==id);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}

document.addEventListener('DOMContentLoaded', ()=>{
  loadProducts();
  loadCart();
  const checkout = document.getElementById('checkout-btn');
  if(checkout){
    checkout.addEventListener('click', ()=>{
      localStorage.removeItem('cart');
      alert('Thank you for your purchase!');
      location.href='index.html';
    });
  }
});
