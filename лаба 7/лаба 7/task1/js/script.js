// Весь код выполняется только после полной загрузки DOM
$(document).ready(function () {

  
  $('.burger').on('click', function () {
    $('#menu').toggleClass('active');
    $(this).toggleClass('active');
  });

  
  $('#menu a').on('click', function () {
    $('#menu').removeClass('active');
    $('.burger').removeClass('active');
  });


  $('#subscribe-form').on('submit', function (event) {

    event.preventDefault();


    $('.subscribe-message').fadeIn(400).delay(2500).fadeOut(400);


    $(this).trigger('reset');
  });

});
