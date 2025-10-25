$(document).ready(function() {
  let currentIndex = 0;
  const slides = $('.slides img');
  const total = slides.length;

  function showSlide(index) {
    slides.removeClass('active').fadeOut(600);
    slides.eq(index).addClass('active').fadeIn(600);
  }

  $('.next').click(function() {
    currentIndex = (currentIndex + 1) % total;
    showSlide(currentIndex);
  });

  $('.prev').click(function() {
    currentIndex = (currentIndex - 1 + total) % total;
    showSlide(currentIndex);
  });

  // Auto-play every 3 seconds
  setInterval(function() {
    $('.next').click();
  }, 3000);
});
