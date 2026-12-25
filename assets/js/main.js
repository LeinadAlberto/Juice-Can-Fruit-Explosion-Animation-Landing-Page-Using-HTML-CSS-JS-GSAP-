/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

/* Hide menu */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

console.log("Hello World");

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}

navLink.forEach(n => n.addEventListener('click', linkAction))


/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () => {
   const header = document.getElementById('header')
   // Add the .scroll-header class if the bottom scroll of the viewport is greater than 50
   this.scrollY >= 50 ? header.classList.add('scroll-header') 
                      : header.classList.remove('scroll-header')
}

window.addEventListener('scroll', scrollHeader)

/*=============== SWIPER & GSAP HOME ===============*/
const swiperHome = new Swiper('.home__swiper', {
    loop: true,
    speed: 700,
    grabCursor: true,
    parallax: true,
    effect: 'fade',
    fadeEffect: {
        crossFade: true,
    },

    navigation: {
        nextEl: '.home__next',
        prevEl: '.home__prev',
    },
})

/* Juice floating */
gsap.to('.home__juice', {
    y: -8,
    duration: 2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
})

/* Juice jump & jelly bounce */
swiperHome.on('slideChangeTransitionStart', () => {
    const juice = swiperHome.slides[swiperHome.activeIndex].querySelector('.home__juice')

    gsap.killTweensOf(juice, 'yPercent,scaleX,scaleY')
    gsap.set(juice, { transformOrigin: '50% 100%' })

    gsap.timeline()
        // Goes up a little higher, slightly stretched
        .fromTo(juice,
            { yPercent: 0, scaleX: 1, scaleY: 1 },
            { yPercent: -24, scaleX: 0.96, scaleY: 1.05, duration: 0.4, ease: 'power2.out' })
        // Comes back down
        .to(juice, { yPercent: 0, scaleX: 1, scaleY: 1, duration: 0.28, ease: 'power2.in' })
        // Lands: subtle squash
        .to(juice, { scaleX: 1.1, scaleY: 0.93, duration: 0.1, ease: 'power1.out' })
        // Second bounce: same as the first one but subtle
        .to(juice, { yPercent: -3, scaleX: 0.98, scaleY: 1.02, duration: 0.2, ease: 'power2.out' })
        .to(juice, { yPercent: 0, scaleX: 1, scaleY: 1, duration: 0.15, ease: 'power2.in' })
        .to(juice, { scaleX: 1.04, scaleY: 0.97, duration: 0.08, ease: 'power1.out' })
        // Jelly: settles with a soft wobble
        .to(juice, { keyframes: { scaleX: [1.02, 0.99, 1], scaleY: [0.98, 1.01, 1] }, duration: 0.4, ease: 'sine.out' })
})

/* Stamps explosion */
swiperHome.on('slideChangeTransitionStart', () =>{
   const slide = swiperHome.slides[swiperHome.activeIndex],
         images = slide.querySelector('.home__images'),
         stamps = slide.querySelectorAll('.home__stamp'),
         slideOut = swiperHome.el.querySelector(`[data-swiper-slide-index="${swiperHome.previousRealIndex}"]`)

   gsap.killTweensOf(stamps, 'x,y,scale,rotation')

   // Leaving stamps: shrink back into the can
   if(slideOut){
      const imagesOut = slideOut.querySelector('.home__images'),
            stampsOut = slideOut.querySelectorAll('.home__stamp')

      gsap.killTweensOf(stampsOut, 'x,y,scale,rotation')

      stampsOut.forEach((stamp, i) =>{
         const x = imagesOut.offsetWidth / 2 - (stamp.offsetLeft + stamp.offsetWidth / 2),
               y = imagesOut.offsetHeight / 2 - (stamp.offsetTop + stamp.offsetHeight / 2)

         gsap.to(stamp, { x: x, y: y, scale: 0, rotation: gsap.utils.random(-90, 90), duration: 0.4, delay: i * 0.04, ease: 'power2.in' })
      })
   }

   stamps.forEach((stamp, i) =>{
      // Distance from the stamp to the center of the can
      const x = images.offsetWidth / 2 - (stamp.offsetLeft + stamp.offsetWidth / 2),
            y = images.offsetHeight / 2 - (stamp.offsetTop + stamp.offsetHeight / 2)

      gsap.fromTo(stamp,
         { x: x, y: y, scale: 0, rotation: gsap.utils.random(-90, 90) },
         { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.8, delay: 0.55 + i * 0.06, ease: 'back.out(1.7)' })
   })
})

/* Stamps floating */
gsap.utils.toArray('.home__stamp').forEach(stamp => {
    gsap.to(stamp, {
        xPercent: gsap.utils.random(-8, 8),
        yPercent: gsap.utils.random(-12, -6),
        duration: gsap.utils.random(2.2, 3.8),
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
    })
})

/* Juice sizes */
const homeSizes = document.querySelectorAll('.home__size'),
      home = document.querySelector('.home')

homeSizes.forEach(button =>{
   button.addEventListener('click', () =>{
      // Active button
      homeSizes.forEach(size => size.classList.remove('active-size'))
      button.classList.add('active-size')

      // Button pop
      gsap.fromTo(button, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })

      // Stop any size animation that is still running
      gsap.killTweensOf(home)

      // Juice jump: jumps, changes its size in the air and squashes a little when it lands
      gsap.timeline()
         // Jump
         .to(home, { '--juice-y': '-40px', duration: 0.25, ease: 'power2.out' })
         // Size change in the air
         .to(home, { '--juice-scale': button.dataset.scale, duration: 0.3, ease: 'power2.inOut' }, 0.05)
         // Falls
         .to(home, { '--juice-y': '0px', duration: 0.2, ease: 'power2.in' }, 0.25)
         // Lands: squash
         .to(home, { '--juice-scale-x': 1.08, '--juice-scale-y': 0.93, duration: 0.1, ease: 'power1.out' }, '>')
         // Back to its shape
         .to(home, { '--juice-scale-x': 1, '--juice-scale-y': 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' }, '>')
   })
})

/*=============== GSAP ANIMATION ===============*/
