// Begin Actions
function F_doLoaded() {
	document.main = new F_cMain();
	document.objectModel = new Object();
	F_OM('Layout','LayoutLYR', 'doc', '', new Array());
	F_OM('Tabelle5' , 'Tabelle5LYR', 'lyr', 'Layout',null,'',0);
 
	F_OM('sh' , 'shLYR', 'txt', 'Layout',null,'',0);
 	F_OM('brand' , 'brandLYR', 'txt', 'Layout',null,'',0);
 	F_OM('sachsA' , 'sachsALYR', 'txt', 'Layout',null,'',0);
 	F_OM('be' , 'beLYR', 'txt', 'Layout',null,'',0);
 	F_OM('sachs' , 'sachsLYR', 'txt', 'Layout',null,'',0);
 	F_OM('th' , 'thLYR', 'txt', 'Layout',null,'',0);
 	F_OM('ba' , 'baLYR', 'txt', 'Layout',null,'',0);
 	F_OM('mv' , 'mvLYR', 'txt', 'Layout',null,'',0);
 	F_OM('ha' , 'haLYR', 'txt', 'Layout',null,'',0);
 	F_OM('Br' , 'BrLYR', 'txt', 'Layout',null,'',0);
 	F_OM('Ni' , 'NiLYR', 'txt', 'Layout',null,'',0);
 	F_OM('nw' , 'nwLYR', 'txt', 'Layout',null,'',0);
 	F_OM('he' , 'heLYR', 'txt', 'Layout',null,'',0);
 	F_OM('sa' , 'saLYR', 'txt', 'Layout',null,'',0);
 	F_OM('bw' , 'bwLYR', 'txt', 'Layout',null,'',0);
 	F_OM('rp' , 'rpLYR', 'txt', 'Layout',null,'',0);
 	F_OM('Uebung' , 'UebungLYR', 'img', 'Layout',new Array(
	'Clicked','sh','Hide','',0,
	'Clicked','brand','Hide','',0,
	'Clicked','sachsA','Hide','',0,
	'Clicked','be','Hide','',0,
	'Clicked','sachs','Hide','',0,
	'Clicked','th','Hide','',0,
	'Clicked','mv','Hide','',0,
	'Clicked','ba','Hide','',0,
	'Clicked','mv','Hide','',0,
	'Clicked','ha','Hide','',0,
	'Clicked','Br','Hide','',0,
	'Clicked','Ni','Hide','',0,
	'Clicked','nw','Hide','',0,
	'Clicked','sa','Hide','',0,
	'Clicked','bw','Hide','',0,
	'Clicked','rp','Hide','',0,
	'Clicked','he','Hide','',0,
	'Clicked','Start','Show','',0),'',0);
 	F_OM('Start' , 'StartLYR', 'img', 'Layout',new Array(
	'Clicked','ExternerHTMLCode4','Show','',0),'',0);
 	F_OM('ExternerHTMLCode4' , 'ExternerHTMLCode4LYR', 'lyr', 'Layout',null,'',0);
 	F_pageLoaded('Layout');
}
 
$(document).ready( function() {
F_onLoaded();
	$('#UebungA').bind('click', function(__e) { return (F_e('Uebung', F_CL, __e)); } );
	$('#StartA').bind('click', function(__e) { return (F_e('Start', F_CL, __e)); } );
});
// End Actions

// Begin Analytics
$(document).ready( function() {
	$('#Text11Link1').bind('click', function() { pageTracker._trackPageview('/outgoing/www.grammatikdeutsch.de'); } );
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

