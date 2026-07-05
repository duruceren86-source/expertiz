window.addEventListener("load", () => {
    setTimeout(() => {
        const intro = document.getElementById("introScreen");
        if (intro) intro.remove();
    }, 3000);
});
/* =========================
TARİH
========================= */

function updateDateTime(){
const now = new Date();
document.getElementById("dateTime").value =
now.toLocaleString("tr-TR");
}
updateDateTime();

/* =========================
RENK SİSTEMİ (ŞEMA)
========================= */

const colors = ["#56b947","#ffd43b","#4dabf7","#fa5252","#868e96"];

document.querySelectorAll(".part").forEach(part=>{
let i = 0;

part.addEventListener("click",()=>{
i++;
if(i >= colors.length) i = 0;
part.style.fill = colors[i];
});
});

/* =========================
MARKA MODEL
========================= */

const brand = document.getElementById("brand");
const model = document.getElementById("model");

const models = {
RENAULT:["CLIO","MEGANE"],
TOYOTA:["COROLLA","YARIS"],
VOLKSWAGEN:["GOLF","PASSAT"]
};

brand.addEventListener("change",()=>{
model.innerHTML = "";
if(models[brand.value]){
models[brand.value].forEach(m=>{
const opt = document.createElement("option");
opt.text = m;
model.add(opt);
});
}
});

/* =========================
YIL
========================= */

const yearSelect = document.getElementById("yearSelect");

for(let y = 2026; y >= 1990; y--){
const opt = document.createElement("option");
opt.text = y;
yearSelect.add(opt);
}

/* =========================
PDF SİSTEMİ (FULL PRO)
========================= */

document.getElementById("pdfBtn").addEventListener("click", () => {

const { jsPDF } = window.jspdf;
const pdf = new jsPDF("p","mm","a4");

/* HEADER */
pdf.setFillColor(15,15,15);
pdf.rect(0,0,210,32,"F");

pdf.setTextColor(255);
pdf.setFontSize(18);
pdf.text("PRESTIJ OTO EKSPERTIZ RAPORU",20,20);

/* DATA */
const plaka = document.getElementById("plaka").value || "";
const marka = document.getElementById("brand").value || "";
const modelVal = document.getElementById("model").value || "";
const altModel = document.getElementById("altModel").value || "";
const km = document.getElementById("km").value || "";
const renk = document.getElementById("renk").value || "";
const sasi = document.getElementById("sasi").value || "";
const motor = document.getElementById("motorNo").value || "";
const aciklama = document.getElementById("aciklama").value || "";
const tarih = document.getElementById("dateTime").value || "";

/* BOX 1 */
pdf.setTextColor(0);
pdf.setFillColor(245,245,245);
pdf.roundedRect(10,40,190,55,3,3,"F");

pdf.setFontSize(11);
pdf.text("PLAKA: " + plaka,15,55);
pdf.text("MARKA: " + marka,15,65);
pdf.text("MODEL: " + modelVal,15,75);
pdf.text("ALT MODEL: " + altModel,15,85);

pdf.text("KM: " + km,110,55);
pdf.text("RENK: " + renk,110,65);

/* TECH */
pdf.setFillColor(250,250,250);
pdf.roundedRect(10,100,190,25,3,3,"F");

pdf.text("SASI: " + sasi,15,115);
pdf.text("MOTOR: " + motor,110,115);

/* TITLE */
pdf.setFontSize(13);
pdf.text("ARAC SEMASI VE HASAR ANALIZI",15,140);

/* =========================
SVG ŞEMA (BOZULMADAN)
========================= */

const svg = document.querySelector(".svg-car svg");

function finish(){

/* AÇIKLAMA */
pdf.setFillColor(245,245,245);
pdf.roundedRect(95,150,105,70,3,3,"F");

pdf.setFontSize(11);
pdf.text("ACIKLAMA",100,165);

const split = pdf.splitTextToSize(aciklama,95);
pdf.text(split,100,175);

/* FOOTER */
pdf.setFillColor(15,15,15);
pdf.rect(0,285,210,12,"F");

pdf.setTextColor(255);
pdf.setFontSize(9);
pdf.text("Prestij Oto Ekspertiz",60,292);

pdf.save("ekspertiz-raporu.pdf");
}

/* SVG VARSA EKLE */
if(svg){

const svgData = new XMLSerializer().serializeToString(svg);

const img = new Image();

img.onload = function(){

const canvas = document.createElement("canvas");
canvas.width = 600;
canvas.height = 1000;

const ctx = canvas.getContext("2d");
ctx.drawImage(img,0,0);

const imgData = canvas.toDataURL("image/png");

pdf.addImage(imgData,"PNG",15,150,70,120);

finish();
};

img.src =
"data:image/svg+xml;charset=utf-8," +
encodeURIComponent(svgData);

} else {
finish();
}

});