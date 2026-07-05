document.getElementById("pdfBtn").addEventListener("click", async () => {

const { jsPDF } = window.jspdf;

const pdf = new jsPDF({
    orientation: "p",
    unit: "mm",
    format: "a4"
});

// =====================
// ÜST BAR
// =====================

pdf.setFillColor(20,20,20);
pdf.rect(0,0,210,30,"F");

pdf.setTextColor(255,255,255);

pdf.setFont("helvetica","bold");
pdf.setFontSize(22);

pdf.text("PRESTIJ OTO EKSPERTIZ",20,18);

pdf.setFontSize(10);

pdf.text("Profesyonel Ekspertiz Raporu",20,25);


// =====================
// VERİLER
// =====================

const plaka = document.getElementById("plaka").value;
const marka = document.getElementById("brand").value;
const model = document.getElementById("model").value;
const km = document.getElementById("km").value;
const aciklama = document.getElementById("aciklama").value;


// =====================
// ARAÇ BİLGİLERİ
// =====================

pdf.setTextColor(20);

pdf.setFillColor(245,245,245);

pdf.roundedRect(12,40,186,55,4,4,"F");

pdf.setFont("helvetica","bold");
pdf.setFontSize(15);

pdf.text("ARAC BILGILERI",20,52);

pdf.setFont("helvetica","normal");
pdf.setFontSize(11);

pdf.text("Plaka : " + plaka,20,68);
pdf.text("Marka : " + marka,20,78);
pdf.text("Model : " + model,110,68);
pdf.text("KM : " + km,110,78);


// =====================
// ŞEMA
// =====================

const svgElement = document.querySelector(".svg-car svg");

if(svgElement){

    const svgData = new XMLSerializer()
    .serializeToString(svgElement);

    const canvas = document.createElement("canvas");

    canvas.width = 500;
    canvas.height = 900;

    const ctx = canvas.getContext("2d");

    const img = new Image();

    img.src =
    "data:image/svg+xml;base64," +
    btoa(unescape(encodeURIComponent(svgData)));

    await new Promise(resolve => {
        img.onload = resolve;
    });

    ctx.drawImage(img,0,0);

    const imageData = canvas.toDataURL("image/png");

    pdf.setFont("helvetica","bold");
    pdf.setFontSize(15);

    pdf.text("ARAC SEMASI",20,112);

    pdf.addImage(imageData,"PNG",20,118,75,135);
}


// =====================
// AÇIKLAMA
// =====================

pdf.setFillColor(245,245,245);

pdf.roundedRect(105,118,85,70,4,4,"F");

pdf.setFont("helvetica","bold");
pdf.setFontSize(14);

pdf.text("EKSPERTIZ NOTLARI",112,132);

pdf.setFont("helvetica","normal");
pdf.setFontSize(10);

const splitText = pdf.splitTextToSize(aciklama,70);

pdf.text(splitText,112,145);


// =====================
// İMZA
// =====================

pdf.line(130,260,185,260);

pdf.setFont("helvetica","bold");
pdf.setFontSize(10);

pdf.text("YETKILI IMZA",145,267);


// =====================
// FOOTER
// =====================

pdf.setFillColor(20,20,20);

pdf.rect(0,285,210,12,"F");

pdf.setTextColor(255,255,255);

pdf.setFontSize(9);

pdf.text("Prestij Oto Ekspertiz",76,292);


// =====================
// KAYDET
// =====================

pdf.save("Prestij-Oto-Ekspertiz-Raporu.pdf");

});