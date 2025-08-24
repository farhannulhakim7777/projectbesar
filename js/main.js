// ===== FORM KONTAK KE WHATSAPP =====
document.getElementById("waForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Ambil input
  let nama = document.getElementById("nama").value.trim();
  let pesanan = document.getElementById("pesanan").value.trim();

  if (nama === "" || pesanan === "") {
    alert("Harap isi nama dan pesanan!");
    return;
  }

  // Nomor WA admin
  let nomorWA = "6281292626755";

  // Format pesan
  let pesan = `Halo, saya ${nama}, ingin memesan:\n${pesanan}`;

  // Deteksi device (mobile / desktop)
  let isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  // Tentukan URL
  let url = isMobile
    ? `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`  // Mobile → App WA
    : `https://web.whatsapp.com/send?phone=${nomorWA}&text=${encodeURIComponent(pesan)}`; // PC → WA Web

  window.open(url, "_blank");
});



// ===== NAVBAR AUTO CLOSE DI MOBILE =====
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navbar = document.querySelector('.navbar-collapse');
    if(navbar.classList.contains('show')){
      new bootstrap.Collapse(navbar).hide();
    }
  });
});


// ===== NAVBAR STYLE SAAT SCROLL =====
window.addEventListener("scroll", function(){
  const navbar = document.querySelector(".navbar");
  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// ===== HAMBURGER ↔ X ANIMASI =====
const toggler = document.querySelector(".navbar-toggler");
toggler.addEventListener("click", function(){
  this.classList.toggle("open");
});


AOS.init({
  duration: 700,   // lebih cepat
  once: true,
  offset: 80,
  easing: 'ease-in-out',
  disable: window.innerWidth < 576 // disable animasi di hp kecil
});

