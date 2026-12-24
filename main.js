const keys= document.querySelectorAll(".key");
keys.forEach(key => {
    key.addEventListener("click",function(){
        const audio = document.querySelector(`audio[data-key="${this.dataset.key}"]`);
         if(!audio) return;
    audio.currentTime =0;
    audio.play();
    });
});