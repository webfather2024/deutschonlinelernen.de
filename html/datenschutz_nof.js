// Begin Analytics
$(document).ready( function() {
	$('#Text43Link2').bind('click', function() { pageTracker._trackPageview('/outgoing/www.intersoft-consulting.de'); } );
	$('#Text43Link3').bind('click', function() { pageTracker._trackPageview('/outgoing/https://www.google.com/analytics/terms/de.html'); } );
	$('#Text43Link4').bind('click', function() { pageTracker._trackPageview('/outgoing/https://policies.google.com'); } );
	$('#Text43Link5').bind('click', function() { pageTracker._trackPageview('/outgoing/https://dsgvo-gesetz.de'); } );
	$('#Text43Link6').bind('click', function() { pageTracker._trackPageview('/outgoing/https://www.privacyshield.gov/participant?id=a2zt000000001L5AA'); } );
	$('#Text43Link7').bind('click', function() { pageTracker._trackPageview('/outgoing/https://tools.google.com/dlpage/gaoptout?hl=de'); } );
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

