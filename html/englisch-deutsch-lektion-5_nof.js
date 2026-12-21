// Begin Analytics
$(document).ready( function() {
	$('#Text15Link12').bind('click', function() { pageTracker._trackPageview('/outgoing/www.grammatikdeutsch.de/html/praposition-1.html'); } );
});
// End Analytics

// Begin XHTML adjustment
$(document).ready(function(){
	if (jQuery.browser.msie && jQuery.browser.version.substr(0, 2) == "6.") {
		$(".nof-clearfix").each(function (i) {
			$(this).append("<div style='clear:both'/>");
			$(this).removeClass("nof-clearfix");
		});
	}
});

// End XHTML adjustment

