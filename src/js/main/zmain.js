(function( $, window, undefined ) {
  // Menu
  var menuBtn = document.getElementById('menu');
  var sidebar = document.getElementById('sidebar');

  function open_menu() {
    $("body").addClass("push-menu-to-right");
    $("#sidebar").addClass("open");
    $(".overlay").addClass("show");
    menuBtn.setAttribute('aria-expanded', 'true');
    sidebar.querySelector('a').focus();
  }

  function close_menu() {
    $("body").removeClass("push-menu-to-right");
    $("#sidebar").removeClass("open");
    $(".overlay").removeClass("show");
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  $("#menu").click(open_menu);
  $("#mask").click(close_menu);

  // Close the menu when keyboard focus moves past it
  sidebar.addEventListener('focusout', function(e) {
    if (e.relatedTarget && !sidebar.contains(e.relatedTarget)) {
      close_menu();
    }
  });

  // Header
  $(window).scroll(function () {
    var top = $(this).scrollTop();
    if (top > 0) {
      $("body").addClass("light");
    }
    else {
      $("body").removeClass("light");
    }
  });

  // Modals

  var $closeBtn = $('.modal .close');
  $closeBtn.on('click', function() {
      $closeBtn.parent().parent().addClass('closed');
  });

  var $exitModal = $('.modal.exit');
  if ($exitModal.length) {
    ouibounce($exitModal[0], {
      aggressive: true,
      callback: function() {
        $exitModal.find('.close').on('click', function() {
          $exitModal.hide();
        });
      }
    });
  }

  // Search
  var bs = {
    close: $(".icon-remove-sign"),
    searchform: $(".search-form"),
    canvas: $("body"),
    dothis: $('.dosearch')
  };

  var searchBtn = document.getElementById('search');

  function open_search() {
    $('.search-wrapper').addClass('active');
    bs.searchform.addClass('active');
    bs.canvas.addClass('search-overlay');
    searchBtn.setAttribute('aria-expanded', 'true');
    bs.searchform.find('input')[0].focus();
    $('.search-field').simpleJekyllSearch();
  }

  function close_search() {
    $('.search-wrapper').removeClass('active');
    bs.searchform.removeClass('active');
    bs.canvas.removeClass('search-overlay');
    searchBtn.setAttribute('aria-expanded', 'false');
  }

  bs.dothis.on('click', open_search);

  bs.close.on('click', function() {
    close_search();
    searchBtn.focus();
  });

  // Close search when keyboard focus moves past it
  bs.searchform[0].addEventListener('focusout', function(e) {
    if (e.relatedTarget && !this.contains(e.relatedTarget)) {
      close_search();
    }
  });

  // Closing search or menu with ESC
  document.addEventListener('keyup', function(e){
      if (e.keyCode != 27) {
          return;
      }
      if ($('.search-overlay').length) {
          close_search();
          searchBtn.focus();
      } else if ($('#sidebar').hasClass('open')) {
          close_menu();
          menuBtn.focus();
      }
  });

  if (document.getElementsByClassName('home').length >=1 ) {
      new AnimOnScroll( document.getElementById( 'grid' ), {
        minDuration : 0.4,
        maxDuration : 0.7,
        viewportFactor : 0.2
      });
  }

  // Init smooth scroll
  smoothScroll.init({
      selectorHeader: '.bar-header', // Selector for fixed headers (must be a valid CSS selector)
      speed: 500, // Integer. How fast to complete the scroll in milliseconds
      updateURL: false // Boolean. Whether or not to update the URL with the anchor hash on scroll
  });

})( Zepto, window );
