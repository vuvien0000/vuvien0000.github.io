const dialog = document.getElementById("dialog"); 
const dialog2 = document.getElementById("dialog2"); 
var isplay = 0 ;
function show(id) { 
	deckId = id ;
	document.getElementById('deck-frame').src = `https://castle.xyz/d/${deckId}?embed=true&bg=000000` ;
  dialog.showModal(); 
}
function show2(page) { 
	var site = window.location ;
	game = page ;
	document.getElementById('turbo-frame').src = `${game}` ;
  dialog2.showModal(); 
}
function stop() { 
	document.getElementById('deck-frame').src = '' ;
	document.getElementById('turbo-frame').src = '' ;
}
function reload() {
	const iframe = document.getElementById('deck-frame');
	iframe.src += '';
	const iframe2 = document.getElementById('turbo-frame');
	iframe2.src += '';
}
function rotate() {
	const iframe = document.getElementById('deck-frame');
	iframe.style.rotate = iframe.style.rotate === '-90deg' ? '0deg' : '-90deg';
}
