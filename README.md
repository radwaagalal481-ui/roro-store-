<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Roro Store Pro - منصة متاجر إلكترونية احترافية">
  <title>Roro Store Pro</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="header">
    <h1 id="storeName">Roro Store Pro</h1>
    <p>منصة التسوق الإلكتروني</p>
  </header>

  <nav class="nav">
    <a href="#home">الرئيسية</a>
    <a href="#products">المنتجات</a>
    <a href="#cart">السلة</a>
    <a href="#contact">تواصل معنا</a>
  </nav>

  <main>
    <section class="hero" id="home">
      <h2>أهلاً بك في متجرنا 💗</h2>
      <p>اكتشف أحدث المنتجات واستمتع بتجربة تسوق مميزة.</p>
      <a class="main-button" href="#products">تسوق الآن</a>
    </section>

    <section class="section" id="products">
      <h2>منتجاتنا</h2>
      <div class="products" id="productsList"></div>
    </section>

    <section class="section cart-section" id="cart">
      <h2>سلة المشتريات 🛒</h2>
      <div id="cartItems">السلة فارغة حالياً</div>
      <h3 id="total">الإجمالي: 0 جنيه</h3>
      <button id="checkoutButton">إتمام الطلب</button>
    </section>

    <section class="section" id="contact">
      <h2>تواصل معنا</h2>
      <p>نسعد بخدمتكم دائماً 🌸</p>
    </section>
  </main>

  <footer>
    <p>© 2026 Roro Store Pro - جميع الحقوق محفوظة</p>
  </footer>

  <script src="app.js"></script><script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDHL027FiHYkzhsRX2zKW8RKsyRA3eO_Ro",
    authDomain: "roro-store-pro.firebaseapp.com",
    projectId: "roro-store-pro",
    storageBucket: "roro-store-pro.firebasestorage.app",
    messagingSenderId: "591392633008",
    appId: "1:591392633008:web:3c20a5f460b0c900170b75",
    measurementId: "G-BC02G461YK"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
</body>
