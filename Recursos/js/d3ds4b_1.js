var canvas = document.querySelector('canvas');
var ctx = canvas.getContext('2d');
var width = canvas.width;
var height = canvas.height;

var simulation = d3.forceSimulation()
    .velocityDecay(0.5)
    .force("charge", d3.forceManyBody().strength(-360))
    .force("center", d3.forceCenter(width/2,height/2))
    .force("collide",d3.forceCollide(10)
	);

simulation.alpha(1.5);            
simulation.alphaMin(0.001);     
simulation.alphaDecay(0.0228);  
simulation.alphaTarget(0);      

var num = 100;
var nodes = [];
var links = [];