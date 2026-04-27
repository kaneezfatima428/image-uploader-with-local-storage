var imageinput = document.getElementById("imgInput")
var previewImg = document.getElementById("previewImg")
window.addEventListener("load", function () {
    var savedImage = localStorage.getItem("userImage");
    if (savedImage) {
        previewImg.src = savedImage;
        previewImg.style.display = "block";
    }
});
imageinput.addEventListener("change", function () {
    // console.log("hello")
    var file = imageinput.files[0]

    if (file) {
        var reader = new FileReader()

        reader.onload = function (e) {
            var targetTheImg = e.target.result

            previewImg.src = targetTheImg
            previewImg.style.display = "block"
            localStorage.setItem("userImage", targetTheImg)
        }

    }
    reader.readAsDataURL(file)
})