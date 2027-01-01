
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-white text-[#072D59]">

    <!-- Navigation -->
    <nav class="sticky top-0 z-50 border-b border-[#E8EDF2] bg-white/95 shadow-sm backdrop-blur-md">
      <div class="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-12 lg:px-16">

        <a href="index.html" class="flex items-center">
          <img
            src="${import.meta.env.BASE_URL}images/logo.webp"
            alt="LASHUP-FXZ"
            class="h-14 w-auto object-contain"
          />
        </a>

        <div class="hidden items-center gap-9 text-sm font-medium text-[#072D59] md:flex">
          <a href="index.html" class="text-[#00A653]">Home</a>
          <a href="work.html" class="transition hover:text-[#00A653]">Our Work</a>
          <a href="services.html" class="transition hover:text-[#00A653]">Services</a>
          <a href="about.html" class="transition hover:text-[#00A653]">About</a>
          <a href="contact.html" class="transition hover:text-[#00A653]">Contact</a>
        </div>

        <a
          href="contact.html"
          class="hidden items-center gap-3 bg-[#072D59] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#00A653] md:inline-flex"
        >
          Let's Talk <span>↗</span>
        </a>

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
        class="hidden border-t border-[#E8EDF2] bg-white px-6 pb-6 pt-4 md:hidden"
      >
        <div class="flex flex-col gap-5 text-sm text-[#072D59]">
          <a href="index.html" class="mobile-link py-1 font-semibold text-[#00A653]">Home</a>
          <a href="work.html" class="mobile-link py-1 hover:text-[#00A653]">Our Work</a>
          <a href="services.html" class="mobile-link py-1 hover:text-[#00A653]">Services</a>
          <a href="about.html" class="mobile-link py-1 hover:text-[#00A653]">About</a>
          <a href="contact.html" class="mobile-link py-1 hover:text-[#00A653]">Contact</a>

          <a
            href="contact.html"
            class="mobile-link mt-2 bg-[#072D59] px-5 py-4 text-center text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#00A653]"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <header id="home">
      <section class="hero-section relative overflow-hidden bg-white px-6 py-16 md:px-12 md:py-24 lg:px-16">

        <div class="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">

          <!-- Hero text -->
          <div class="hero-content relative z-10">

            <div class="hero-reveal reveal-one mb-8 flex items-center gap-3">
              <span class="h-[2px] w-10 bg-[#00A653]"></span>
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
                Independent Creative Studio
              </p>
            </div>

            <h1 class="hero-reveal reveal-two max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight text-[#072D59] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              Exceptional in Vision.
              <span class="mt-2 block font-normal italic text-[#00A653]">
                Limitless in Creativity.
              </span>
            </h1>

            <p class="hero-reveal reveal-three mt-8 max-w-lg text-base leading-8 text-[#64748B] md:text-lg">
              We transform ideas, identities and experiences into compelling
              visual stories through creative direction, thoughtful production
              and meticulous editing.
            </p>

            <a
              href="work.html"
              class="hero-reveal reveal-four mt-10 inline-flex items-center gap-5 border-b border-[#00A653] pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#072D59] transition-all duration-300 hover:gap-8 hover:text-[#00A653]"
            >
              Explore our work <span class="text-lg">↗</span>
            </a>

            <div class="mt-16 hidden border-t border-[#E8EDF2] pt-6 sm:block">
              <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#94A3B8]">
                What we do
              </p>
              <p class="mt-3 max-w-md text-sm leading-7 text-[#475569]">
                Photography · Videography · Post-production · Motion Graphics ·
                Graphic Design · Streaming Services · Media Consultancy
              </p>
            </div>

          </div>

          <!-- Existing cinematic image carousel -->
          <div class="hero-visual relative z-10 w-full">

            <div class="visual-frame relative overflow-hidden bg-[#072D59]">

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

            <div class="mt-5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
              <span>Ideas into experiences</span>
              <span>LASHUP-FXZ / 01</span>
            </div>

          </div>

        </div>
      </section>
    </header>

    <!-- Services -->
    <section id="services" class="bg-[#F7F9FB] px-6 py-24 md:px-12 md:py-28 lg:px-16">

      <div class="mx-auto max-w-[1600px]">

        <div class="mb-14 grid gap-6 md:grid-cols-2 md:items-end">

          <div>
            <div class="mb-5 flex items-center gap-3">
              <span class="h-[2px] w-10 bg-[#00A653]"></span>
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
                Our Expertise
              </p>
            </div>

            <h2 class="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl lg:text-6xl">
              Creative solutions.
              <span class="font-normal italic text-[#00A653]">Thoughtfully delivered.</span>
            </h2>
          </div>

          <div class="md:justify-self-end md:pb-2">
            <p class="max-w-md text-sm leading-8 text-[#64748B] md:text-base">
              From the first idea to the final frame, we bring creative
              thinking and technical expertise together to deliver
              meaningful visual experiences.
            </p>
            <a
              href="services.html"
              class="mt-5 inline-flex items-center gap-3 border-b border-[#00A653] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#072D59] transition hover:gap-5 hover:text-[#00A653]"
            >
              Discover our services <span>↗</span>
            </a>
          </div>

        </div>

        <!-- Service list -->
        <div class="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653]">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">01 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Photography
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Images that capture identity, emotion and detail.
            </p>
          </article>

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653]">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">02 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Videography
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Moving images that bring stories to life.
            </p>
          </article>

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653]">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">03 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Post-production
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Editing and finishing that give every project its character.
            </p>
          </article>

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653]">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">04 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Motion Graphics
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Dynamic visuals and animation that bring ideas to life.
            </p>
          </article>

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653]">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">05 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Graphic Design
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Visual identities and creative designs that communicate with impact.
            </p>
          </article>

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653]">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">06 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Streaming Services
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Professional live-streaming production that connects events and audiences in real time.
            </p>
          </article>

          <article class="group border-t border-[#CBD5E1] py-8 transition-colors hover:border-[#00A653] sm:col-span-2 lg:col-span-1">
            <span class="text-xs font-semibold tracking-[0.18em] text-[#00A653]">07 / SERVICE</span>
            <h3 class="mt-5 text-2xl font-semibold text-[#072D59] transition-colors group-hover:text-[#00A653]">
              Media Consultant
            </h3>
            <p class="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
              Creative guidance and media insights that help brands communicate effectively.
            </p>
          </article>

        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-16">

      <div class="mx-auto max-w-[1600px]">

        <div class="mb-8 flex items-center gap-3">
          <span class="h-[2px] w-10 bg-[#00A653]"></span>
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
            Who We Are
          </p>
        </div>

        <div class="grid gap-12 md:grid-cols-2 md:items-center lg:gap-24">

          <h2 class="max-w-2xl text-4xl font-semibold leading-[1.18] tracking-tight text-[#072D59] md:text-5xl lg:text-6xl">
            We don't just create content.
            <span class="font-normal italic text-[#00A653]">
              We create visual experiences.
            </span>
          </h2>

          <div class="md:pl-5">
            <p class="text-base leading-8 text-[#64748B]">
              LASHUP-FXZ is a multimedia production brand focused on photography,
              videography, post-production, motion graphics, graphic design,
              streaming services and media consultancy.
            </p>

            <a
              href="about.html"
              class="mt-8 inline-flex items-center gap-4 border-b border-[#00A653] pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#072D59] transition-all hover:gap-7 hover:text-[#00A653]"
            >
              Get to know us <span class="text-lg">↗</span>
            </a>
          </div>

        </div>

      </div>
    </section>

    <!-- Contact call to action -->
    <section id="contact" class="relative overflow-hidden bg-[#072D59] px-6 py-24 text-white md:px-12 md:py-32 lg:px-16">

      <div class="relative z-10 mx-auto max-w-[1600px]">

        <div class="mb-7 flex items-center gap-3">
          <span class="h-[2px] w-10 bg-[#00A653]"></span>
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
            Have a Project in Mind?
          </p>
        </div>

        <div class="flex flex-col justify-between gap-10 md:flex-row md:items-end">

          <h2 class="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
            Let's create something
            <span class="font-normal italic text-[#00A653]">remarkable.</span>
          </h2>

          <a
            href="mailto:lashupfx.biz@gmail.com"
            class="inline-flex w-fit shrink-0 items-center gap-5 bg-[#00A653] px-7 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-[#072D59]"
          >
            Start a conversation <span class="text-lg">↗</span>
          </a>

        </div>

      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-[#061F3D] px-6 py-8 text-white md:px-12 lg:px-16">
      <div class="mx-auto flex max-w-[1600px] flex-col justify-between gap-4 text-xs text-white/60 sm:flex-row sm:items-center">
        <p>© ${new Date().getFullYear()} LASHUP-FXZ. All rights reserved.</p>
        <p class="font-medium tracking-wide text-white/80">
          Exceptional in Vision. Limitless in Creativity.
        </p>
      </div>
    </footer>

  </div>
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
