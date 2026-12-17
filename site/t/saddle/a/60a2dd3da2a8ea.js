$('.accounts__navigation--menu--active').on('click', function () {
  $(this).closest('.accounts__navigation--menu').toggleClass('active');
  $('body').toggleClass('accounts__navigation--menu--show');
});
