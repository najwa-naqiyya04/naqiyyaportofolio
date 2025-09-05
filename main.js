// memanggil icon dan navbar

let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

//types jd//
 const typed = new Typed('.multiple-text', {
      strings: ['<i>web devoloper</i>.', '&amp; idn student.'],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 100,
      loop:true
 });

 // ambil elemen judul
const sectionTitle = document.querySelector('.section-title');

// fungsi cek posisi scroll
function checkScroll() {
  const rect = sectionTitle.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight - 100) {
    sectionTitle.classList.add('show');
    window.removeEventListener('scroll', checkScroll); // biar animasi 1x aja
  }
}

// jalankan saat scroll
window.addEventListener('scroll', checkScroll);


// ambil semua elemen

const skillCards = document.querySelectorAll('.skill-card');

function checkScroll() {
  const windowHeight = window.innerHeight;

  // animasi judul
  const rectTitle = sectionTitle.getBoundingClientRect();
  if (rectTitle.top < windowHeight - 100) {
    sectionTitle.classList.add('show');
  }

  // animasi kartu skill
  skillCards.forEach((card, i) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < windowHeight - 100) {
      setTimeout(() => {
        card.classList.add('show');
      }, i * 200); // delay biar muncul satu-satu
    }
  });
}

window.addEventListener('scroll', checkScroll);

// Ambil elemen
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector("#lightbox .close");
const nextBtn = document.querySelector("#lightbox .next");
const prevBtn = document.querySelector("#lightbox .prev");

const images = document.querySelectorAll(".gallery-item img");
let currentIndex = 0;

// Fungsi tampilkan gambar
function showImage(index) {
  currentIndex = index;
  lightboxImg.src = images[currentIndex].src;
  lightbox.style.display = "flex";
}

// Klik gambar buka lightbox
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    showImage(index);
  });
});

// Tombol close
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Tombol next
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

// Tombol prev
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

// Klik background = close
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// Tambahan: navigasi pakai keyboard 
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "Escape") {
      closeBtn.click();
    }
  }
});


