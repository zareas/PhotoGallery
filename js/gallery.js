
/* Name this external file gallery.js */

// Function for mouseover and keyboard focus
function upDate(previewPic) {

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";

    document.getElementById("image").textContent =
        previewPic.alt;
}


// Function for mouseleave and keyboard blur
function unDo() {

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").textContent =
        "Hover over an image below to display here.";
}


// Window onload event
window.onload = function() {

    addTabindex();

};


// Function to add tabindex automatically
function addTabindex() {

    console.log("Page loaded successfully");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

    }

}
