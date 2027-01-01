
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-white text-[#17212B]">

    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
      <div class="flex items-center justify-between px-6 py-4 md:px-16">

        <a href="index.html">
          <img
            src="${import.meta.env.BASE_URL}images/logo.webp"
            alt="LASHUP-FXZ"
            class="h-14 w-auto object-contain"
          />
        </a>

        <div class="hidden items-center gap-8 text-sm text-[#072D59] md:flex">
          <a href="index.html" class="transition hover:text-[#00A653]">Home</a>
          <a href="work.html" class="transition hover:text-[#00A653]">Our Work</a>
          <a href="services.html" class="font-semibold text-[#00A653]">Services</a>
          <a href="about.html" class="transition hover:text-[#00A653]">About</a>
          <a href="contact.html" class="transition hover:text-[#00A653]">Contact</a>
        </div>

        <a
          href="contact.html"
          class="hidden bg-[#072D59] px-5 py-3 text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653] md:block"
        >
          Let's Talk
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

      <!-- Mobile Navigation -->
      <div
        id="mobile-menu"
        class="hidden border-t border-gray-100 bg-white px-6 pb-6 pt-3 md:hidden"
      >
        <div class="flex flex-col gap-5 text-sm text-[#072D59]">

          <a href="index.html" class="mobile-link py-1 transition hover:text-[#00A653]">Home</a>
          <a href="work.html" class="mobile-link py-1 transition hover:text-[#00A653]">Our Work</a>
          <a href="services.html" class="mobile-link py-1 font-semibold text-[#00A653]">Services</a>
          <a href="about.html" class="mobile-link py-1 transition hover:text-[#00A653]">About</a>
          <a href="contact.html" class="mobile-link py-1 transition hover:text-[#00A653]">Contact</a>

          <a
            href="contact.html"
            class="mobile-link mt-2 bg-[#072D59] px-5 py-3 text-center text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653]"
          >
            Let's Talk
          </a>

        </div>
      </div>
    </nav>

    <main>

      <!-- Hero -->
      <section class="px-6 pb-20 pt-24 md:px-16 md:pb-32 md:pt-36">

        <div class="grid gap-12 md:grid-cols-12 md:items-end">

          <div class="md:col-span-9">

            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
              What we bring to the table
            </p>

            <h1 class="mt-7 max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#072D59] md:text-7xl lg:text-8xl">
              Creative vision.
              <span class="font-serif italic font-normal text-[#00A653]">
                Powerful execution.
              </span>
            </h1>

          </div>

          <div class="md:col-span-3">

            <p class="text-sm leading-8 text-gray-500">
              From the first idea to the final frame, we create visual
              experiences that capture attention, communicate stories
              and leave lasting impressions.
            </p>

            <a
              href="#service-list"
              class="mt-8 inline-block border-b border-[#00A653] pb-2 text-xs uppercase tracking-[0.2em] text-[#072D59] transition hover:text-[#00A653]"
            >
              Explore our services ↓
            </a>

          </div>

        </div>

        <div class="mt-16 border-t border-gray-200 pt-6">
          <div class="flex flex-wrap gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.2em] text-gray-400">
            <span>01 — Photography</span>
            <span>02 — Videography</span>
            <span>03 — Post-production</span>
            <span>04 — Motion Graphics</span>
            <span>05 — Graphic Design</span>
            <span>06 — Streaming</span>
            <span>07 — Media Consulting</span>
          </div>
        </div>

      </section>

      <!-- Services -->
      <section id="service-list" class="px-6 pb-24 md:px-16 md:pb-32">

        <div class="service-heading mb-14 grid gap-6 border-b border-gray-200 pb-10 md:grid-cols-12 md:items-end">

          <div class="md:col-span-8">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
              What we do / 01—07
            </p>

            <h2 class="mt-5 text-4xl font-semibold tracking-tight text-[#072D59] md:text-6xl">
              Our creative services<span class="text-[#00A653]">.</span>
            </h2>
          </div>

          <p class="max-w-md text-sm leading-7 text-gray-500 md:col-span-4 md:ml-auto">
            Every project deserves a thoughtful approach, a creative eye
            and attention to the smallest details.
          </p>

        </div>

        <!-- 01 Photography -->
        <article class="service-motion grid items-center gap-0 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
              alt="Editorial portrait photography"
              class="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[460px]"
              loading="lazy"
            />
          </div>

          <div class="service-content py-8 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              01 / PHOTOGRAPHY
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Moments worth remembering.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              We capture people, products, events and meaningful moments
              through intentional compositions and compelling imagery.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Portraits · Events · Lifestyle · Products
            </p>

          </div>

        </article>

        <!-- 02 Videography -->
        <article class="service-motion grid items-center gap-0 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden md:order-2">
            <img
              src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=85"
              alt="Professional video production camera"
              class="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[460px]"
              loading="lazy"
            />
          </div>

          <div class="service-content py-8 md:order-1 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              02 / VIDEOGRAPHY
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Stories brought to life.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              From events to brand campaigns, we turn ideas and experiences
              into engaging visual stories that connect with audiences.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Events · Brand films · Promotional videos
            </p>

          </div>

        </article>

        <!-- 03 Post-production -->
        <article class="service-motion grid items-center gap-0 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85"
              alt="Video editing workstation"
              class="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[460px]"
              loading="lazy"
            />
          </div>

          <div class="service-content py-8 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              03 / POST-PRODUCTION
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              The art of the final cut.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              We refine raw footage into polished content through thoughtful
              editing, visual sequencing and finishing touches.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Video editing · Colour grading · Finishing
            </p>

          </div>

        </article>

        <!-- 04 Motion Graphics -->
        <article class="service-motion grid items-center gap-0 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden md:order-2">
            <video
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
              class="h-[320px] w-full object-cover md:h-[460px]"
            >
              <source
                src="${import.meta.env.BASE_URL}videos/motion-graphics-demo.mp4"
                type="video/mp4"
              />
              Your browser does not support this video.
            </video>
          </div>

          <div class="service-content py-8 md:order-1 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              04 / MOTION GRAPHICS
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Make ideas move.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              We bring visual ideas to life through motion, combining
              design and animation to create engaging visual content
              that communicates with impact.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Animated visuals · Motion design · Digital storytelling
            </p>

          </div>

        </article>

        <!-- 05 Graphic Design -->
        <article class="service-motion grid items-center gap-0 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=85"
              alt="Graphic design workspace"
              class="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[460px]"
              loading="lazy"
            />
          </div>

          <div class="service-content py-8 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              05 / GRAPHIC DESIGN
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Visuals that speak.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              We create thoughtful visual identities and graphic materials
              that help brands communicate clearly and stand out.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Flyers · Brand materials · Event designs
            </p>

          </div>

        </article>

        <!-- 06 Streaming Services -->
        <article class="service-motion grid items-center gap-0 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden md:order-2">
            <img
              src="${import.meta.env.BASE_URL}images/streaming-services.png"
              alt="Professional audio and live production equipment"
              class="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[460px]"
              loading="lazy"
            />
          </div>

          <div class="service-content py-8 md:order-1 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              06 / STREAMING SERVICES
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Take your moments live.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              We help bring events and experiences to wider audiences through
              live-streaming production, connecting people to moments as they happen.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Live events · Online broadcasts · Digital experiences
            </p>

          </div>

        </article>

        <!-- 07 Media Consultant -->
        <article class="service-motion grid items-center gap-0 py-10 md:grid-cols-2 md:gap-14 md:py-16">

          <div class="service-image overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
              alt="Creative team discussing media strategy"
              class="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.02] md:h-[460px]"
              loading="lazy"
            />
          </div>

          <div class="service-content py-8 md:py-12">

            <p class="service-number text-xs font-semibold tracking-[0.2em] text-[#00A653]">
              07 / MEDIA CONSULTANT
            </p>

            <h3 class="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Make your message matter.
            </h3>

            <p class="mt-6 max-w-lg text-sm leading-8 text-gray-500">
              We offer creative guidance and media-focused insights to help
              individuals and brands communicate their ideas, strengthen
              their visual presence and make informed creative decisions.
            </p>

            <p class="mt-8 border-t border-gray-200 pt-5 text-[10px] uppercase tracking-[0.16em] text-gray-400">
              Media strategy · Creative guidance · Brand communication
            </p>

          </div>

        </article>

      </section>

      <!-- Closing CTA -->
      <section class="bg-[#072D59] px-6 py-20 text-white md:px-16 md:py-28">

        <div class="grid gap-10 md:grid-cols-12 md:items-end">

          <div class="md:col-span-8">

            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
              Have a project in mind?
            </p>

            <h2 class="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Let's create something
              <span class="font-serif italic font-normal text-[#00A653]">
                remarkable.
              </span>
            </h2>

          </div>

          <div class="md:col-span-4 md:text-right">

            <a
              href="contact.html"
              class="inline-flex items-center gap-4 border-b border-[#00A653] pb-3 text-xs uppercase tracking-widest text-white transition hover:text-[#00A653]"
            >
              Start a conversation
              <span class="text-lg">↗</span>
            </a>

          </div>

        </div>

      </section>

    </main>

    <!-- Footer -->
    <footer class="flex flex-col justify-between gap-3 bg-[#061F3D] px-6 py-8 text-xs text-white/50 md:flex-row md:items-center md:px-16">

      <p>© ${new Date().getFullYear()} LASHUP-FXZ. All rights reserved.</p>

      <p class="tracking-wide">
        Exceptional in Vision. Limitless in Creativity.
      </p>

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

mobileLinks.forEach((link) => {
  link.addEventListener('click', closeMobileMenu)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMobileMenu()
  }
})

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) {
    closeMobileMenu()
  }
})

// Scroll reveal animation
const serviceObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }
  })
}, {
  threshold: 0.12
})

document.querySelectorAll('.service-motion, .service-heading').forEach((item) => {
  serviceObserver.observe(item)
})
