let siswa =[ 
    {nama:"Rose", nilai:"178 cm"},
     {nama:"Magnolia", nilai:"153 cm"},
      {nama:"Daisy", nilai:"165 cm"},
       {nama:"Jasmine", nilai:"161 cm"},
        {nama:"Violet", nilai:"159 cm"}
    ];

siswa.forEach(function(item,i){
    console.log(item.nama+ " memiliki tinggi " +item.nilai);
    
});


