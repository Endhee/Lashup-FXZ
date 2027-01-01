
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
          <a href="services.html" class="transition hover:text-[#00A653]">Services</a>
          <a href="about.html" class="font-semibold text-[#00A653]">About</a>
          <a href="contact.html" class="transition hover:text-[#00A653]">Contact</a>
        </div>

        <a
          href="contact.html"
          class="hidden bg-[#072D59] px-5 py-3 text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653] md:block"
        >
          Let's Talk
        </a>

        <!-- Mobile Menu Button -->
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
          <a href="services.html" class="mobile-link py-1 transition hover:text-[#00A653]">Services</a>
          <a href="about.html" class="mobile-link py-1 font-semibold text-[#00A653]">About</a>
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

      <!-- 01 / Hero -->
      <section class="relative overflow-hidden px-6 pb-20 pt-24 md:px-16 md:pb-32 md:pt-36">

        <div class="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-8">

          <div class="md:col-span-8">

            <p class="hero-reveal text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
              Behind the vision
            </p>

            <h1 class="hero-reveal reveal-two mt-7 max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#072D59] md:text-7xl lg:text-8xl">
              We see beyond
              <span class="font-serif italic font-normal text-[#00A653]">
                the frame.
              </span>
            </h1>

            <p class="hero-reveal reveal-three mt-8 max-w-xl text-sm leading-8 text-gray-500 md:text-base">
              We are LASHUP-FXZ, a creative multimedia brand driven by
              visual storytelling, thoughtful creativity and the desire
              to turn ideas into compelling experiences.
            </p>

            <a
              href="services.html"
              class="hero-reveal reveal-four mt-10 inline-block border-b border-[#00A653] pb-3 text-xs uppercase tracking-[0.2em] text-[#072D59] transition hover:text-[#00A653]"
            >
              Discover what we do ↗
            </a>

          </div>

          <!-- Animated Camera Lens -->
          <div class="lens-stage relative flex items-center justify-center py-10 md:col-span-4">

            <div class="lens-art" aria-hidden="true">
              <div class="lens-ring lens-ring-one"></div>
              <div class="lens-ring lens-ring-two"></div>
              <div class="lens-ring lens-ring-three"></div>

              <div class="lens-aperture">
                <div class="lens-core"></div>
              </div>
            </div>

          </div>

        </div>

        <div class="mx-auto mt-16 max-w-7xl border-t border-gray-200 pt-6">
          <p class="text-[10px] uppercase tracking-[0.25em] text-gray-400">
            A creative journey built on imagination, intention and execution.
          </p>
        </div>

      </section>


      <!-- 02 / Brand Story -->
      <section class="bg-[#F3F6F9] px-6 py-20 md:px-16 md:py-28">

        <div class="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-24">

          <!-- Story Visual -->
          <div class="service-heading">

            <p class="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
              02 / Our story
            </p>

            <div class="group relative aspect-[4/5] max-h-[620px] overflow-hidden bg-[#072D59]">

              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85"
                alt="Professional camera representing the creative beginnings of LASHUP-FXZ"
                class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />

              <div class="absolute inset-0 bg-gradient-to-t from-[#061F3D]/90 via-transparent to-transparent"></div>

              <div class="absolute bottom-0 left-0 p-7 md:p-10">

                <span class="mb-4 block h-[2px] w-12 bg-[#00A653]"></span>

                <h2 class="max-w-sm text-4xl font-semibold leading-tight text-white md:text-5xl">
                  How it all
                  <span class="font-serif italic font-normal text-[#00A653]">
                    began.
                  </span>
                </h2>

                <p class="mt-4 text-xs uppercase tracking-[0.2em] text-white/70">
                  A passion. A vision. A creative journey.
                </p>

              </div>

              <div class="absolute right-6 top-6 border border-white/30 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white">
                LASHUP-FXZ
              </div>

            </div>

          </div>

          <!-- Brand Story -->
          <div class="service-motion space-y-7 text-sm leading-8 text-gray-500 md:text-base">

            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#00A653]">
              The story behind the brand
            </p>

            <p>
              LASHUP-FXZ was born out of a passion for motion graphics.
              What began as a genuine interest in bringing visuals to
              life through movement soon became a journey of creative
              discovery.
            </p>

            <p>
              As the founder explored motion graphics, he realised that
              mastering the craft required an understanding of other
              creative disciplines, particularly video editing and
              graphic design.
            </p>

            <p>
              Driven by the desire to learn and create, he continued
              developing his skills, exploring new techniques and taking
              on projects that allowed him to put his knowledge into
              practice.
            </p>

            <p>
              Originally known as LASHUP WORLD, the brand eventually
              evolved into LASHUP-FXZ, reflecting a clearer creative
              direction and a growing vision.
            </p>

            <p>
              What started with a love for motion graphics gradually
              grew into something bigger: a multimedia brand bringing
              different creative disciplines together to transform
              ideas into compelling visual experiences.
            </p>

          </div>

        </div>
      </section>


      <!-- 03 / Meet the Founder -->
      <section class="px-6 py-24 md:px-16 md:py-32">

        <div class="service-heading mx-auto mb-14 max-w-7xl">

          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
            03 / Meet the founder
          </p>

          <h2 class="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-6xl">
            The vision behind
            <span class="font-serif italic font-normal text-[#00A653]">
              the lens.
            </span>
          </h2>

        </div>

        <div class="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-24">

          <!-- Founder Portrait -->
          <div class="service-motion mx-auto w-full max-w-[420px]">

            <div class="aspect-[2/3] overflow-hidden bg-[#F3F6F9]">

              <img
                src="${import.meta.env.BASE_URL}images/IMG-20231009-WA0048.jpg"
                alt="Johnson Abasiama, Founder and Creative Director of LASHUP-FXZ"
                class="h-full w-full object-cover object-center"
                loading="lazy"
              />

            </div>

            <div class="mt-7 border-l-2 border-[#00A653] pl-5">

              <h3 class="text-2xl font-semibold text-[#072D59] md:text-3xl">
                Johnson Abasiama
              </h3>

              <p class="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#00A653]">
                Founder & Creative Director
              </p>

            </div>

          </div>

          <!-- Founder Biography -->
          <div class="service-motion space-y-7 text-sm leading-8 text-gray-500 md:text-base">

            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#00A653]">
              The creative mind
            </p>

            <p>
              At the heart of LASHUP-FXZ is a creative mind driven by
              imagination, purpose and an uncompromising eye for detail.
              Johnson Abasiama believes that every idea has the potential
              to become something meaningful when approached with the
              right vision and creativity.
            </p>

            <p>
              His creativity goes beyond the lens. Through photography
              and videography, he tells stories and captures moments.
              Through graphic design and other creative disciplines,
              he transforms concepts into compelling visual expressions.
            </p>

            <p>
              His approach is rooted in intentional storytelling,
              precision and a commitment to excellence. He pays attention
              to the little things, constantly refining his work to ensure
              that every creative detail contributes to the bigger picture.
            </p>

            <p>
              For Johnson, creativity is not just about what is seen;
              it is about the thought, meaning and vision behind every creation.
            </p>

          </div>

        </div>
      </section>


      <!-- 04 / Brand Philosophy -->
      <section class="bg-[#072D59] px-6 py-24 text-white md:px-16 md:py-32">

        <div class="service-heading mx-auto mb-16 max-w-7xl">

          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
            04 / What drives us
          </p>

          <h2 class="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            More than creating visuals.
            <span class="font-serif italic font-normal text-[#00A653]">
              Creating meaning.
            </span>
          </h2>

        </div>

        <div class="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">

          <div class="service-motion border border-white/15 p-8 transition duration-500 hover:border-[#00A653] md:p-10">

            <p class="text-xs tracking-widest text-[#00A653]">01</p>

            <h3 class="mt-8 text-2xl font-semibold">Creativity</h3>

            <p class="mt-5 text-sm leading-7 text-white/65">
              We approach every idea with curiosity, imagination
              and a willingness to explore new possibilities.
            </p>

          </div>

          <div class="service-motion border border-white/15 p-8 transition duration-500 hover:border-[#00A653] md:p-10">

            <p class="text-xs tracking-widest text-[#00A653]">02</p>

            <h3 class="mt-8 text-2xl font-semibold">Intention</h3>

            <p class="mt-5 text-sm leading-7 text-white/65">
              Every creative decision should serve a purpose.
              We value clarity, thoughtful execution and meaningful storytelling.
            </p>

          </div>

          <div class="service-motion border border-white/15 p-8 transition duration-500 hover:border-[#00A653] md:p-10">

            <p class="text-xs tracking-widest text-[#00A653]">03</p>

            <h3 class="mt-8 text-2xl font-semibold">Excellence</h3>

            <p class="mt-5 text-sm leading-7 text-white/65">
              We believe the details matter. From the first concept
              to the final delivery, we value quality and attention.
            </p>

          </div>

        </div>
      </section>


      <!-- 05 / Our Approach -->
      <section class="px-6 py-24 md:px-16 md:py-32">

        <div class="service-heading mx-auto mb-16 max-w-7xl">

          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
            05 / Our approach
          </p>

          <h2 class="mt-5 text-4xl font-semibold tracking-tight text-[#072D59] md:text-6xl">
            From idea to impact.
          </h2>

          <p class="mt-5 max-w-xl text-sm leading-7 text-gray-500">
            Good creative work takes more than inspiration.
            It takes a thoughtful process and attention at every stage.
          </p>

        </div>

        <div class="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">

          <div class="service-motion border-t border-[#00A653] pt-7">

            <p class="text-xs font-semibold tracking-widest text-[#00A653]">01 / DISCOVER</p>

            <h3 class="mt-5 text-xl font-semibold text-[#072D59]">
              Understand the vision.
            </h3>

            <p class="mt-4 text-sm leading-7 text-gray-500">
              We begin by understanding the idea, objectives
              and story behind each project.
            </p>

          </div>

          <div class="service-motion border-t border-gray-200 pt-7">

            <p class="text-xs font-semibold tracking-widest text-[#00A653]">02 / CREATE</p>

            <h3 class="mt-5 text-xl font-semibold text-[#072D59]">
              Shape the concept.
            </h3>

            <p class="mt-4 text-sm leading-7 text-gray-500">
              We explore creative directions and develop
              a visual approach that fits the vision.
            </p>

          </div>

          <div class="service-motion border-t border-gray-200 pt-7">

            <p class="text-xs font-semibold tracking-widest text-[#00A653]">03 / PRODUCE</p>

            <h3 class="mt-5 text-xl font-semibold text-[#072D59]">
              Bring it to life.
            </h3>

            <p class="mt-4 text-sm leading-7 text-gray-500">
              We turn concepts into visual content through
              creative production and execution.
            </p>

          </div>

          <div class="service-motion border-t border-gray-200 pt-7">

            <p class="text-xs font-semibold tracking-widest text-[#00A653]">04 / DELIVER</p>

            <h3 class="mt-5 text-xl font-semibold text-[#072D59]">
              Refine the details.
            </h3>

            <p class="mt-4 text-sm leading-7 text-gray-500">
              We focus on the finishing touches that bring
              the final creative work together.
            </p>

          </div>

        </div>
      </section>


      <!-- 06 / Closing Statement -->
      <section class="bg-[#F3F6F9] px-6 py-28 text-center md:px-16 md:py-40">

        <p class="service-heading text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
          The LASHUP-FXZ philosophy
        </p>

        <h2 class="service-heading mx-auto mt-8 max-w-5xl text-4xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-7xl">
          Exceptional in Vision.
          <span class="font-serif italic font-normal text-[#00A653]">
            Limitless in Creativity.
          </span>
        </h2>

        <p class="service-heading mx-auto mt-8 max-w-xl text-sm leading-8 text-gray-500">
          Every story deserves a creative perspective.
          Let's make something worth remembering.
        </p>

        <a
          href="contact.html"
          class="service-heading mt-10 inline-block bg-[#072D59] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#00A653]"
        >
          Let's work together ↗
        </a>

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

// Mobile Navigation
const menuToggle = document.querySelector('#menu-toggle')
const mobileMenu = document.querySelector('#mobile-menu')
const menuIcon = document.querySelector('#menu-icon')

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

document.querySelectorAll('.mobile-link').forEach((link) => {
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

// Scroll Reveal Animation
const aboutObserver = new IntersectionObserver((entries, observer) => {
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
  aboutObserver.observe(item)
})
