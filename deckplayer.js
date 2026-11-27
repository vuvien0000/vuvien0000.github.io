const dialog = document.getElementById("dialog"); 
var isplay = 0 ;
function show(id) { 
	deckId = id ;
	document.getElementById('deck-frame').src = `https://castle.xyz/d/${deckId}?embed=true&bg=000000` ;
  dialog.showModal(); 
}
function stop() { 
	document.getElementById('deck-frame').src = '' ;
}
function reload() {
	const iframe = document.getElementById('deck-frame');
	iframe.src += '';
}
function rotate() {
	const iframe = document.getElementById('deck-frame');
	iframe.style.rotate = iframe.style.rotate === '-90deg' ? '0deg' : '-90deg';
}