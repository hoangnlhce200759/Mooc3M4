/*Name this external file gallery.js*/

function upDate(previewPic){
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById('image').innerHTML = previewPic.alt;
    console.log("Hover:", previewPic.src, previewPic.alt);
}

function unDo(){
    document.getElementById('image').style.backgroundImage = "url('')";
    document.getElementById('image').innerHTML = "Hover over an image below to display here.";
    console.log("Undo to original");
}

function addTabIndex(){
    console.log("Page loaded → adding tabindex");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Tabindex added for image " + (i+1));
    }
}
