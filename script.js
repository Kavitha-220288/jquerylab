$(document).ready(function(){

/* -------------------------
ATTRIBUTE METHODS
--------------------------*/

// Change Image
$("#changeImg").click(function(){
$("#myImage").attr(
"src",
"https://upload.wikimedia.org/wikipedia/commons/1/1a/Bachalpsee_reflection.jpg"
);
});

// Remove Image
$("#removeImg").click(function(){
$("#myImage").removeAttr("src");
});

// Get Input Value
$("#getValue").click(function(){
let value = $("#nameInput").val();
alert("Entered Value: " + value);
});

// Disable Checkbox
$("#disableCheck").click(function(){
$("#checkBox").prop("disabled", true);
});

// Enable Checkbox
$("#enableCheck").click(function(){
$("#checkBox").prop("disabled", false);
});


/* -------------------------
SELECTOR DEMO
--------------------------*/

$("#basicBtn").click(function(){
$("p").css("color","blue");
$("#para1").css("background","lightgreen");
$(".box").css("border","2px solid red");
});


/* -------------------------
EVENT HANDLING
--------------------------*/

$("#clickBtn").click(function(){
alert("Button Clicked");
});

$("#dblBtn").dblclick(function(){
alert("Double Clicked");
});

$("#hoverBox").mouseenter(function(){
$(this).css("background","yellow");
});

$("#hoverBox").mouseleave(function(){
$(this).css("background","lightgray");
});


/* -------------------------
STYLE MANIPULATION
--------------------------*/

$("#colorBtn").click(function(){
$("#text").css("color","red");
});

$("#addClassBtn").click(function(){
$("#text").addClass("highlight");
});

$("#removeClassBtn").click(function(){
$("#text").removeClass("highlight");
});


/* -------------------------
TRAVERSING
--------------------------*/

$("#parentBtn").click(function(){
$(".active").parent().css("border","2px solid red");
});


/* -------------------------
EFFECTS
--------------------------*/

$("#hideBtn").click(function(){
$("#box").hide();
});

$("#showBtn").click(function(){
$("#box").show();
});

$("#fadeBtn").click(function(){
$("#box").fadeToggle();
});

$("#slideBtn").click(function(){
$("#box").slideToggle();
});

$("#animateBtn").click(function(){
$("#box").animate({
left:"250px",
opacity:0.5,
height:"150px",
width:"150px"
});
});

});