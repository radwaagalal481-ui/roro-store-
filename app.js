  displayCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("السلة فارغة، اختاري منتج الأول");
    return;
  }

  alert("المتجر يعمل تجريبياً. سيتم ربط الطلبات بنظام حقيقي في المرحلة القادمة.");
}

document.getElementById("checkoutButton")
  .addEventListener("click", checkout);

displayProducts();
displayCart();

