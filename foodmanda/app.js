//add to cart sa menu sa baba
function addToCart(itemName, itemPrice) {
    const cartItems = document.getElementById('cart-items').getElementsByTagName('tbody')[0];
    const existingItem = Array.from(cartItems.getElementsByTagName('tr')).find(item=>item.cells[0].textContent === itemName);
    if(existingItem) {
        const itemCount = parseInt(existingItem.querySelector('.item-count').textContent) + 1;
        existingItem.querySelector('.item-count').textContent = itemCount;

        const itemTotal = parseFloat(existingItem.querySelector('.item-total').textContent) + parseFloat(itemPrice);
        existingItem.querySelector('.item-total').textContent = itemTotal.toFixed(2);
    }
    else {
        const newRow = cartItems.insertRow();
        newRow.innerHTML = `
        <td>${itemName}</td>
        <td class='item-count'>1</td>
        <td class='item-price'>${itemPrice}</td>
        <td class='item-total'>${itemPrice}</td>
        <td style="display:flex; gap:5px; justify-content:right">
            <button class="qty-btn" onclick="updateQty(this, 'add')">+</button>
            <button class="qty-btn" onclick="updateQty(this, 'minus')">-</button>
            <button class="delete-btn" onclick="deleteItem(this)">
               <ion-icon name="trash-outline"></ion-icon>
        </button>
        </td>
         `;
    }
    updateCartCountAndTotal();
}

//sa total to kasi pag wala to walang price na lalabas sa total
function updateCartCountAndTotal() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const cartItems = document.querySelectorAll('#cart-items tbody tr');

    let totalCount = 0;
    let total = 0;

    cartItems.forEach(item => {
        const qty = parseInt(item.querySelector('.item-count').textContent);
        const itemTotal = parseFloat(item.querySelector('.item-total').textContent);

        totalCount += qty;
        total += itemTotal;
    });

    cartCount.textContent = totalCount;
    cartTotal.textContent = total.toFixed(2);
}

function updateQty(button, type) {
    const row = button.closest("tr");
    const countCell = row.querySelector(".item-count");
    const price = parseFloat(row.querySelector(".item-price").textContent);

    let quantity = parseInt(countCell.textContent);

    if (type === "add") {
        quantity++;
    } else if (type === "minus" && quantity > 1) {
        quantity--;
    } else if (type === "minus" && quantity === 1) {
        // delete if qty is 1 and user presses minus
        row.remove();
        updateCartCountAndTotal();
        return;
    }

    countCell.textContent = quantity;
    row.querySelector(".item-total").textContent = (price * quantity).toFixed(2);

    updateCartCountAndTotal();
}



// showing nav bar pag pinindot yung menu sa mobile view
const mobile = document.querySelector('.menu-toggle');
const mobileLink = document.querySelector('.sidebar');

mobile.addEventListener("click", function(){
    mobile.classList.toggle("is-active");
    mobileLink.classList.toggle("active");
})

//close menu pag pinindot
mobileLink.addEventListener("click", function(){
    const menuBars = document.querySelector(".is-active");
    if(window.innerWidth<=768 && menuBars) {
        mobile.classList.toggle("is-active");
        mobileLink.classList.toggle("active")
    }
})

// menu right and left btn pang mobile
var step = 100;
var stepFilter = 60;
var scrolling = true;

$(".back").bind("click", function(e){
    e.preventDefault();
    $(".highlight-wrapper").animate({
        scrollLeft: "-=" + step + "px"
    });
})

$(".next").bind("click", function(e){
    e.preventDefault();
    $(".highlight-wrapper").animate({
        scrollLeft: "+=" + step + "px"
    })
})

//menu categ
$(".back-menus").bind("click", function(e){
    e.preventDefault();
    $(".filter-wrapper").animate({
        scrollLeft: "-=" + stepFilter + "px"
    })
});

$(".next-menus").bind("click", function(e){
    e.preventDefault();
    $(".filter-wrapper").animate({
        scrollLeft: "+=" + stepFilter + "px"
    })
})




