function openImage(img){
    document.getElementById("lightbox").style.display = "block";
    document.getElementById("bigImage").src = img.src;
}

function closeImage(){
    document.getElementById("lightbox").style.display = "none";