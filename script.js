$(document).ready(function(){

$("#start").click(function(){
$("#box")
.animate({left:"200px"},1000)
.delay(500)
.animate({top:"100px"},1000)
.delay(500)
.animate({left:"0px"},1000)
.animate({top:"0px"},1000);
});

$("#stop").click(function(){
$("#box").stop();
});

$("#finish").click(function(){
$("#box").finish();
});

$("#queue").click(function(){
$("#box").queue(function(next){
$(this).css("background","green");
next();
});

$("#box").queue(function(next){
$(this).css("border","5px solid black");
next();
});
});

$("#dequeue").click(function(){
$("#box").dequeue();
});

$("#clear").click(function(){
$("#box").clearQueue();
});

});