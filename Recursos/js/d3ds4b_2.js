

simulation.nodes(nodes).on("tick", ticked);

simulation.force("link", 
  d3.forceLink()
    .links(links)
    .id(function(d) { return d.id; })
    .distance(120)
);

d3.select(canvas)
  .call(d3.drag().container(canvas)
      .subject( getClosestNode )
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end",dragended)


);

var count = 1;
function ticked() {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "black";
    count++;

    ctx.lineWidth = 2;
    ctx.strokeStyle = "black";
    ctx.beginPath();
    links.forEach(function(link){
      ctx.moveTo(link.source.x, link.source.y);
      ctx.lineTo(link.target.x, link.target.y);
    });
    ctx.stroke();

    ctx.lineWidth = 1;
    ctx.strokeStyle = "black";

    nodes.forEach(function(node){
		
	  ctx.fillStyle = node.color;
	  ctx.fillText(node.text1,node.x+15,node.y);
	  ctx.fillText(node.text2,node.x+15,node.y+15);
      ctx.beginPath();
      
	  var img = document.createElement("img"); 
      img.setAttribute("src", node.icon);
	  img.setAttribute("id", node.id);
	  
	  //tipo de forma
	  //ctx.arc(node.x,node.y,20,0,2*Math.PI);
	  //ctx.rect(node.x,node.y,25,20);
	  ctx.drawImage(img,node.x-35,node.y-25,50,50); 
	  
	  
      ctx.fill();
      ctx.stroke();
	  
		
	  
    });
}


function getClosestNode(){
  return simulation.find(d3.event.x, d3.event.y);
}

function dragstarted() {
  if (!d3.event.active) simulation.alphaTarget(0.3).restart();
  d3.event.subject.fx = d3.event.subject.x;
  d3.event.subject.fy = d3.event.subject.y;
}

function dragged() {
  d3.event.subject.fx = d3.event.x;
  d3.event.subject.fy = d3.event.y;
}


var VselectedElement;
function dragended() {
//alert("Hello! I am an alert box!!");
  if (!d3.event.active) simulation.alphaTarget(0);
  d3.event.subject.fx = null;
  d3.event.subject.fy = null;
  
  var txt;
  VselectedElement = document.getElementById('selectedElement');
	VselectedElement.style.position = "absolute";
	VselectedElement.style.top = 10; //d3.event.y; //or whatever 
	VselectedElement.style.left = 10; //d3.event.x; // or whatever
	VselectedElement.style.display = 'block';
	VselectedElement.setAttribute('linkSelectedElement', d3.event.subject.hlink );
	VselectedElement.setAttribute('idSelectedElement', d3.event.subject.id );
  
    document.getElementById('ds4b_tipoObjeto').innerHTML =  d3.event.subject.text1;
  	document.getElementById('ds4b_nombreObjeto').innerHTML =  d3.event.subject.text2;
	document.getElementById('ds4b_descripcionObjeto').innerHTML =  d3.event.subject.textDesc;
  
}

document.getElementById('openselectedElement').addEventListener('click', function (e) {
location.href = VselectedElement.getAttribute('linkSelectedElement');
});

/*document.getElementById('canvas').addEventListener('mousewheel', function (e) {
	ctx.clearRect(0, 0, width, height);
   if (e.deltaY < 0) {
        console.log('Scroll up');
		ctx.scale(2, 2);
    }
    else {
        console.log('Scroll down');
		ctx.scale(0.5 , 0.5 );
    } 
});*/
	


