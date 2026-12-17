$('.video-modal__play').on('click', function (e) {
  e.preventDefault();
  $('body').addClass('video-modal__active');
  var $parent = $(this).closest('.video-modal__container');
  var $frame = $parent.find('.video-frame');
  $parent.addClass('active').find('.video-modal__container.active').removeClass('active');
  $($(this).attr('href')).addClass('active');
  $frame.attr('src', $frame.attr('data-src'));
});

$('.video-modal__close').on('click', function (e) {
  e.preventDefault();
  $('body').removeClass('video-modal__active');
  $('.video-frame').attr('src', '');
  $(this).closest('.video-modal__container.active').removeClass('active');
});
