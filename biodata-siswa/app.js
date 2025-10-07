const  {VERSI, PENANGGUNG_JAWAB} =require("./config/aplikasi");

const siswa = require("./data/siswa");

const tampilkanBiodata = require("./logic/tampilkanBiodata");

tampilkanBiodata(siswa, {VERSI, PENANGGUNG_JAWAB});
