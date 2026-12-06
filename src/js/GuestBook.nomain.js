!function() {
	var tab = document.getElementsByClassName('x-tabs')[0].getElementsByClassName('x-tab')[1];
	tab.classList.add('x-tab-active');


	var pars = document.getElementsByClassName('gbentry');
	for(par in pars) {
		var tempRef = pars[par].getElementsByTagName('span')[0];
		var temp = tempRef.innerHTML;
		var newDate = new Date(temp * 1000).toGMTString();
		tempRef.innerHTML = newDate;
	};
}();
