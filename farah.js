// JavaScript mengatur interaksi navigasi, teks animasi, tombol ke atas, dan tahun footer.
// Membuka dan menutup menu navigasi pada layar kecil.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  menuToggle.textContent = open ? "×" : "☰";
});
navLinks.addEventListener("click", event => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    menuToggle.textContent = "☰";
  }
});

// Mengganti teks secara bergantian pada bagian Home.
const phrases = ["Mahasiswa Universitas Teuku Umar", "Pecinta seni dan desain", "Kreator visual"];
const typingText = document.getElementById("typingText");
let phraseIndex = 0, charIndex = 0, deleting = false;
function typePhrase() {
  const phrase = phrases[phraseIndex];
  typingText.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) { charIndex++; setTimeout(typePhrase, 75); }
  else if (!deleting) { deleting = true; setTimeout(typePhrase, 1300); }
  else if (charIndex > 0) { charIndex--; setTimeout(typePhrase, 35); }
  else { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typePhrase, 250); }
}
typePhrase();

// Mengatur tombol kembali ke atas dan tahun footer.
const backToTop = document.getElementById("backToTop");
function updateScrollUI() {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
updateScrollUI();
document.getElementById("year").textContent = new Date().getFullYear();

// Menandai menu sesuai bagian halaman yang sedang terlihat.
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-links a").forEach(link => link.classList.toggle("active", link.hash === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
