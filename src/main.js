
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="min-h-screen bg-[#171719] text-[#F2EEE6]">

    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-[#F7F7F7] shadow-md">

      <div class="flex items-center justify-between px-6 py-4 md:px-16">

        <a href="index.html" class="flex items-center">
          <img
            src="${import.meta.env.BASE_URL}images/logo.webp"
            alt="LASHUP-FXZ"
            class="h-14 w-auto object-contain"
          />
        </a>

        <!-- Desktop navigation -->
        <div class="hidden items-center gap-10 text-sm text-[#072D59] md:flex">
          <a href="index.html" class="hover:text-[#00A653]">Home</a>
          <a href="work.html" class="hover:text-[#00A653]">Our Work</a>
          <a href="services.html" class="hover:text-[#00A653]">Services</a>
          <a href="about.html" class="hover:text-[#00A653]">About</a>
          <a href="contact.html" class="hover:text-[#00A653]">Contact</a>
        </div>

        <!-- Desktop CTA -->
        <a
          href="contact.html"
          class="hidden bg-[#072D59] px-5 py-3 text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653] md:block"
        >
          Let's Talk
        </a>

        <!-- Mobile menu button -->
        <button
          id="menu-toggle"
          type="button"
          class="flex h-11 w-11 items-center justify-center text-3xl text-[#072D59] md:hidden"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span id="menu-icon">☰</span>
        </button>

      </div>

      <!-- Mobile navigation -->
      <div
        id="mobile-menu"
        class="hidden border-t border-gray-200 bg-[#F7F7F7] px-6 pb-6 pt-3 md:hidden"
      >
        <div class="flex flex-col gap-5 text-sm text-[#072D59]">

          <a href="index.html" class="mobile-link py-1 hover:text-[#00A653]">
            Home
          </a>

          <a href="work.html" class="mobile-link py-1 hover:text-[#00A653]">
            Our Work
          </a>

          <a href="services.html" class="mobile-link py-1 hover:text-[#00A653]">
            Services
          </a>

          <a href="about.html" class="mobile-link py-1 hover:text-[#00A653]">
            About
          </a>

          <a href="contact.html" class="mobile-link py-1 hover:text-[#00A653]">
            Contact
          </a>

          <a
            href="contact.html"
            class="mobile-link mt-2 bg-[#072D59] px-5 py-3 text-center text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653]"
          >
            Let's Talk
          </a>

        </div>
      </div>

    </nav>

    <!-- Hero -->
    <section id="home" class="hero-section relative flex min-h-[85vh] flex-col justify-center gap-14 overflow-hidden px-6 py-20 md:flex-row md:items-center md:gap-10 md:px-16">

      <!-- Hero text -->
      <div class="hero-content relative z-10 w-full md:w-[48%]">

        <p class="hero-reveal reveal-one mb-6 text-xs uppercase tracking-[0.3em] text-[#00A653]">
          Photography · Videography · Graphic Design · Creative Production
        </p>

        <h1 class="hero-reveal reveal-two max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Beyond the ordinary.
          <span class="text-[#00A653]">Beyond the frame.</span>
        </h1>

        <p class="hero-reveal reveal-three mt-8 max-w-xl text-base leading-8 text-white/60 md:text-lg">
          We transform ideas, identities and experiences into compelling
          visual stories through creative direction, thoughtful production
          and meticulous editing.
        </p>

        <a href="work.html"
          class="hero-reveal reveal-four mt-10 inline-flex w-fit items-center gap-4 border-b border-[#00A653] pb-3 text-sm uppercase tracking-widest transition-all duration-300 hover:gap-7 hover:text-[#00A653]">
          Explore our work <span>↗</span>
        </a>

      </div>

      <!-- Cinematic visual carousel -->
      <div class="hero-visual relative z-10 w-full md:w-[52%]">

        <div class="visual-frame relative overflow-hidden">

          <!-- Photography -->
          <div class="hero-slide active">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=85"
              alt="Professional photography camera"
            />
            <div class="visual-caption">
              <span>01 / 04</span>
              <h2>Photography</h2>
              <p>Every frame tells a story.</p>
            </div>
          </div>

          <!-- Videography -->
          <div class="hero-slide">
            <img
              src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1400&q=85"
              alt="Professional video production"
            />
            <div class="visual-caption">
              <span>02 / 04</span>
              <h2>Videography</h2>
              <p>Stories brought to life.</p>
            </div>
          </div>

          <!-- Post-production -->
          <div class="hero-slide">
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=85"
              alt="Video editing and post-production"
            />
            <div class="visual-caption">
              <span>03 / 04</span>
              <h2>Post-production</h2>
              <p>Where every detail comes together.</p>
            </div>
          </div>

          <!-- Graphic Design -->
          <div class="hero-slide">
            <img
              src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1400&q=85"
              alt="Graphic design and creative branding"
            />
            <div class="visual-caption">
              <span>04 / 04</span>
              <h2>Graphic Design</h2>
              <p>Ideas shaped into visual identities.</p>
            </div>
          </div>

          <div class="visual-shade"></div>

        </div>

        <!-- Carousel progress -->
        <div class="visual-progress">
          <span class="progress-line active"></span>
          <span class="progress-line"></span>
          <span class="progress-line"></span>
          <span class="progress-line"></span>
        </div>

      </div>
    </section>

    <!-- Services -->
    <section id="services" class="bg-[#222225] px-6 py-24 md:px-16">

      <p class="text-xs uppercase tracking-[0.3em] text-[#00A653]">What we do</p>
      <h2 class="mt-4 text-4xl font-bold md:text-6xl">Our services.</h2>

      <div class="mt-12 grid gap-10 md:grid-cols-2">

        <div>
          <h3 class="text-2xl font-semibold">01. Photography</h3>
          <p class="mt-3 text-white/50">Images that capture identity, emotion and detail.</p>
        </div>

        <div>
          <h3 class="text-2xl font-semibold">02. Videography</h3>
          <p class="mt-3 text-white/50">Moving images that bring stories to life.</p>
        </div>

        <div>
          <h3 class="text-2xl font-semibold">03. Post-production</h3>
          <p class="mt-3 text-white/50">Editing and finishing that give every project its character.</p>
        </div>

        <div>
          <h3 class="text-2xl font-semibold">04. Graphic Design</h3>
          <p class="mt-3 text-white/50">Visual identities and creative designs that communicate with impact.</p>
        </div>

        <div>
          <h3 class="text-2xl font-semibold">05. Creative Production</h3>
          <p class="mt-3 text-white/50">Creative thinking from concept to final delivery.</p>
        </div>

      </div>
    </section>

    <!-- About -->
    <section id="about" class="px-6 py-24 md:px-16">
      <p class="text-xs uppercase tracking-[0.3em] text-[#00A653]">Who we are</p>
      <h2 class="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
        We don't just create content. We create visual experiences.
      </h2>
      <p class="mt-6 max-w-2xl leading-8 text-white/50">
        LASHUP-FXZ is a multimedia production brand focused on photography,
        videography, graphic design and post-production.
      </p>
    </section>

    <!-- Contact -->
    <section id="contact" class="bg-[#00A653] px-6 py-24 text-[#171719] md:px-16">
      <p class="text-xs uppercase tracking-[0.3em]">Have a project in mind?</p>
      <h2 class="mt-4 text-5xl font-bold md:text-7xl">Let's create something.</h2>
      <a href="mailto:hello@lashupfxz.com"
        class="mt-8 inline-block border-b border-[#171719] pb-2 text-sm uppercase tracking-widest">
        Start a conversation ↗
      </a>
    </section>

    <!-- Footer -->
    <footer class="bg-[#171719] px-6 py-8 text-sm text-white/50 md:px-16">
      © ${new Date().getFullYear()} LASHUP-FXZ. All rights reserved.
    </footer>

  </header>
`

// Mobile navigation
const menuToggle = document.querySelector('#menu-toggle')
const mobileMenu = document.querySelector('#mobile-menu')
const menuIcon = document.querySelector('#menu-icon')
const mobileLinks = document.querySelectorAll('.mobile-link')

function closeMobileMenu() {
  mobileMenu.classList.add('hidden')
  menuToggle.setAttribute('aria-expanded', 'false')
  menuToggle.setAttribute('aria-label', 'Open navigation menu')
  menuIcon.textContent = '☰'
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'

  if (isOpen) {
    closeMobileMenu()
  } else {
    mobileMenu.classList.remove('hidden')
    menuToggle.setAttribute('aria-expanded', 'true')
    menuToggle.setAttribute('aria-label', 'Close navigation menu')
    menuIcon.textContent = '✕'
  }
})

// Close menu after selecting a page
mobileLinks.forEach((link) => {
  link.addEventListener('click', closeMobileMenu)
})

// Close menu when Escape is pressed
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMobileMenu()
  }
})

// Close mobile menu when returning to desktop width
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) {
    closeMobileMenu()
  }
})

// Hero visual carousel
const slides = document.querySelectorAll('.hero-slide')
const progressLines = document.querySelectorAll('.progress-line')

let currentSlide = 0

function showNextSlide() {
  slides[currentSlide].classList.remove('active')
  progressLines[currentSlide].classList.remove('active')

  currentSlide = (currentSlide + 1) % slides.length

  slides[currentSlide].classList.add('active')
  progressLines[currentSlide].classList.add('active')
}

if (
  slides.length > 1 &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  setInterval(showNextSlide, 5500)
}
