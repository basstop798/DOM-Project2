// Shopping Cart Functionality

// Select all product cards - only the outer card-body divs in list-products
const products = document.querySelectorAll('.list-products > .card-body');
const totalPriceElement = document.querySelector('.total');

// Function to calculate and update total price
function updateTotalPrice() {
  let total = 0;
  
  products.forEach(product => {
    const unitPriceText = product.querySelector('.unit-price').textContent;
    const unitPrice = parseFloat(unitPriceText.replace('$', '').trim());
    const quantity = parseInt(product.querySelector('.quantity').textContent);
    
    total += unitPrice * quantity;
  });
  
  totalPriceElement.textContent = `${total} $`;
}

// Add event listeners to each product
products.forEach(product => {
  const plusButton = product.querySelector('.fa-plus-circle');
  const minusButton = product.querySelector('.fa-minus-circle');
  const deleteButton = product.querySelector('.fa-trash-alt');
  const likeButton = product.querySelector('.fa-heart');
  const quantityElement = product.querySelector('.quantity');
  
  // Plus button - Increment quantity
  plusButton.addEventListener('click', () => {
    let currentQuantity = parseInt(quantityElement.textContent);
    currentQuantity++;
    quantityElement.textContent = currentQuantity;
    updateTotalPrice();
  });
  
  // Minus button - Decrement quantity (minimum 0)
  minusButton.addEventListener('click', () => {
    let currentQuantity = parseInt(quantityElement.textContent);
    if (currentQuantity > 0) {
      currentQuantity--;
      quantityElement.textContent = currentQuantity;
      updateTotalPrice();
    }
  });
  
  // Delete button - Remove product from cart
  deleteButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
      product.style.display = 'none';
      // Reset quantity to 0 and update total
      quantityElement.textContent = '0';
      updateTotalPrice();
    }
  });
  
  // Like button - Toggle favorite
  likeButton.addEventListener('click', () => {
    likeButton.classList.toggle('liked');
    // Toggle color between default and red
    if (likeButton.classList.contains('liked')) {
      likeButton.style.color = 'red';
    } else {
      likeButton.style.color = 'black';
    }
  });
});

// Initialize total price on page load
updateTotalPrice();
