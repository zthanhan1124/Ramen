$(document).ready(function(){
  $('.lesson1').slick({
    slidesToShow: 1,
    slidesToScroll:1,
    autoplay:true,
    autoplaySpeed: 1000,
    infinite: true,
    arrows: false,
  });
});

$(document).ready(function(){
  $('.bottom').slick({
    slidesToShow: 6,
    slidesToScroll:1,
    autoplay:true,
    autoplaySpeed: 2000,
    infinite: true,
    arrows: true,
    dots:true,
    prevArrow:"<button type='button' class='slick-prev pull-left'><i class='fa-solid fa-arrow-left' aria-hidden='true'></i></button>",
    nextArrow:"<button type='button' class='slick-next pull-right'><i class='fa-solid fa-arrow-right' aria-hidden='true'></i></button>",
  });
});

