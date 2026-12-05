document.getElementById("menuTap768uht6_01").addEventListener("click", function(){linkPregunta("menuTap768uht6_01","menuTap768uht6_02","tapTap768uht6_01","tapTap768uht6_02")});
document.getElementById("menuTap768uht6_02").addEventListener("click", function(){linkPregunta("menuTap768uht6_02","menuTap768uht6_01","tapTap768uht6_02","tapTap768uht6_01")});


function linkPregunta(animacion01,normal01,visible01,ocultar01) {

         
    var visible = document.getElementById(animacion01);
    var oculto = document.getElementById(normal01);

    visible.classList.add("contenedorTap768uht6Activo"); 
    oculto.classList.remove("contenedorTap768uht6Activo");
 
    var tapContenedor01 = document.getElementById(visible01);
    var tapContenedor02 = document.getElementById(ocultar01);

    tapContenedor01.classList.add("contenedorTap768uht6Desactivo");
    tapContenedor02.classList.remove("contenedorTap768uht6Desactivo");

    

     
  }