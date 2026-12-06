!function() {
	var tab = document.getElementsByClassName('x-tabs')[0].getElementsByClassName('x-tab')[0];
	tab.classList.add('x-tab-active');


	var pars = document.getElementsByClassName('item');
//	for(par in pars) {
	for (var par = 0; par < pars.length; par++) {
		var tempRef = pars[par].getElementsByTagName('img')[0];
		tempRef.src = tempRef.src;
		tempRef.onerror = function() {
			//tempRef.src = '/Res/thumb.png';
			this.setAttribute("src", "/Res/thumb.png");
			//print(tempRef, par, pars);
			this.onerror = void(0);
		}
	};
}();
