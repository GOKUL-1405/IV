(function(){
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu){
    navToggle.addEventListener('click', ()=>{
      navMenu.classList.toggle('show');
    });
    // Close menu when clicking a link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', ()=>{
        navMenu.classList.remove('show');
      });
    });
  }

  // Header shadow on scroll
  const mainHeader = document.getElementById('mainHeader');
  if (mainHeader){
    const onScroll = () => {
      if (window.scrollY > 10){
        mainHeader.style.boxShadow = '0 4px 16px rgba(0,0,0,.15)';
      } else {
        mainHeader.style.boxShadow = '0 2px 8px rgba(0,0,0,.08)';
      }
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  // Enquiry Modal
  const modal = document.getElementById('enquiryModal');
  const openModalBtn = document.getElementById('openEnquiryModal');
  const closeModalBtn = document.getElementById('closeModal');
  
  if (openModalBtn && modal){
    openModalBtn.addEventListener('click', ()=>{
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    });
  }
  
  if (closeModalBtn && modal){
    closeModalBtn.addEventListener('click', ()=>{
      modal.classList.remove('show');
      document.body.style.overflow = '';
    });
  }
  
  // Close modal when clicking outside
  if (modal){
    modal.addEventListener('click', (e)=>{
      if (e.target === modal){
        modal.classList.remove('show');
        document.body.style.overflow = '';
      }
    });
  }
  
  // Handle form submission
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm){
    enquiryForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const captchaInput = enquiryForm.querySelector('input[name="captcha"]');
      if (captchaInput && captchaInput.value === '7'){
        alert('Thank you! Your enquiry has been submitted successfully.');
        enquiryForm.reset();
        modal.classList.remove('show');
        document.body.style.overflow = '';
      } else {
        alert('Incorrect captcha answer. Please try again.');
        captchaInput.focus();
      }
    });
  }

  // Carousel slideshow
  const carousel = document.querySelector('.hero-carousel');
  if (carousel){
    const slides = [
      {
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600',
        script: 'adventurous',
        title: 'travel, worldclass',
        subtitle: 'The real voyage of discovery consists not in seeking new landscapes, but in having new eyes. Discover it with<br>DUDU IV HUB, the No.1 travel brand in South India'
      },
      {
        image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600',
        script: 'explore',
        title: 'discover, paradise',
        subtitle: 'Create memories that last a lifetime with our expertly curated travel experiences across the globe'
      },
      {
        image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600',
        script: 'journey',
        title: 'experience, luxury',
        subtitle: 'Premium travel packages designed for those who seek the extraordinary and unforgettable'
      }
    ];
    
    let currentSlide = 0;
    const carouselSlide = carousel.querySelector('.carousel-slide');
    const heroScript = carousel.querySelector('.hero-script');
    const heroTitle = carousel.querySelector('.hero-title');
    const heroSubtitle = carousel.querySelector('.hero-subtitle');
    
    function updateSlide(index){
      const slide = slides[index];
      carouselSlide.style.backgroundImage = `url('${slide.image}')`;
      heroScript.textContent = slide.script;
      heroTitle.textContent = slide.title;
      heroSubtitle.innerHTML = slide.subtitle;
    }
    
    function nextSlide(){
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlide(currentSlide);
    }
    
    function prevSlide(){
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlide(currentSlide);
    }
    
    // Auto-slide every 5 seconds
    setInterval(nextSlide, 5000);
    
    // Manual controls
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    if (carouselPrev) carouselPrev.addEventListener('click', prevSlide);
    if (carouselNext) carouselNext.addEventListener('click', nextSlide);
    
    // Initialize first slide
    updateSlide(0);
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '#enquire'){
        const target = document.querySelector(href);
        if (target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
        }
      }
    });
  });
})();
