 
  var cantidadRiesgos=10;
  var contadorRiesgos=0;
  var riesgos = [];
  var SubTabla="";

  
  function comparacionPI(probabilidadIn,impactoIn)
  { 
    
         contadorRiesgos=0;
      
         for(var i=0; i<cantidadRiesgos; i++)
           { 
               if(riesgos[i].probabilidad==probabilidadIn && riesgos[i].impacto==impactoIn )
                  {
                      contadorRiesgos=contadorRiesgos+1;
                     
                    
                   }else{}
    
            }
            return contadorRiesgos;
           
            
         
  
  }
  
  function deleteRow(probabilidadIn,impactoIn) {
      document.getElementById("tablaMatriz001").style.display = "none";
  
      var tbl = document.getElementById("contenedorMatriz001");
      if(tbl) tbl.parentNode.removeChild(tbl);
      createRow(probabilidadIn,impactoIn);
        
  }
  function createRow(probabilidadIn,impactoIn) {
      var newDiv = document.createElement("div"); 
      newDiv.setAttribute("id", "contenedorMatriz001");
      var button = document.createElement('button');
      button.setAttribute("id", "botonMatriz001");
      button.innerHTML = 'X';
      button.onclick = function(){
          document.getElementById("tablaMatriz001").style.display = "block";
          document.getElementById("contenedorMatriz001").style.display = "none";
    };
      
      newDiv.appendChild(button);
      var x = document.createElement("TABLE");    
      x.setAttribute("id", "SubTablaMatriz001");
      x.setAttribute('class', 'element-animationSubTabla001');
      newDiv.appendChild(x); 
      
      document.body.appendChild(newDiv);
  
         var y = document.createElement("TR");
      y.setAttribute("id", "myT");
      document.getElementById("SubTablaMatriz001").appendChild(y);
  
      var z = document.createElement("TD");
      var t = document.createTextNode("ID");
      z.appendChild(t);
      document.getElementById("myT").appendChild(z);
  
      var z = document.createElement("TD");
      var t = document.createTextNode("NOMBRE");
      z.appendChild(t);
      document.getElementById("myT").appendChild(z);
  
          var z = document.createElement("TD");
      var t = document.createTextNode("PROBABILIDAD");
      z.appendChild(t);
      document.getElementById("myT").appendChild(z);
  
          var z = document.createElement("TD");
      var t = document.createTextNode("IMPACTO");
      z.appendChild(t);
      document.getElementById("myT").appendChild(z);
  
  for(var i=0; i<cantidadRiesgos; i++){
  
      if(riesgos[i].probabilidad==probabilidadIn && riesgos[i].impacto==impactoIn){
      var y = document.createElement("TR");
      y.setAttribute("id", "myTr"+i);
      document.getElementById("SubTablaMatriz001").appendChild(y);
  
      var z = document.createElement("TD");
      var t = document.createTextNode(""+riesgos[i].id);
      z.appendChild(t);
      document.getElementById("myTr"+i).appendChild(z);
  
      a=document.createElement("A");
      a.setAttribute('href',riesgos[i].HexaIdAbs+".htm");
      a.appendChild(document.createTextNode(riesgos[i].nombre));

      var td = document.createElement("TD");
      td.appendChild(a);
      document.getElementById("myTr"+i).appendChild(td);


     
          var z = document.createElement("TD");
      var t = document.createTextNode(""+riesgos[i].probabilidad);
      z.appendChild(t);
      document.getElementById("myTr"+i).appendChild(z);
  
          var z = document.createElement("TD");
      var t = document.createTextNode(""+riesgos[i].impacto);
      z.appendChild(t);
      document.getElementById("myTr"+i).appendChild(z);
  }
  }
    
  }
  
  function HomologacionImpacto(impactoIn)
  { var valor=0;
      if(impactoIn=="Insignificante")
      {
            valor=1;
      }
      else if(impactoIn=="Menor"){
        valor=2;
      }
      else if(impactoIn=="Mayor"){
        valor=3;
      }
      else if(impactoIn=="Moderado"){
        valor=4;
      }
      else if(impactoIn=="Catastrofico"){
        valor=5;
      }else{}
return valor;
  }

  function HomologacionProbabilidad(probabilidadIn)
  { var valor=0;
      if(probabilidadIn=="Raro")
      {
            valor=1;
      }
      else if(probabilidadIn=="Imposible"){
        valor=2;
      }
      else if(probabilidadIn=="Posible"){
        valor=3;
      }
      else if(probabilidadIn=="Probable"){
        valor=4;
      }
      else if(probabilidadIn=="Casi Seguro"){
        valor=5;
      }else{}
return valor;
  }

  
  
  function ponerMatriz()
  {
      
  document.write(
      "<section id='tablaMatriz001' class='element-animationTablaMatriz'>"+
      "<h2>MAPA DE CALOR DEL RIESGO </h2>"+
  "<table id='tablaMatriz002' >"+
     "<tr>"+
              " <td  rowspan='6' class='iluminacionMatriz002'>Probabilidad</td>"+
              " <td   class='casillaMatrizPro001'>Casi seguro</td>"+
              " <td ><button  onclick='deleteRow(1,1)' class='naranjaMatriz001'>"+comparacionPI(1,1)+"</button></td>"+
              " <td ><button  onclick='deleteRow(1,2)' class='naranjaMatriz001'>"+comparacionPI(1,2)+"</button></td>"+
              " <td ><button  onclick='deleteRow(1,3)' class='rojoMatriz001'>"+comparacionPI(1,3)+"</button></td>"+
              " <td ><button  onclick='deleteRow(1,4)' class='rojoMatriz001'>"+comparacionPI(1,4)+"</button></td>"+
              " <td ><button  onclick='deleteRow(1,5)' class='rojoMatriz001'>"+comparacionPI(1,5)+"</button></td>"+
              
              
     "</tr>"+    
  
     "<tr>"+
              " <td class='casillaMatrizPro001'>Probable</td>"+
              " <td ><button  onclick='deleteRow(2,1)' class='amarilloMatriz001'>"+comparacionPI(2,1)+"</button></td>"+
              " <td ><button  onclick='deleteRow(2,2)' class='naranjaMatriz001'>"+comparacionPI(2,2)+"</button></td>"+
              " <td ><button  onclick='deleteRow(2,3)' class='naranjaMatriz001'>"+comparacionPI(2,3)+"</button></td>"+
              " <td ><button  onclick='deleteRow(2,4)' class='rojoMatriz001'>"+comparacionPI(2,4)+"</button></td>"+
              " <td ><button  onclick='deleteRow(2,5)' class='rojoMatriz001'>"+comparacionPI(2,5)+"</button></td>"+
             
     "</tr>"+ 
  
     "<tr>"+
              " <td class='casillaMatrizPro001'>Posible</td>"+
              " <td ><button  onclick='deleteRow(3,1)' class='verdeMatriz001'>"+comparacionPI(3,1)+"</button></td>"+
              " <td ><button  onclick='deleteRow(3,2)' class='amarilloMatriz001'>"+comparacionPI(3,2)+"</button></td>"+
              " <td ><button  onclick='deleteRow(3,3)' class='naranjaMatriz001'>"+comparacionPI(3,3)+"</button></td>"+
              " <td ><button  onclick='deleteRow(3,4)' class='rojoMatriz001'>"+comparacionPI(3,4)+"</button></td>"+
              " <td ><button  onclick='deleteRow(3,5)' class='rojoMatriz001'>"+comparacionPI(3,5)+"</button></td>"+
           
     "</tr>"+ 
  
     "<tr>"+
              " <td  class='casillaMatrizPro001'>Improbable</td>"+
              " <td ><button  onclick='deleteRow(4,1)' class='verdeMatriz001'>"+comparacionPI(4,1)+"</button></td>"+
              " <td ><button  onclick='deleteRow(4,2)' class='verdeMatriz001'>"+comparacionPI(4,2)+"</button></td>"+
              " <td ><button  onclick='deleteRow(4,3)' class='amarilloMatriz001'>"+comparacionPI(4,3)+"</button></td>"+
              " <td ><button  onclick='deleteRow(4,4)' class='naranjaMatriz001'>"+comparacionPI(4,4)+"</button></td>"+
              " <td ><button  onclick='deleteRow(4,5)' class='rojoMatriz001'>"+comparacionPI(4,5)+"</button></td>"+
             
     "</tr>"+ 
  
     "<tr>"+
              " <td class='casillaMatrizPro001'>Raro</td>"+
              " <td ><button  onclick='deleteRow(5,1)' class='verdeMatriz001'>"+comparacionPI(5,1)+"</button></td>"+
              " <td ><button  onclick='deleteRow(5,2)' class='verdeMatriz001'>"+comparacionPI(5,2)+"</button></td>"+
              " <td ><button  onclick='deleteRow(5,3)' class='amarilloMatriz001'>"+comparacionPI(5,3)+"</button></td>"+
              " <td ><button  onclick='deleteRow(5,4)' class='naranjaMatriz001'>"+comparacionPI(5,4)+"</button></td>"+
              " <td ><button  onclick='deleteRow(5,5)' class='naranjaMatriz001'>"+comparacionPI(5,5)+"</button></td>"+
         
     "</tr>"+    
     "<tr>"+
          
              " <td></td>"+
              " <td  class='casillaMatrizImp001'>Insignificante</td>"+
              " <td  class='casillaMatrizImp001' >Menor</td>"+
              " <td  class='casillaMatrizImp001'>Moderado</td>"+
              " <td  class='casillaMatrizImp001'>Mayor</td>"+
              " <td  class='casillaMatrizImp001'>Catastrofico</td>"+
  
       
             
     "</tr>"+
  "<tr>"+
          "<td></td>"+
  "<td colspan='6' class='iluminacionMatriz001'> Impacto</td></tr>"+
  "</table>"+
  "</section>"
  );
  
  
     }
      
