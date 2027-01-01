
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
          <a href="about.html" class="transition hover:text-[#00A653]">About</a>
          <a href="contact.html" class="font-semibold text-[#00A653]">Contact</a>
        </div>

        <a
          href="#contact-form"
          class="hidden bg-[#072D59] px-5 py-3 text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653] md:block"
        >
          Start a Project
        </a>

        <button
          id="menu-toggle"
          type="button"
          class="flex h-11 w-11 items-center justify-center text-[#072D59] md:hidden"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <svg
            id="menu-icon"
            xmlns="http://www.w3.org/2000/svg"
            class="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

      </div>

      <!-- Mobile Navigation -->
      <div
        id="mobile-menu"
        class="absolute left-0 right-0 top-[88px] z-40 hidden border-t border-gray-100 bg-white px-6 py-6 shadow-lg md:hidden"
      >
        <div class="flex flex-col gap-5 text-sm text-[#072D59]">

          <a href="index.html" class="mobile-link transition hover:text-[#00A653]">Home</a>
          <a href="work.html" class="mobile-link transition hover:text-[#00A653]">Our Work</a>
          <a href="services.html" class="mobile-link transition hover:text-[#00A653]">Services</a>
          <a href="about.html" class="mobile-link transition hover:text-[#00A653]">About</a>
          <a href="contact.html" class="mobile-link font-semibold text-[#00A653]">Contact</a>

          <a
            href="#contact-form"
            class="mobile-link mt-2 bg-[#072D59] px-5 py-3 text-center text-xs uppercase tracking-widest text-white transition hover:bg-[#00A653]"
          >
            Start a Project
          </a>

        </div>
      </div>
    </nav>


    <main>

      <!-- 01 / Contact Hero -->
      <section class="relative overflow-hidden px-6 pb-24 pt-24 md:px-16 md:pb-32 md:pt-36">

        <div class="absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#00A653]/10 blur-[100px]"></div>

        <div class="relative z-10 mx-auto max-w-7xl">

          <p class="contact-reveal text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
            01 / Get in touch
          </p>

          <h1 class="contact-reveal contact-delay-one mt-8 max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#072D59] md:text-7xl lg:text-8xl">
            Have an idea?
            <span class="font-serif italic font-normal text-[#00A653]">Let's create.</span>
          </h1>

          <div class="contact-reveal contact-delay-two mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <p class="max-w-xl text-sm leading-8 text-gray-500 md:text-base">
              Every great project begins with a conversation.
              Tell us what you have in mind, and let's explore
              how we can bring your vision to life.
            </p>

            <a
              href="#contact-form"
              class="w-fit border-b border-[#00A653] pb-3 text-xs uppercase tracking-[0.2em] text-[#072D59] transition hover:text-[#00A653]"
            >
              Tell us about your project ↘
            </a>

          </div>

          <div class="mt-16 border-t border-gray-200 pt-6">
            <p class="text-[10px] uppercase tracking-[0.25em] text-gray-400">
              Photography · Film · Design · Creative Production
            </p>
          </div>

        </div>
      </section>


      <!-- 02 / Contact Form -->
      <section id="contact-form" class="bg-[#F3F6F9] px-6 py-24 md:px-16 md:py-32">

        <div class="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.8fr_1.2fr] md:gap-24">

          <!-- Contact Information -->
          <div class="contact-reveal">

            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#00A653]">
              02 / Let's talk
            </p>

            <h2 class="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-5xl">
              Tell us what
              <span class="font-serif italic font-normal text-[#00A653]">you're thinking.</span>
            </h2>

            <p class="mt-7 max-w-md text-sm leading-8 text-gray-500">
              Whether you have a fully developed brief or just
              the beginning of an idea, we'd love to hear from you.
              Share a few details and we'll take it from there.
            </p>

            <div class="mt-14 border-t border-gray-200 pt-8">

              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Email enquiries
              </p>

              <a
                href="mailto:lashupfx.biz@gmail.com"
                class="mt-4 inline-block break-all text-lg font-semibold text-[#072D59] transition hover:text-[#00A653] md:text-xl"
              >
                lashupfx.biz@gmail.com ↗
              </a>

            </div>

            <div class="mt-12 border-t border-gray-200 pt-8">

              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                What we create
              </p>

              <ul class="mt-5 space-y-3 text-sm text-gray-600">

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Photography
                </li>

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Videography
                </li>

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Post-production
                </li>

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Motion Graphics
                </li>

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Graphic Design
                </li>

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Streaming Services
                </li>

                <li class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#00A653]"></span>
                  Media Consultant
                </li>

              </ul>

            </div>

          </div>


          <!-- Enquiry Form -->
          <div class="contact-reveal contact-delay-one">

            <div class="bg-white p-7 shadow-sm md:p-12">

              <div class="mb-10">

                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#00A653]">
                  Project enquiry
                </p>

                <h3 class="mt-3 text-2xl font-semibold text-[#072D59]">
                  Let's start a conversation.
                </h3>

                <p class="mt-3 text-sm leading-7 text-gray-500">
                  Complete the details below and tell us a little about your project.
                </p>

              </div>

              <form id="project-form" class="space-y-8">

                <div class="grid gap-8 md:grid-cols-2">

                  <div>
                    <label for="name" class="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                      Your name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Full name"
                      required
                      class="w-full border-b border-gray-300 bg-transparent py-4 text-sm text-[#072D59] outline-none transition-colors placeholder:text-gray-400 focus:border-[#00A653]"
                    />
                  </div>

                  <div>
                    <label for="email" class="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                      Email address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      class="w-full border-b border-gray-300 bg-transparent py-4 text-sm text-[#072D59] outline-none transition-colors placeholder:text-gray-400 focus:border-[#00A653]"
                    />
                  </div>

                </div>


                <div class="grid gap-8 md:grid-cols-2">

                  <div>
                    <label for="phone" class="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                      Phone number
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      class="w-full border-b border-gray-300 bg-transparent py-4 text-sm text-[#072D59] outline-none transition-colors placeholder:text-gray-400 focus:border-[#00A653]"
                    />
                  </div>

                  <div>
                    <label for="service" class="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                      Service of interest *
                    </label>

                    <select
                      id="service"
                      name="service"
                      required
                      class="w-full border-b border-gray-300 bg-white py-4 text-sm text-[#072D59] outline-none transition-colors focus:border-[#00A653]"
                    >
                      <option value="" disabled selected>Select a service</option>
                      <option value="Photography">Photography</option>
                      <option value="Videography">Videography</option>
                      <option value="Post-production">Post-production</option>
                      <option value="Motion Graphics">Motion Graphics</option>
                      <option value="Graphic Design">Graphic Design</option>
                      <option value="Streaming Services">Streaming Services</option>
                      <option value="Media Consultant">Media Consultant</option>
                      <option value="Multiple Services">Multiple Services</option>
                      <option value="Other Enquiry">Other Enquiry</option>
                    </select>
                  </div>

                </div>


                <div>
                  <label for="message" class="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                    Tell us about your project *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Share a little about your idea, project or enquiry..."
                    required
                    class="w-full resize-y border-b border-gray-300 bg-transparent py-4 text-sm leading-7 text-[#072D59] outline-none transition-colors placeholder:text-gray-400 focus:border-[#00A653]"
                  ></textarea>
                </div>


                <button
                  type="submit"
                  class="group flex w-full items-center justify-between bg-[#072D59] px-7 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#00A653]"
                >
                  <span>Send your enquiry</span>
                  <span class="text-lg transition-transform duration-300 group-hover:translate-x-2">↗</span>
                </button>

                <p class="text-xs leading-6 text-gray-400">
                  Your enquiry will open in your email application for you
                  to review and send.
                </p>

              </form>

            </div>

          </div>

        </div>
      </section>


      <!-- 03 / Closing CTA -->
      <section class="px-6 py-28 text-center md:px-16 md:py-40">

        <p class="contact-reveal text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
          03 / The next step
        </p>

        <h2 class="contact-reveal contact-delay-one mx-auto mt-8 max-w-5xl text-4xl font-semibold leading-tight tracking-tight text-[#072D59] md:text-7xl">
          Your vision.
          <span class="font-serif italic font-normal text-[#00A653]">
            Our creative perspective.
          </span>
        </h2>

        <p class="contact-reveal contact-delay-two mx-auto mt-8 max-w-xl text-sm leading-8 text-gray-500">
          Let's turn that idea into something worth seeing.
        </p>

        <a
          href="work.html"
          class="contact-reveal contact-delay-three mt-10 inline-block border-b border-[#00A653] pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#072D59] transition hover:text-[#00A653]"
        >
          Explore our work ↗
        </a>

      </section>


      <!-- 04 / Connect With Us -->
      <section class="bg-[#F3F6F9] px-6 py-20 md:px-16 md:py-28">

        <div class="mx-auto max-w-7xl">

          <div class="contact-reveal mb-12 text-center">

            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-[#00A653]">
              04 / Stay connected
            </p>

            <h2 class="mt-5 text-4xl font-semibold text-[#072D59] md:text-5xl">
              Let's connect.
            </h2>

            <p class="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-500">
              Follow our creative journey, explore our work
              and reach out through your preferred platform.
            </p>

          </div>


          <div class="grid gap-5 md:grid-cols-3">

            <!-- Facebook -->
            <a
              href="https://www.facebook.com/abasiama.johnson"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LASHUP-FXZ on Facebook"
              class="contact-reveal group flex items-center gap-5 border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1877F2] md:p-9"
            >

              <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1877F2]/10 transition-colors group-hover:bg-[#1877F2]">

                <svg viewBox="0 0 24 24" class="h-7 w-7 fill-[#1877F2] transition-colors group-hover:fill-white" aria-hidden="true">
                  <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v2.1H7v3.2h2.8V21h3.6z"/>
                </svg>

              </div>

              <div>
                <h3 class="text-lg font-semibold text-[#072D59]">Facebook</h3>
                <p class="mt-1 text-xs text-gray-400">Connect with us</p>
              </div>

              <span class="ml-auto text-xl text-gray-400 transition-all group-hover:translate-x-1 group-hover:text-[#1877F2]">↗</span>

            </a>


            <!-- WhatsApp -->
            <a
              href="https://wa.me/2348137212949"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with LASHUP-FXZ on WhatsApp"
              class="contact-reveal group flex items-center gap-5 border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366] md:p-9"
            >

              <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10 transition-colors group-hover:bg-[#25D366]">

                <svg viewBox="0 0 24 24" class="h-7 w-7 fill-[#25D366] transition-colors group-hover:fill-white" aria-hidden="true">
                  <path d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.3 22l5.32-1.4A9.95 9.95 0 0 0 12.04 21 9.5 9.5 0 0 0 22 11.5 9.7 9.7 0 0 0 12.04 2zm0 17.2a8 8 0 0 1-4.08-1.12l-.3-.18-3.15.83.84-3.06-.2-.32a7.8 7.8 0 1 1 6.89 3.85zm4.39-5.84c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.24 1.04.4 1.4.5.58.18 1.1.16 1.52.1.46-.06 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/>
                </svg>

              </div>

              <div>
                <h3 class="text-lg font-semibold text-[#072D59]">WhatsApp</h3>
                <p class="mt-1 text-xs text-gray-400">Start a conversation</p>
              </div>

              <span class="ml-auto text-xl text-gray-400 transition-all group-hover:translate-x-1 group-hover:text-[#25D366]">↗</span>

            </a>


            <!-- Instagram -->
            <a
              href="https://www.instagram.com/lashup_fx?avpt=MWVteXNhY3R6dDBnbQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LASHUP-FXZ on Instagram"
              class="contact-reveal group flex items-center gap-5 border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#E1306C] md:p-9"
            >

              <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E1306C]/10 transition-colors group-hover:bg-[#E1306C]">

                <svg viewBox="0 0 24 24" class="h-7 w-7 fill-none stroke-[#E1306C] stroke-[1.8] transition-colors group-hover:stroke-white" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" class="fill-[#E1306C] stroke-none group-hover:fill-white"/>
                </svg>

              </div>

              <div>
                <h3 class="text-lg font-semibold text-[#072D59]">Instagram</h3>
                <p class="mt-1 text-xs text-gray-400">@lashup_fx</p>
              </div>

              <span class="ml-auto text-xl text-gray-400 transition-all group-hover:translate-x-1 group-hover:text-[#E1306C]">↗</span>

            </a>

          </div>

        </div>
      </section>

    </main>


    <!-- Footer -->
    <footer class="flex flex-col justify-between gap-6 bg-[#061F3D] px-6 py-8 text-xs text-white/60 md:flex-row md:items-center md:px-16">

      <p>© ${new Date().getFullYear()} LASHUP-FXZ. All rights reserved.</p>

      <div class="flex items-center gap-5">

        <a
          href="https://www.facebook.com/abasiama.johnson"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          class="transition-colors hover:text-[#1877F2]"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v2.1H7v3.2h2.8V21h3.6z"/>
          </svg>
        </a>

        <a
          href="https://wa.me/2348137212949"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          class="transition-colors hover:text-[#25D366]"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.3 22l5.32-1.4A9.95 9.95 0 0 0 12.04 21 9.5 9.5 0 0 0 22 11.5 9.7 9.7 0 0 0 12.04 2zm0 17.2a8 8 0 0 1-4.08-1.12l-.3-.18-3.15.83.84-3.06-.2-.32a7.8 7.8 0 1 1 6.89 3.85z"/>
          </svg>
        </a>

        <a
          href="https://www.instagram.com/lashup_fx?avpt=MWVteXNhY3R6dDBnbQ=="
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          class="transition-colors hover:text-[#E1306C]"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" class="fill-current stroke-none"/>
          </svg>
        </a>

        <a
          href="mailto:lashupfx.biz@gmail.com"
          aria-label="Email"
          class="transition-colors hover:text-[#00A653]"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 6 9-6"/>
          </svg>
        </a>

      </div>

      <p>Exceptional in Vision. Limitless in Creativity.</p>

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

  menuIcon.innerHTML =
    '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />'
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'

  if (isOpen) {
    closeMobileMenu()
  } else {
    mobileMenu.classList.remove('hidden')
    menuToggle.setAttribute('aria-expanded', 'true')
    menuToggle.setAttribute('aria-label', 'Close navigation menu')

    menuIcon.innerHTML =
      '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />'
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


// Contact Form
const projectForm = document.querySelector('#project-form')

projectForm.addEventListener('submit', (event) => {
  event.preventDefault()

  const formData = new FormData(projectForm)

  const name = formData.get('name')
  const email = formData.get('email')
  const phone = formData.get('phone') || 'Not provided'
  const service = formData.get('service')
  const message = formData.get('message')

  const subject = encodeURIComponent(`Project Enquiry - ${service}`)

  const body = encodeURIComponent(
    `Hello LASHUP-FXZ,

I would like to make an enquiry.

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}

Project Details:
${message}

I look forward to hearing from you.

Regards,
${name}`
  )

  window.location.href = `mailto:lashupfx.biz@gmail.com?subject=${subject}&body=${body}`
})


// Scroll Reveal Animation
const contactObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }
  })
}, {
  threshold: 0.12
})

document.querySelectorAll('.contact-reveal').forEach((item) => {
  contactObserver.observe(item)
})
