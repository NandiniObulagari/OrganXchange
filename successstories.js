function openLightbox(videoSrc) {
    const video = document.getElementById("lightbox-video");
    video.src = videoSrc;
    document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
    const video = document.getElementById("lightbox-video");
    video.pause();
    video.src = "";
    document.getElementById("lightbox").style.display = "none";
}

