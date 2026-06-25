/* Javascript */
jQuery(document).ready(function(){
var menuToggleOpen = jQuery(".menu-toggle");
var menuToggleClose = jQuery(".close-wrapper .close");
menuToggleOpen.on("click", function (e) {
	e.preventDefault();
  jQuery('.element-aside-burgermenu').addClass('active');
});
menuToggleClose.on("click", function (e) {
	e.preventDefault();
  jQuery('.element-aside-burgermenu').removeClass('active');
});
	
	(function() {
 
	  window.inputNumber = function(el) {

		var min = el.attr('min') || false;
		var max = el.attr('max') || false;

		var els = {};

		els.dec = el.prev();
		els.inc = el.next();

		el.each(function() {
		  init(jQuery(this));
		});

		function init(el) {

		  els.dec.on('click', decrement);
		  els.inc.on('click', increment);

		  function decrement() {
			var value = el[0].value;
			value--;
			if(!min || value >= min) {
			  el[0].value = value;
			}
		  }

		  function increment() {
			var value = el[0].value;
			value++;
			if(!max || value <= max) {
			  el[0].value = value++;
			}
		  }
		}
	  }
	})();

    inputNumber(jQuery('#event1'));
	inputNumber(jQuery('#event2'));
	inputNumber(jQuery('#event3'));
	

        jQuery(".arrow-btn a").click(function(event){
			event.preventDefault();
            let column = jQuery(this).parents(".elementor-element-populated"); // Get the current column
			let d_column = jQuery(this).parents(".d_column"); // Get the current column

            d_column.addClass("hide_column"); // Hide/show d_column
            column.find(".hover_column").addClass("hover-block"); // Show/hide hover_column
        });
	
	jQuery(".close-btn a").click(function(event){
			event.preventDefault();
		console.log("btn clicked");
            let column = jQuery(this).parents(".elementor-element-populated"); // Get the current column
			let hover_column = jQuery(this).parents(".hover_column"); // Get the current column
            
			column.find(".d_column").removeClass("hide_column");
            hover_column.removeClass("hover-block"); // Show/hide hover_column
        });
	
});

jQuery(document).ready(function(){	
	jQuery('.slider-section > .elementor-container ').slick({
     dots: true,
	  arrows: true,
	  infinite: true,
	  autoplay: true,
    autoplaySpeed: 5000,
	  slidesToShow: 3,
	  slidesToScroll: 1,
	  responsive: [
		{
		  breakpoint: 1199,
		  settings: {
			slidesToShow: 2,
			slidesToScroll: 1,
		  }
		},
		{
		  breakpoint: 600,
		  settings: {
			slidesToShow: 1,
			slidesToScroll: 1
		  }
		}
		// You can unslick at a given breakpoint now by adding:
		// settings: "unslick"
		// instead of a settings object
	  ]
	});
});


jQuery(document).ready(function(){
  jQuery('.impact-slider > .elementor-container ').slick({
     dots: true,
	  arrows: true,
	  infinite: true,
	  autoplay: true,
    autoplaySpeed: 5000,
	  slidesToShow: 2,
	  slidesToScroll: 1,
	  responsive: [
		{
		  breakpoint: 1199,
		  settings: {
			slidesToShow: 2,
			slidesToScroll: 1,
		  }
		},
		{
		  breakpoint: 600,
		  settings: {
			slidesToShow: 1,
			slidesToScroll: 1
		  }
		}
		// You can unslick at a given breakpoint now by adding:
		// settings: "unslick"
		// instead of a settings object
	  ]
	});
});


jQuery('.main-column').hover(function(){
  jQuery(this).addClass("selected", 3000);
}, function(){
  jQuery(this).removeClass("selected", 3000);
});

jQuery('.appeal-section .elementor-top-column').hover(function(){
  jQuery(this).addClass("selected", 3000);
}, function(){
  jQuery(this).removeClass("selected", 3000);
});

jQuery('.report_blox').hover(function(){
  jQuery(this).addClass("selected", 3000);
}, function(){
  jQuery(this).removeClass("selected", 3000);
});




jQuery(document).ready(function ($) {
  jQuery('.slick-center-half > .e-con-inner').slick({
	  dots: true,
	  arrows: true,
	  autoplay: true,
	  autoplaySpeed: 5000,
	  slidesToScroll: 1,
		centerMode: true,
		centerPadding: '15%',
		slidesToShow: 1,
		infinite: true,
		arrows: true,
		responsive: [
		{
			breakpoint: 768,
			settings: {
			centerPadding: '10%'
			}
		}
	]
  });
});




jQuery(window).on('elementor/frontend/init', function () {

    const initForceCenter = () => {

        jQuery('.force-center-carousel .swiper').each(function () {

            const swiperEl = this;

            // Wait until Elementor initializes Swiper
            if (!swiperEl.swiper) return;

            // Destroy Elementor's swiper
            swiperEl.swiper.destroy(true, true);

            // Re-init with center mode
            new Swiper(swiperEl, {
                slidesPerView: 3,
                spaceBetween: 20,
                loop: true,
                centeredSlides: true,
                speed: 600,
                grabCursor: true,

                breakpoints: {
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 3 }
                },

                on: {
                    init() {
                        setOpacity(this);
                    },
                    slideChangeTransitionEnd() {
                        setOpacity(this);
                    }
                }
            });
        });
    };

    const setOpacity = (swiper) => {
        swiper.slides.forEach(slide => {
            slide.style.opacity = '0.7';
            slide.style.transition = 'opacity 0.4s ease';
        });

        swiper.slides[swiper.activeIndex].style.opacity = '1';
    };

    elementorFrontend.hooks.addAction(
        'frontend/element_ready/image-carousel.default',
        initForceCenter
    );
});
