(function($) {

  var SliceSlider = {

    settings: {
      delta: 0,
      currentSlideIndex: 0,
      scrollThreshold: 40,
      slides: null,
      numSlides: 0,
      navPrev: null,
      navNext: null
    },

    init: function() {
      var s = this.settings;
      s.slides = $('.slide');
      s.numSlides = s.slides.length;
      s.navPrev = $('.js-prev');
      s.navNext = $('.js-next');
      this.bindEvents();
    },

    bindEvents: function(){
      var s = this.settings;

      s.slides.on('DOMMouseScroll mousewheel', SliceSlider.handleScroll);
      s.navPrev.on('click', SliceSlider.prevSlide);
      s.navNext.on('click', SliceSlider.nextSlide);

      $(document).keyup(function(e) {
        if (e.which === 37 || e.which === 38) SliceSlider.prevSlide();
        if (e.which === 39 || e.which === 40) SliceSlider.nextSlide();
      });
    },

    handleScroll: function(e){
      var s = SliceSlider.settings;
      if (e.originalEvent.detail < 0 || e.originalEvent.wheelDelta > 0) {
        s.delta--;
        if (Math.abs(s.delta) >= s.scrollThreshold) {
          SliceSlider.prevSlide();
        }
      } else {
        s.delta++;
        if (s.delta >= s.scrollThreshold) {
          SliceSlider.nextSlide();
        }
      }
      return false; // Prevent page scroll
    },

    showSlide: function(){
      var s = this.settings;
      s.delta = 0;

      if ($('body').hasClass('is-sliding')) return;

      s.slides.each(function(i, slide) {
        $(slide).toggleClass('is-active', (i === s.currentSlideIndex));
        $(slide).toggleClass('is-prev', (i === s.currentSlideIndex - 1));
        $(slide).toggleClass('is-next', (i === s.currentSlideIndex + 1));
      });

      $('body').addClass('is-sliding');
      setTimeout(function(){
        $('body').removeClass('is-sliding');
      }, 1000);
    },

    prevSlide: function(){
      var s = SliceSlider.settings;
      if (s.currentSlideIndex <= 0) {
        s.currentSlideIndex = s.numSlides - 1;
      } else {
        s.currentSlideIndex--;
      }
      SliceSlider.showSlide();
    },

    nextSlide: function(){
      var s = SliceSlider.settings;
      s.currentSlideIndex++;
      if (s.currentSlideIndex >= s.numSlides) {
        s.currentSlideIndex = 0;
      }
      SliceSlider.showSlide();
    }

  };

  SliceSlider.init();

})(jQuery);
