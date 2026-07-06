const sounds = [
    {
        name:"Clap",
        file:"sounds/clap.mp3"
    },
    {
        name:"Bell",
        file:"sounds/bell.mp3"
    },
    {
        name:"Click",
        file:"sounds/click.mp3"
    },
    {
        name:"Drum",
        file:"sounds/drum.mp3"
    },
    {
        name:"Guitar",
        file:"sounds/guitar.mp3"
    },
    {
        name:"Piano",
        file:"sounds/piano.mp3"
    },
    {
        name:"Horn",
        file:"sounds/horn.mp3"
    },
    {
        name:"Laser",
        file:"sounds/laser.mp3"
    },
    {
        name:"Laugh",
        file:"sounds/laugh.mp3"
    },
    {
        name:"Notification",
        file:"sounds/notification.mp3"
    },
    {
        name:"Pop",
        file:"sounds/pop.mp3"
    },
    {
        name:"Whistle",
        file:"sounds/whistle.mp3"
    }
];

const board = document.getElementById("soundBoard");
const volumeSlider = document.getElementById("volume");
const stopAll = document.getElementById("stopAll");

const audioObjects = [];

sounds.forEach(sound=>{

    const audio = new Audio(sound.file);
    audio.volume = 1;

    audioObjects.push(audio);

    const button = document.createElement("button");

    button.className = "sound-btn";

    button.textContent = sound.name;

    button.onclick = ()=>{

        audio.currentTime = 0;
        audio.volume = volumeSlider.value/100;
        audio.play();

    };

    board.appendChild(button);

});

volumeSlider.addEventListener("input",()=>{

    audioObjects.forEach(audio=>{

        audio.volume = volumeSlider.value/100;

    });

});

stopAll.addEventListener("click",()=>{

    audioObjects.forEach(audio=>{

        audio.pause();
        audio.currentTime = 0;

    });

});