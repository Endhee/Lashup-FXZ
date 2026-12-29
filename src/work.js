
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-[#171719] text-[#F2EEE6]">

    <!-- Navigation -->
    <nav class="sticky top-0 z-50 flex items-center justify-between bg-[#F7F7F7] px-6 py-4 shadow-md md:px-16">
      <a href="index.html">
        <img src="/images/logo.webp" alt="LASHUP-FXZ" class="h-14 w-auto object-contain" />
      </a>

      <div class="hidden items-center gap-8 text-sm text-[#072D59] md:flex">
        <a href="index.html" class="hover:text-[#00A653]">Home</a>
        <a href="work.html" class="font-semibold text-[#00A653]">Our Work</a>
        <a href="services.html" class="hover:text-[#00A653]">Services</a>
        <a href="about.html" class="hover:text-[#00A653]">About</a>
        <a href="contact.html" class="hover:text-[#00A653]">Contact</a>
      </div>

      <a href="contact.html"
        class="hidden bg-[#072D59] px-5 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#00A653] md:block">
        Let's Talk
      </a>
    </nav>

    <main>

      <!-- Introduction -->
      <section class="px-6 pb-14 pt-20 md:px-16 md:pt-28">
        <p class="text-xs uppercase tracking-[0.3em] text-[#00A653]">
          The creative portfolio
        </p>

        <div class="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 class="text-5xl font-bold leading-tight md:text-7xl">
            Selected <span class="text-[#00A653]">work.</span>
          </h1>

          <p class="max-w-md text-sm leading-7 text-white/50">
            A collection of visual stories, creative concepts and designs
            shaped with intention.
          </p>
        </div>
      </section>

      <!-- Graphic Design -->
      <section class="px-6 pb-20 md:px-16">

        <div class="mb-8 flex items-end justify-between">
          <div>
            <p class="text-xs uppercase tracking-[0.3em] text-[#00A653]">
              01 / Visual communication
            </p>
            <h2 class="mt-3 text-3xl font-bold md:text-4xl">
              Graphic design.
            </h2>
          </div>
          <span class="text-xs text-white/40">3 pieces</span>
        </div>

        <!-- The Glorious Marriage -->
        <div class="mb-12">

          <div class="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 class="text-xl font-semibold">The Glorious Marriage</h3>
              <p class="mt-1 text-sm text-white/45">
                Event promotional design & programme
              </p>
            </div>
            <span class="text-[10px] uppercase tracking-widest text-[#00A653]">
              Event design
            </span>
          </div>

          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div class="design-card">
              <div class="design-image">
                <img src="/images/event-flyer.jpg"
                  alt="The Glorious Marriage couples' dinner event flyer" />
              </div>
              <p class="mt-3 text-sm text-white/60">01 — Event Flyer</p>
            </div>

            <div class="design-card">
              <div class="design-image">
                <img src="/images/event-programme.jpg"
                  alt="The Glorious Marriage couples' dinner event programme" />
              </div>
              <p class="mt-3 text-sm text-white/60">02 — Event Programme</p>
            </div>

          </div>
        </div>

        <!-- Food Menu -->
        <div>

          <div class="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 class="text-xl font-semibold">Food Menu Design</h3>
              <p class="mt-1 text-sm text-white/45">
                Restaurant and food service design
              </p>
            </div>
            <span class="text-[10px] uppercase tracking-widest text-[#00A653]">
              Menu design
            </span>
          </div>

          <div class="grid gap-5 sm:grid-cols-2">
            <div class="design-card">
              <div class="design-image">
                <img
                  src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"
                  alt="Food presentation used as a temporary menu design visual"
                />
                <span class="image-placeholder">Temporary visual</span>
              </div>
              <p class="mt-3 text-sm text-white/60">03 — Food Menu</p>
            </div>
          </div>

        </div>
      </section>

      <!-- Photography and Videography -->
      <section class="bg-[#222225] px-6 py-16 md:px-16">

        <p class="text-xs uppercase tracking-[0.3em] text-[#00A653]">
          02 / Behind the lens
        </p>

        <h2 class="mt-3 text-3xl font-bold md:text-4xl">
          More visual stories.
        </h2>

        <p class="mt-3 max-w-lg text-sm leading-7 text-white/45">
          Photography and film projects will be featured here as the original
          LASHUP-FXZ portfolio is added.
        </p>

        <div class="mt-8 grid gap-5 sm:grid-cols-2">

          <!-- Photography -->
          <div class="design-card">
            <div class="preview-image portrait-preview">
              <img
                src="https://images.splitshire.com/full/image_70aeb8.jpg"
                alt="Studio portrait of a woman with natural afro hair."
              />
            </div>

            <h3 class="mt-3 font-semibold">Photography</h3>
            <p class="mt-1 text-xs text-white/40">
              Temporary visual reference — original work to come
            </p>
          </div>

          <!-- Videography -->
          <div class="design-card">
            <div class="preview-image">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"
                alt="Cinematic road landscape."
              />
            </div>

            <h3 class="mt-3 font-semibold">Videography</h3>
            <p class="mt-1 text-xs text-white/40">
              Temporary visual reference — original work to come
            </p>
          </div>

        </div>
      </section>

      <!-- Portfolio Notice -->
      <section class="px-6 py-12 md:px-16">
        <p class="border-l-2 border-[#00A653] py-2 pl-5 text-xs leading-6 text-white/40">
          This portfolio preview combines original LASHUP-FXZ designs with
          temporary visual references. Additional original projects will be added.
        </p>
      </section>

      <!-- Contact -->
      <section class="bg-[#00A653] px-6 py-20 text-[#171719] md:px-16">
        <p class="text-xs uppercase tracking-[0.3em]">
          Have a project in mind?
        </p>

        <h2 class="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Let's bring your ideas to life.
        </h2>

        <a href="contact.html"
          class="mt-8 inline-block border-b border-[#171719] pb-2 text-sm uppercase tracking-widest">
          Start a conversation ↗
        </a>
      </section>

    </main>

    <!-- Footer -->
    <footer class="flex flex-col justify-between gap-3 bg-[#171719] px-6 py-7 text-xs text-white/40 md:flex-row md:px-16">
      <p>© ${new Date().getFullYear()} LASHUP-FXZ. All rights reserved.</p>
      <p>Beyond the ordinary. Beyond the frame.</p>
    </footer>

  </div>
`
