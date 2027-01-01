// this was helped by the internet i have to say

const imageFiles = [
  {file: "wp-castledocs.png", credit: "Fanmade thing"},
  {file: "wp-imas.png", credit: "IAMASENIOR"},
  {file: "wp-ladyportent.png", credit: "OC by DarkStygian"},
  {file:"wp-ivanium.png", credit:"Ivanium wallpaper"},
  {file:"wp-noskills.png", credit:"no_skills"},
  {file:"wp-vuvien.png", credit:"vuvien"},
  {file:"wp-generive-logo.png", credit:"Generive blue"},
  {file:"wp-daudix-bd.png", credit:"Daudix birthday"},
  {file:"wp-human-made.png", credit:"Old thing"},
  {file:"wp-dweller-super.png", credit:"Castle dweller"},
  {file:"wp-dweller-max.png", credit:"Castle dweller"},
];

const imageFiles2 = [
  {file: "banner-vuvien2.png", credit: "2yearburstman"},
  {file: "banner-vuvien4.png", credit: "snowleopard.void"},
  {file: "banner-vuvien7.png", credit: ".paperboatman"},
  {file:"banner.png", credit:"pokemantes"},
  {file:"artwork6.png", credit:"_angelfailure."},
  {file:"artwork5.png", credit:"_angelfailure."},
  {file:"artwork4.png", credit:"nooby_3101"},
  {file:"artwork3.png", credit:"_angelfailure."},
  {file:"doodle.png", credit:"parachio"},
  {file:"larp.png", credit:"???"},
  {file:"comm.png", credit:"snowleopard.void"},
  {file:"comm.webp", credit:"xarryberry"},
  {file:"artwork.webp", credit:"_angelfailure."},
  {file:"artwork.png", credit:"_angelfailure."},
  {file:"pfp2.png", credit:"_angelfailure."},
  {file:"pfp1.png", credit:"_angelfailure."},
  {file:"artwork2.webp", credit:"luzerlmao"},
  {file:"artwork2.png", credit:"_angelfailure."},
  {file:"comm2.webp", credit:"_angelfailure."},
  {file:"artwork3.jpg", credit:"nooby_3101"},
]

const imageFiles3 = [
  {file: "banner-vuvien3.png", credit: "_lowggs"},
  {file: "banner-vuvien5.png", credit: "kitzpy"},
  {file:"banner-vuvien6.png", credit:"parachio"},
  {file:"banner-vuvien1.png", credit:"center08alt"},
];

//  {file: "artwork.png", credit: "catgod_"},
//  {file: "artwork.webp", credit: "2yearburstman"},
//  {file:"artwork2.png", credit:"flowliketheguy"},
//  {file:"doodle.jpg", credit:"snowleopard.void"},

function populateGallery(containerId, folderPath, items) {
  const container = document.getElementById(containerId);

  items.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "gallery-item";

    const img = document.createElement("img");
    img.src = folderPath + item.file;
    img.alt = item.file;

    const creditText = document.createElement("p");
    creditText.textContent = item.credit;

    wrapper.appendChild(img);
    wrapper.appendChild(creditText);
    container.appendChild(wrapper);
  });
}

populateGallery("galleryContainer", "https://vuvien.nekoweb.org/images/newicons/", imageFiles);
populateGallery("galleryContainer2", "https://vuvien.nekoweb.org/images/new-gallery/", imageFiles2);
populateGallery("galleryContainer3", "https://vuvien.nekoweb.org/images/new-gallery/", imageFiles3);

const galleryDialog = document.getElementById("galleryOne");
const galleryDialog2 = document.getElementById("galleryTwo");
const galleryDialog3 = document.getElementById("galleryThree");
const galleryDialog4 = document.getElementById("galleryFour");

function galleryOpen() {
  galleryDialog.style.display = "block";
}
function galleryOpen2() {
 galleryDialog2.style.display = "block";
}
function galleryOpen3() {
 galleryDialog3.style.display = "block";
}
function galleryOpen4() {
 galleryDialog4.style.display = "block";
}
function dialogClose() {
galleryDialog.style.display = "none";
galleryDialog2.style.display = "none";
galleryDialog3.style.display = "none";
galleryDialog4.style.display = "none";
}