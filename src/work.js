
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-white text-[#17212B]">

    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-white shadow-sm">
      <div class="flex items-center justify-between px-6 py-4 md:px-16">

        <a href="index.html">
          <img
            src="${import.meta.env.BASE_URL}images/logo.webp"
            alt="LASHUP-FXZ"
            class="h-14 w-auto object-contain"
          />
        </a>

        <!-- Desktop navigation -->
        <div class="hidden items-center gap-8 text-sm text-[#072D59] md:flex">
          <a href="index.html" class="transition hover:text-[#00A653]">Home</a>
          <a href="work.html" class="font-semibold text-[#00A653]">Our Work</a>
          <a href="services.html" class="transition hover:text-[#00A653]">Services</a>
          <a href="about.html" class="transition hover:text-[#00A653]">About</a>
          <a href="contact.html" class="transition hover:text-[#00A653]">Contact</a>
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
        class="hidden border-t border-gray-100 bg-white px-6 pb-6 pt-3 md:hidden"
      >
        <div class="flex flex-col gap-5 text-sm text-[#072D59]">

          <a href="index.html" class="mobile-link py-1 transition hover:text-[#00A653]">Home</a>
          <a href="work.html" class="mobile-link py-1 font-semibold text-[#00A653]">Our Work</a>
          <a href="services.html" class="mobile-link py-1 transition hover:text-[#00A653]">Services</a>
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

      <!-- Portfolio Introduction -->
      <section class="px-6 pb-20 pt-20 md:px-16 md:pb-28 md:pt-28">

        <div class="grid gap-10 md:grid-cols-12 md:items-end">

          <div class="md:col-span-8">
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
              The creative portfolio
            </p>

            <h1 class="mt-6 text-5xl font-semibold leading-[1.1] tracking-tight text-[#072D59] md:text-7xl">
              Ideas made
              <span class="font-serif italic font-normal text-[#00A653]">visible.</span>
            </h1>
          </div>

          <div class="md:col-span-4">
            <p class="max-w-md text-sm leading-7 text-gray-500 md:ml-auto">
              A collection of visual stories, creative concepts and designs
              shaped with intention. Every project is an opportunity to
              communicate, connect and create something memorable.
            </p>
          </div>

        </div>

        <div class="mt-14 border-t border-gray-200 pt-5">
          <div class="flex flex-wrap gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.2em] text-gray-400">
            <span>01 — Graphic Design</span>
            <span>02 — Photography</span>
            <span>03 — Videography</span>
          </div>
        </div>

      </section>

      <!-- Graphic Design -->
      <section class="px-6 pb-24 md:px-16 md:pb-32">

        <div class="mb-12 flex flex-col justify-between gap-5 border-b border-gray-200 pb-6 sm:flex-row sm:items-end">

          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
              01 / Visual communication
            </p>

            <h2 class="mt-4 text-3xl font-semibold tracking-tight text-[#072D59] md:text-5xl">
              Graphic design<span class="text-[#00A653]">.</span>
            </h2>
          </div>

          <p class="max-w-xs text-sm leading-6 text-gray-500">
            Visual identities and creative designs that give ideas a distinct
            presence.
          </p>

        </div>

        <!-- The Glorious Marriage -->
        <div class="mb-20">

          <div class="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>
              <p class="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Featured project
              </p>

              <h3 class="mt-2 text-2xl font-semibold text-[#072D59]">
                The Glorious Marriage
              </h3>

              <p class="mt-2 text-sm text-gray-500">
                Event promotional design & programme
              </p>
            </div>

            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00A653]">
              Event design
            </span>

          </div>

          <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">

            <div class="design-card">
              <div class="design-image overflow-hidden bg-[#F3F5F7]">
                <img
                  src="${import.meta.env.BASE_URL}images/event-flyer.jpg"
                  alt="The Glorious Marriage couples' dinner event flyer"
                  class="h-full w-full object-cover transition duration-700 hover:scale-[1.02]"
                />
              </div>

              <div class="mt-4 flex items-center justify-between border-b border-gray-200 pb-3">
                <p class="text-sm font-medium text-[#072D59]">
                  01 — Event Flyer
                </p>
                <span class="text-xs text-gray-400">Promotional design</span>
              </div>
            </div>

            <div class="design-card">
              <div class="design-image overflow-hidden bg-[#F3F5F7]">
                <img
                  src="${import.meta.env.BASE_URL}images/event-programme.jpg"
                  alt="The Glorious Marriage couples' dinner event programme"
                  class="h-full w-full object-cover transition duration-700 hover:scale-[1.02]"
                />
              </div>

              <div class="mt-4 flex items-center justify-between border-b border-gray-200 pb-3">
                <p class="text-sm font-medium text-[#072D59]">
                  02 — Event Programme
                </p>
                <span class="text-xs text-gray-400">Editorial design</span>
              </div>
            </div>

          </div>
        </div>

        <!-- Food Menu -->
        <div>

          <div class="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>
              <p class="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Restaurant design
              </p>

              <h3 class="mt-2 text-2xl font-semibold text-[#072D59]">
                Food Menu Design
              </h3>

              <p class="mt-2 text-sm text-gray-500">
                Restaurant and food service design
              </p>
            </div>

            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00A653]">
              Menu design
            </span>

          </div>

          <div class="grid gap-8 sm:grid-cols-2">

            <div class="design-card">
              <div class="design-image relative overflow-hidden bg-[#F3F5F7]">
                <img
                  src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"
                  alt="Food presentation used as a temporary menu design visual"
                  class="h-full w-full object-cover"
                />

                <span class="image-placeholder absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-[10px] uppercase tracking-widest text-[#072D59]">
                  Temporary visual
                </span>
              </div>

              <div class="mt-4 flex items-center justify-between border-b border-gray-200 pb-3">
                <p class="text-sm font-medium text-[#072D59]">
                  03 — Food Menu
                </p>
                <span class="text-xs text-gray-400">Menu concept</span>
              </div>
            </div>

          </div>

        </div>

      </section>

      <!-- Photography and Videography -->
      <section class="bg-[#F3F6F9] px-6 py-20 md:px-16 md:py-28">

        <div class="mb-12 grid gap-6 md:grid-cols-12 md:items-end">

          <div class="md:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
              02 / Behind the lens
            </p>

            <h2 class="mt-4 text-3xl font-semibold tracking-tight text-[#072D59] md:text-5xl">
              More visual stories<span class="text-[#00A653]">.</span>
            </h2>
          </div>

          <p class="max-w-md text-sm leading-7 text-gray-500 md:col-span-5 md:ml-auto">
            Photography and film projects will be featured here as the original
            LASHUP-FXZ portfolio is added.
          </p>

        </div>

        <div class="grid gap-8 sm:grid-cols-2">

          <!-- Photography -->
          <div class="design-card">

            <div class="preview-image portrait-preview overflow-hidden bg-white">
              <img
                src="https://images.splitshire.com/full/image_70aeb8.jpg"
                alt="Studio portrait of a woman with natural afro hair."
                class="h-full w-full object-cover transition duration-700 hover:scale-[1.02]"
              />
            </div>

            <div class="mt-5 border-b border-gray-200 pb-4">
              <div class="flex items-center justify-between">
                <h3 class="text-xl font-semibold text-[#072D59]">
                  Photography
                </h3>

                <span class="text-[10px] uppercase tracking-widest text-[#00A653]">
                  01
                </span>
              </div>

              <p class="mt-2 text-xs leading-6 text-gray-500">
                Temporary visual reference — original work to come.
              </p>
            </div>

          </div>

          <!-- Videography -->
          <div class="design-card">

            <div class="preview-image overflow-hidden bg-white">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"
                alt="Cinematic road landscape."
                class="h-full w-full object-cover transition duration-700 hover:scale-[1.02]"
              />
            </div>

            <div class="mt-5 border-b border-gray-200 pb-4">
              <div class="flex items-center justify-between">
                <h3 class="text-xl font-semibold text-[#072D59]">
                  Videography
                </h3>

                <span class="text-[10px] uppercase tracking-widest text-[#00A653]">
                  02
                </span>
              </div>

              <p class="mt-2 text-xs leading-6 text-gray-500">
                Temporary visual reference — original work to come.
              </p>
            </div>

          </div>

        </div>

      </section>

      <!-- Portfolio Notice -->
      <section class="px-6 py-14 md:px-16 md:py-20">

        <div class="flex gap-5 border-l-2 border-[#00A653] py-2 pl-6">

          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#072D59]">
              A growing collection
            </p>

            <p class="mt-3 max-w-2xl text-sm leading-7 text-gray-500">
              This portfolio preview combines original LASHUP-FXZ designs with
              temporary visual references. Additional original projects will
              be added as the creative portfolio grows.
            </p>
          </div>

        </div>

      </section>

      <!-- Contact -->
      <section class="bg-[#072D59] px-6 py-20 text-white md:px-16 md:py-28">

        <div class="grid gap-10 md:grid-cols-12 md:items-end">

          <div class="md:col-span-8">

            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
              Have a project in mind?
            </p>

            <h2 class="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Let's bring your ideas to
              <span class="font-serif italic font-normal text-[#00A653]">life.</span>
            </h2>

          </div>

          <div class="md:col-span-4 md:text-right">

            <a
              href="contact.html"
              class="inline-flex items-center gap-4 border-b border-[#00A653] pb-3 text-sm uppercase tracking-widest text-white transition hover:text-[#00A653]"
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
