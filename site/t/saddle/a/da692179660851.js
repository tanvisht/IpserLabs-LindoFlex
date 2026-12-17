$('.tabs a').on('click', function (e) {
  e.preventDefault();
  var $tabitem = $($(this).attr('href'));
  $('.section-slider__block.active').removeClass('active');
  $('.tabs a.active').removeClass('active');
  $('.slider-section__block.active').removeClass('active');
  $tabitem.addClass('active');
  $(this).addClass('active');
});
