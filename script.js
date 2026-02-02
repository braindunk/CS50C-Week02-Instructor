
// code that sits outside any function { } block, which the browser performs immediately when loading the file

let mytext = "JS did this from a variable's value!";

var mynumber = 10.5;

mynumber = mynumber * 2.5; // multiply with *
mynumber = mynumber / 3; // divide with /
mynumber = mynumber + 100; // add + or subtract -

const myflag = false;

// show a dialog box only if the value in myflag is true
if (myflag) {
  window.alert(mynumber);
}

document.getElementById("element1").innerHTML = mytext;


function moveUp() {
  // tell the browser to find the html element in the current page that has the id attribute of "element1"
  // save the element into a named javascript variable, so I can refer to it later in some more code
  var myelement = document.getElementById("element1");
  console.log(myelement);
  // set the css top property of the element from javascript
  myelement.style.top = "400px";
  myelement.style.transform = "rotate(99deg)";
}