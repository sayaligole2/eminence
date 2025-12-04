$(function() {
    $("#header").load("header.html");
    $("#footer").load("footer.html");
});


$(document).ready(function() {
  var totalSlides = $('.services-slider .service-slide').length;

  var $slider = $('.services-slider');

  $slider.slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    infinite: true,
    arrows: true,
    nextArrow: $('.services-next'),
    prevArrow: $('.services-prev'),
    dots: false,
    // spacing is controlled by CSS (margin)
  });

  // Update page counter on init and after slide change
  function updatePageCount(currentSlide) {
    $('.page-count').text((currentSlide + 1) + ' / ' + totalSlides);
  }

  // On init
  updatePageCount(0);

  // On slide change
  $slider.on('afterChange', function(event, slick, currentSlide){
    updatePageCount(currentSlide);
  });
});

