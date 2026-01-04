
// fixed要素の横スクール 
$(function(){
  $(window).on("scroll", function(){
    $("header").css("left", -$(window).scrollLeft());
  });
});


// modal menu
$(function () {
  $('.js-modal-open').each(function () {
    $(this).on('click', function () {
      var target = $(this).data('target');
      var modal = document.getElementById(target);
      $(modal).fadeIn();
      scrollPosition = $(window).scrollTop();
      $('body').addClass('fixed').css({ 'top': -scrollPosition });
      return false;
    });
  });
  $('.close').on('click', function () {
    $('.js-modal').fadeOut();
    $('body').removeClass('fixed').css({ 'top': 0 });
    window.scrollTo(0, scrollPosition);
    return false;
  });
});



// ページトップ
$(function() {
  $(document).ready(function() {
    var pagetop = $('.pagetop');
    $(window).scroll(function () {
      if ($(this).scrollTop() > 500) {
        pagetop.fadeIn();
        // $('header').css('background', 'rgba(255, 255, 255, .7)');
        $('header').addClass('hdActive');
      } else {
        pagetop.fadeOut();
        // $('header').css('background', 'rgba(255, 255, 255, 0)');
        $('header').removeClass('hdActive');
      }
    });
    pagetop.click(function () {
      $('body, html').animate({ scrollTop: 0 }, 500);
      return false;
    });
  });
});

// スムーズスクロール
$(function(){
  $('a[href^="#"]').click(function() {
    // スクロールの速度
    var speed = 800;
    var href= $(this).attr("href");
    var target = $(href == "#" || href == "" ? 'html' : href);
    var position = target.offset().top;
    $('body,html').animate({scrollTop:position}, speed, 'swing');
    return false;
  });
});


// sp hover
$(function(){
  var touch = 'ontouchstart' in document.documentElement
    || navigator.maxTouchPoints > 0
    || navigator.msMaxTouchPoints > 0;

  if (touch) {
    try {
      for (var si in document.styleSheets) {
        var styleSheet = document.styleSheets[si];
        if (!styleSheet.rules) continue;

        for (var ri = styleSheet.rules.length - 1; ri >= 0; ri--) {
          if (!styleSheet.rules[ri].selectorText) continue;

          if (styleSheet.rules[ri].selectorText.match(':hover')) {
            styleSheet.deleteRule(ri);
          }
        }
      }
    } catch (ex) { }
  }
});


// スクロールに応じてコンテンツ表示
// $(function() {
//   $(window).on('load scroll', function() {
//     $(".fadein").each(function() {
//       var elemPos = $(this).offset().top;
//       var scroll = $(window).scrollTop();
//       var windowHeight = $(window).height();
//       if (scroll > elemPos - windowHeight + 100) {
//         $(this).addClass("scrollin");
//       }
//     });
//   });
// });
$(window).on('load scroll', function () {
  var scroll = $(window).scrollTop();
  var windowHeight = $(window).height();
  $(".fadein, .fadeinLeft, .fadeinRight").each(function () {
    var elemPos = $(this).offset().top;
    if (scroll > elemPos - windowHeight + 100) {
      $(this).addClass("scrollin");
    }
  });
  $(".fadeinBounce").each(function () {
    var elemPos = $(this).offset().top;
    if (scroll > elemPos - windowHeight + 100) {
      $(this).addClass("scrollinBounce");
    }
  });
});


// slick
$(function () {
  $('.jsSlick_movie').slick({
    infinite: true,
    autoplay: true,
    slidesToShow: 1,
    centerMode: true,
    centerPadding: '0',
    arrows: false,
    dots: false,
    // prevArrow: '<a class="slick--prev"></a>',
    // nextArrow: '<a class="slick--next"></a>',
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: '10%',
        }
      }
    ]
  });
});