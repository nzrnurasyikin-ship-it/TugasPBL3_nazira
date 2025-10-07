
const tentukanKategori = require("./logikaKategori.js");

function tampilkanBiodata(siswa, config) {
     console.log("=== BIODATA SISWA ===");
    siswa.forEach((s) => {
        
const kategori = tentukanKategori(s.tahun);
    
    console.log(`Nama        : ${s.nama}`);
    console.log(`Umur        : ${s.umur}`);
    console.log(`Asal        : ${s.asal}`)
    console.log(`Sekolah     : ${s.sekolah}`);
    console.log(`Tahun Lulus : ${s.tahun}`);
    console.log(`Kategori    : ${kategori}\n`);
    });
    console.log("INFO APLIKASI");
    console.log(`Versi                  : ${config.VERSI}`);
    console.log(`Penanggung Jawab       : ${config.PENANGGUNG_JAWAB}\n`);
     
}
module.exports = tampilkanBiodata;