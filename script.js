let input= document.getElementById("input")
let cont_img=document.getElementById("cont-img")
let image= document.getElementById("img-src")


function generate(){
     if (input.value.trim() === "") {
        alert("Please enter text or URL");
        return;
    }
    cont_img.classList.add("active");
    image.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+input.value

}