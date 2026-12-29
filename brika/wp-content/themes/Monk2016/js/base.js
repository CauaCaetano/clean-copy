jQuery(document).ready(function($) {
  var $hamburger = $(".hamburger");

  $hamburger.on("click", function() {
    $hamburger.toggleClass("is-active");
  });

  /*
	  	$('.lightbox').modaal({
			type: 'image'
		});
	*/
  $(function() {
    $('a[href*="#"]:not([href="#"])').click(function() {
      if (
        location.pathname.replace(/^\//, "") ==
          this.pathname.replace(/^\//, "") &&
        location.hostname == this.hostname
      ) {
        var target = $(this.hash);
        target = target.length
          ? target
          : $("[name=" + this.hash.slice(1) + "]");
        if (target.length) {
          $("html, body").animate(
            {
              scrollTop: target.offset().top
            },
            1000
          );
          return false;
        }
      }
    });
  });
  if ( $( 'body' ).hasClass( "home" ) ) {
    window.addEventListener("scroll", function(event) {
      var top = this.pageYOffset;

      var layers = document.getElementsByClassName("parallax");
      var layer, speed, yPos;
      for (var i = 0; i < layers.length; i++) {
        layer = layers[i];
        speed = layer.getAttribute("data-speed");
        var yPos = -(top * speed / 100);
        layer.setAttribute(
          "style",
          "transform: translate3d(0px, " + -yPos + "px, 0px)" 
        );
      }
    });

    var str = text.header;

    var spans = "<span>" + str.split(/\s+/).join(" </span><span>") + "</span>";

    $(spans)
      .hide()
      .appendTo($(".header-text h1"))
      .each(function(i) {
        $(this)
          .delay(250 * i)
          .fadeIn();
      });
  }

  $(".gform_wrapper").on("submit", "form", function() {
    $("[type=submit]", this) // Select the form's submit button
      .val("Sending...") // Change the value of the submit button. Change text to whatever you like.
      //.prop("disabled", true); // Not really necessary but will prevent the user from clicking the button again while the form is submitting.
  });
});
