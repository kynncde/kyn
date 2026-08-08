// ============================================
// NAVIGASI PROTOTYPE FIGMA
// ============================================

// Semua menu atas menggunakan href="#bagian".
// Saat diklik, browser akan bergerak ke bagian tersebut.
// Tombol "Kembali ke Menu / Home" mengarah kembali ke #home.

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // Mengubah URL tanpa reload halaman.
      history.pushState(null, "", targetId);
    }
  });
});
