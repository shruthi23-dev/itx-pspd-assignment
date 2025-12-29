$(document).ready(function () {

    /* =========================
       MOBILE MENU TOGGLE
    ========================= */
    $('.menu-toggle').on('click', function () {
        $('.main-navigation').slideToggle();
    });

    /* =========================
       SUBMENU TOGGLE (MOBILE)
    ========================= */
    $('.has-submenu > a').on('click', function (e) {

        // Only for mobile screens
        if ($(window).width() <= 768) {
            e.preventDefault();

            $(this)
                .next('.submenu')
                .slideToggle()
                .parent()
                .siblings()
                .find('.submenu')
                .slideUp();
        }
    });

    /* =========================
       RESET MENU ON RESIZE
    ========================= */
    $(window).on('resize', function () {
        if ($(window).width() > 768) {
            $('.main-navigation').removeAttr('style');
            $('.submenu').removeAttr('style');
        }
    });

});
let currentSlide = 0;
const slides = $('.hero-slide');
const dots = $('.hero-dots .dot');
const totalSlides = slides.length;

function showSlide(index) {
    slides.removeClass('active');
    dots.removeClass('active');

    slides.eq(index).addClass('active');
    dots.eq(index).addClass('active');
}
setInterval(function () {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}, 4000);

dots.on('click', function () {
    currentSlide = $(this).data('slide');
    showSlide(currentSlide);
});




//glance
$(function () {
  const slider = $('.glance-slider');
  const dots = $('.g-dot');
  const total = $('.glance-card').length;

  let current = 0;
  let timer = null;

  function isMobile() {
    return window.innerWidth <= 768;
  }

  function goToSlide(index) {
    slider.css('transform', `translateX(-${index * 100}%)`);
    dots.removeClass('active');
    dots.eq(index).addClass('active');
    current = index;
  }

  function startAuto() {
    if (!isMobile()) return;

    timer = setInterval(() => {
      current = (current + 1) % total;
      goToSlide(current);
    }, 3000);
  }

  function stopAuto() {
    clearInterval(timer);
    timer = null;
  }

  dots.on('click', function () {
    if (!isMobile()) return;
    stopAuto();
    goToSlide($(this).data('slide'));
    startAuto();
  });

  if (isMobile()) {
    goToSlide(0);
    startAuto();
  }

  $(window).on('resize', function () {
    stopAuto();

    if (isMobile()) {
      goToSlide(0);
      startAuto();
    } else {
      slider.css('transform', 'none');
      dots.removeClass('active');
      dots.eq(0).addClass('active');
      current = 0;
    }
  });
});






//PRODUCTS ARROW SLIDER
 
$(document).ready(function () {
  const slider = $('.products-slider');
  const cardWidth = $('.product-card').outerWidth(true);

  $('.next').click(function () {
    slider.animate({ scrollLeft: '+=' + cardWidth }, 400);
  });

  $('.prev').click(function () {
    slider.animate({ scrollLeft: '-=' + cardWidth }, 400);
  });
});

// everyday stories
$(document).ready(function () {

  const track = $('.stories-track');
  const cards = $('.story-card');
  const cardWidth = cards.outerWidth(true);
  const totalCards = cards.length;
  const visibleCards = 4; 
  let index = 0;

  function moveSlider() {
    track.css('transform', 'translateX(-' + index * cardWidth + 'px)');
  }

  $('.nav-btn-next').click(function () {
    if ($(window).width() <= 768) return;

    index++;
    if (index > totalCards - visibleCards) {
      index = 0; 
    }
    moveSlider();
  });

  $('.nav-btn-prev').click(function () {
    if ($(window).width() <= 768) return;

    index--;
    if (index < 0) {
      index = totalCards - visibleCards; 
    }
    moveSlider();
  });

});






let lastScroll = 0;

$(window).on('scroll', function () {
    const scrollTop = $(this).scrollTop();

    if (scrollTop > 60 && !$('.header-main').hasClass('is-sticky')) {
        $('.header-main').addClass('is-sticky');
    } 
    if (scrollTop <= 60 && $('.header-main').hasClass('is-sticky')) {
        $('.header-main').removeClass('is-sticky');
    }

    lastScroll = scrollTop;
});

$(document).ready(function () {

  const $track = $('.focus-track');
  const $slides = $('.focus-card');
  const total = $slides.length;

  if (!total) return;

  let index = 0;
  let direction = 1; 
  let slideWidth = $('.focus-grid').width();
  let interval;

  function slide() {
    if (index === total - 1) direction = -1;
    if (index === 0) direction = 1;

    index += direction;

    $track.css({
      transform: `translateX(-${slideWidth * index}px)`
    });
  }

  function startAutoSlide() {
    if ($(window).width() <= 600) {
      interval = setInterval(slide, 3000);
    }
  }

  function stopAutoSlide() {
    clearInterval(interval);
  }

  $(window).on('resize', function () {
    slideWidth = $('.focus-grid').width();
    stopAutoSlide();
    startAutoSlide();
    $track.css('transform', `translateX(-${slideWidth * index}px)`);
  });

  startAutoSlide();
});

  // SUSTAINABLE FUTURE – MOBILE DRAG

$(document).ready(function () {

  if ($(window).width() > 768) return;

  const $container = $('.group-sites .group-layout');

  if (!$container.length) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  $container.on('mousedown touchstart', function (e) {
    isDown = true;
    startX = e.pageX || e.originalEvent.touches[0].pageX;
    scrollLeft = this.scrollLeft;
  });

  $container.on('mouseleave mouseup touchend', function () {
    isDown = false;
  });

  $container.on('mousemove touchmove', function (e) {
    if (!isDown) return;
    e.preventDefault();

    const x = e.pageX || e.originalEvent.touches[0].pageX;
    const walk = startX - x;

    this.scrollLeft = scrollLeft + walk;
  });

});


