const dataGlasses = [
    { id: 'g1', src: 'image/g1.jpg', virtualImg: 'image/v1.png', name: 'GUCCI', desc: 'Kính 1' },
    { id: 'g2', src: 'image/g2.jpg', virtualImg: 'image/v2.png', name: 'GUCCI', desc: 'Kính 2' },
    { id: 'g3', src: 'image/g3.jpg', virtualImg: 'image/v3.png', name: 'DIOR', desc: 'Kính 3' },
    { id: 'g4', src: 'image/g4.jpg', virtualImg: 'image/v4.png', name: 'FENDI', desc: 'Kính 4' },
    { id: 'g5', src: 'image/g5.jpg', virtualImg: 'image/v5.png', name: 'PRADA', desc: 'Kính 5' },
    { id: 'g6', src: 'image/g6.jpg', virtualImg: 'image/v6.png', name: 'PRADA', desc: 'Kính 6' },
    { id: 'g7', src: 'image/g7.jpg', virtualImg: 'image/v7.png', name: 'FENDI', desc: 'Kính 7' },
    { id: 'g8', src: 'image/g8.jpg', virtualImg: 'image/v8.png', name: 'GUCCI', desc: 'Kính 8' },
    { id: 'g9', src: 'image/g9.jpg', virtualImg: 'image/v9.png', name: 'DIOR', desc: 'Kính 9' },
];

let hinhKinh = document.getElementById("glass-display");
let thongTin = document.getElementById("glass-info");

let img = document.querySelectorAll(".choice img");

for(let i = 0; i < img.length; i++){

    img[i].addEventListener("click", function(){

        hinhKinh.src = dataGlasses[i].virtualImg;

        hinhKinh.style.display = "block";

        thongTin.innerHTML =
        "<h5>" + dataGlasses[i].name + "</h5>" +
        "<p>" + dataGlasses[i].desc + "</p>";

        thongTin.style.display = "block";

    });

}