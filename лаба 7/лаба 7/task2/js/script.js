// Весь код выполняется только после полной загрузки DOM
$(document).ready(function () {

  // Показ / скрытие мобильного меню по клику на кнопку "бургер"
  $('.burger').on('click', function () {
    $('#menu').toggleClass('active');
    $(this).toggleClass('active');
  });

  // После клика по пункту меню — закрываем мобильное меню
  $('#menu a').on('click', function () {
    $('#menu').removeClass('active');
    $('.burger').removeClass('active');
  });

  // ЗАМЕНИТЕ / ДОПОЛНИТЕ: если в вашем макете есть слайдер, форма или другая
  // интерактивность — пишите код здесь, используя методы jQuery из методички
  // (.fadeIn(), .fadeOut(), .toggleClass(), .animate() и т.д.)

});
