function toggleMenu() {
  const nav = document.querySelector('nav');
  nav.classList.toggle('open');
}

document.addEventListener('click', function(e) {
  const nav = document.querySelector('nav');
  const hamburger = document.querySelector('.hamburger');
  if (nav && hamburger && !nav.contains(e.target) && !hamburger.contains(e.target)) {
    nav.classList.remove('open');
  }
});

function showToast(message, type, title) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '<i class="fa-solid fa-circle-check toast-icon"></i>',
    error: '<i class="fa-solid fa-circle-xmark toast-icon"></i>',
    info: '<i class="fa-solid fa-circle-info toast-icon"></i>'
  };

  const titles = {
    success: title || 'Success',
    error: title || 'Error',
    info: title || 'Info'
  };

  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.innerHTML =
    icons[type] +
    '<div class="toast-body">' +
      '<div class="toast-title">' + titles[type] + '</div>' +
      '<div class="toast-message">' + message + '</div>' +
    '</div>' +
    '<button class="toast-close" onclick="dismissToast(this.parentElement)"><i class="fa-solid fa-xmark"></i></button>';

  container.appendChild(toast);

  setTimeout(function() {
    dismissToast(toast);
  }, 4000);
}

function dismissToast(toast) {
  if (!toast || !toast.parentElement) return;
  toast.classList.add('removing');
  setTimeout(function() {
    if (toast.parentElement) toast.remove();
  }, 300);
}

function addToCart(name, price) {
  showToast(name + ' added to your cart!', 'success', 'Added to Cart');
}

function handleFormSubmit(e) {
  e.preventDefault();
  showToast('Thank you for your message! We will get back to you soon.', 'success', 'Message Sent');
  e.target.reset();
}

function handleCheckout() {
  showToast('Redirecting to checkout page...', 'info', 'Checkout');
}

function handlePromoApply() {
  showToast('Promo code applied successfully!', 'success', 'Promo Applied');
}

function handleRemoveItem(name) {
  showToast(name + ' removed from your cart.', 'info', 'Item Removed');
}