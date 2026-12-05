

    document.getElementById("pregunta949599_01TD").addEventListener("click", function(){linkPregunta("pregunta949599_01OT","../recursos/videos/ingresoAplicacionHOPEX.mp4")});
    document.getElementById("pregunta949599_02TD").addEventListener("click", function(){linkPregunta("pregunta949599_02OT","../recursos/videos/InspeccionPortalEstaticoSura.mp4")});
    document.getElementById("pregunta949599_03TD").addEventListener("click", function(){linkPregunta("pregunta949599_03OT","../recursos/videos/aplicacionesPorFiliales.mp4")});
    document.getElementById("pregunta949599_04TD").addEventListener("click", function(){linkPregunta("pregunta949599_04OT","../recursos/videos/mejoaraElindicador.mp4")});
    document.getElementById("pregunta949599_05TD").addEventListener("click", function(){linkPregunta("pregunta949599_05OT","../recursos/videos/indicadorDeAvanceFilial.mp4")});
    
    

    function linkPregunta(preguntaID,rutaVideo) {

      
      document.getElementById("videofdf34Poner").src=rutaVideo;    
      var pregunta=document.getElementById(preguntaID).value;
      document.getElementById("preguntafdf34Poner").innerHTML=pregunta
      
      var visible = document.getElementById("contenedorConVideofdf34");
      visible.classList.remove("contenedorConVideofdf34Oculto"); 
        visible.classList.add("contenedorConVideofdf34Visible");

      var oculto = document.getElementById("contenedorSoloPreguntas949599O");
      oculto.classList.remove("contenedorSoloPreguntas949599OVisible");
      oculto.classList.add("contenedorSoloPreguntas949599Oculto");

      

       
    }

    document.getElementById("areaPreguntasfdf34").addEventListener("click",recargarPagina);
    function recargarPagina()
    { 
      
      var visible = document.getElementById("contenedorConVideofdf34");
      visible.classList.add("contenedorConVideofdf34Oculto"); 
        visible.classList.remove("contenedorConVideofdf34Visible");

      var oculto = document.getElementById("contenedorSoloPreguntas949599O");
      oculto.classList.add("contenedorSoloPreguntas949599OVisible");
      oculto.classList.remove("contenedorSoloPreguntas949599Oculto");

    }
    

