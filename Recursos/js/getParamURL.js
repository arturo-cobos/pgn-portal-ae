	function getParameterByName(name) {\n
  	  name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");\n
  	  var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),\n
  	  results = regex.exec(location.search);\n
  	  return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));\n
	}\n