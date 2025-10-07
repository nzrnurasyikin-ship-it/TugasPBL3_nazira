
const fs =require("fs")

const teks = fs.readFileSync("film.json", "utf-8")
const data =JSON.parse(teks)
//data.push({judul:"Dilan 1990", tahun:2018, genre:"Romantis"})
//fs.writeFileSync("film.json" ,JSON.stringify(data,null,2))

console.log("Daftar film:");

data.forEach(function (n,i){
    console.log(1+i+"."+data[i].judul " ("+data[i].tahun+") - "+data[i].genre);
    
});
