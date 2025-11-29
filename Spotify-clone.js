// xmlns="http://www.w3.org/2000/svg"

document.querySelectorAll(".cardcontainer").forEach(contain_Card => {

    let left_Scroll = contain_Card.querySelector(".scroll-left")
    let right_Scroll = contain_Card.querySelector(".scroll-right")

    left_Scroll.addEventListener("click", () => {
        contain_Card.scrollBy({ left: -800, behavior: "smooth" })
    });

    right_Scroll.addEventListener("click", () => {
        contain_Card.scrollBy({ left: 800, behavior: "smooth" })
    });
});



function SongTime(sec) {
    let Time_duration = String(Math.trunc(sec / 60)).padStart("2", "0")

    let Sec_duration = Math.trunc(sec % 60).toString().padStart("2", "0")

    // console.log(Sec_duration, Math.trunc(sec % 60).toString().padStart("2", "0"));

    // let currentmins = Math.trunc(currentSec / 60).toString().padStart("2", "0")
    // let currentSecs = Math.trunc(currentSec % 60).toString().padStart("2", "0")


    // console.log(`${currentmins}:${currentSecs}`);
    // return (`${currentmins}:${currentSecs} \\ ${Time_duration}:${Sec_duration}`);
    return (`${Time_duration}:${Sec_duration}`);

}


let CurrentSong = new Audio()
async function getSongs(folder) {
    let s = await fetch(`http://127.0.0.1:3000/Songs/${folder}/`)
    let response = await s.text()
    // console.log(response);
    let div = document.createElement("div")
    div.innerHTML = response
    let as = div.getElementsByTagName("a")
    let Songs = []
    for (let i = 0; i < as.length; i++) {
        const a = as[i].href;
        // console.log(a);
        if (a.endsWith(".mp3")) {
            // console.log(a);
            Songs.push(a)
        }
    }
    return Songs
}


let PlaybyBar = document.querySelector("#PlaybyBar")

function OnOff(url) {
    document.querySelectorAll(".
        ").forEach((btn) => {
        if (btn.dataset.url === url && !CurrentSong.paused) {
            btn.src = "assets/pause.svg";
        } else {
            btn.src = "assets/PlayPause.svg";
        }
    });

    // ✅ Update Playbar separately
    if (!CurrentSong.paused) {
        PlaybyBar.src = "assets/pause.svg";
    } else {
        PlaybyBar.src = "assets/PlayPause.svg";
    }
}


let folder = 'All'
// document.querySelectorAll(".card").forEach((card) => {

//     card.addEventListener("click", () => {

//         // const playlist = e.currentTarget
//         folder = card.dataset.folder
//         console.log(folder);
//         document.querySelector(".SongsList").innerHTML = ""
//         main(folder)

//     })
// })
// a.array.forEach(element => {

// });

async function main(folder) {

    // await to get songs
    let Songs = await getSongs(folder)
    // console.log(Songs);



    for (const song of Songs) {
        let title = extractCleanTitle(song)
        AddSongs(`${title.split("-3")[0].split(" J")[0]}`, `This is best song`, song);
    }

    // Event Delegation for both title and play button
    document.querySelector(".SongsList").addEventListener("click", (e) => {
        if (e.target.matches(".Playbtn") || e.target.matches("h4")) {
            let url = e.target.dataset.url;
            PlayMusic(url);
            OnOff(url);

        }
    });

    // Array.from(document.querySelector(".SongsList").getElementsByTagName("h4")).forEach(e => {
    //     let url = e.dataset.url
    //     console.log(url);
    //     e.addEventListener("click", () => {
    //         PlayMusic(url);
    //     });
    // });
    // document.querySelectorAll(".Playbtn").forEach((e) => {
    //     let url = e.dataset.url
    //     console.log(url);
    //     e.addEventListener("click", () => {
    //     PlayMusic(url);
    // })
    // });


    // audio.addEventListener("loadeddata", () => {
    //     let duration = audio.duration
    //     console.log(audio.duration);
    // })
}
main(folder)



PlaybyBar.addEventListener("click", () => {
    if (CurrentSong.src !== "") {
        if (CurrentSong.paused) {
            CurrentSong.play()
            // PlaybyBar.src = "assets/pause.svg"
        } else {
            CurrentSong.pause()
            // PlaybyBar.src = "assets/PlayPause.svg"
        }
        OnOff(CurrentSong.src)
    }
    else {
        // alert('Please select music to play');

        // console.log(document.querySelectorAll(".Playbtn")[0]);
        let element = document.querySelectorAll(".Playbtn")[0]
        let url = element.dataset.url
        // console.log(url);

        PlayMusic(url);
        OnOff(CurrentSong.src)

    }
})
PlaybyBar.addEventListener("keydown", (e) => {
    if (e.key === " ") {
        e.preventDefault();
        PlaybyBar.click();
    }
})

document.querySelector("#Skipforward").addEventListener("click", () => {
    let allSongs = Array.from(document.querySelectorAll(".Playbtn"))
    let currentIndex = allSongs.findIndex(btn => btn.dataset.url === CurrentSong.src)
    // console.log(currentIndex);

    if (currentIndex < (allSongs.length - 1)) {

        let Forurl = allSongs[currentIndex + 1].dataset.url
        PlayMusic(Forurl)
        OnOff(Forurl)

    } else {
        let Forurl = allSongs[0].dataset.url
        PlayMusic(Forurl)
        OnOff(Forurl)
    }
})


document.querySelector("#Skipbackward").addEventListener("click", () => {
    let allSongs = Array.from(document.querySelectorAll(".Playbtn"))
    let currentIndex = allSongs.findIndex(btn => btn.dataset.url === CurrentSong.src)
    // console.log(currentIndex);

    if (currentIndex > 0) {

        let Prevurl = allSongs[currentIndex - 1].dataset.url
        PlayMusic(Prevurl)
        OnOff(Prevurl)

    } else {
        CurrentSong.currentTime = 0
        CurrentSong.play()
        OnOff(CurrentSong.src)
    }
})

setInterval(() => {
    if (CurrentSong.ended) {
        OnOff(CurrentSong.src)
        document.querySelector(".Circle").style.left = `0%`
    }

}, 0);

function extractCleanTitle(song) {
    const decoded = decodeURIComponent(song);
    const filename = decoded.split(/[/\\]+/).pop().replace(/\.[^/.]+$/, "");
    return filename.replace(/^\[.*?\]\s*/, "").replace(/-\d+k$/i, "").trim();
}

// let CurrentSong = new Audio();
function PlayMusic(track) {
    // If the same track is clicked → toggle play/pause
    if (CurrentSong.src === track) {
        if (CurrentSong.paused) {
            CurrentSong.play();

        } else {
            CurrentSong.pause();

        }
    }
    // If a new track is clicked → stop current and play new
    else {
        CurrentSong.pause();
        CurrentSong = new Audio(track);
        CurrentSong.play();

    }

    CurrentSong.addEventListener("timeupdate", () => {

        let title = extractCleanTitle(track)

        document.querySelector(".CurrentSong").innerHTML =
            `${title.split("-3")[0].split(" J")[0]}`


        document.querySelector(".Seekbar").addEventListener("click", (e) => {
            // console.log(e.offsetX / 896 * 100);
            document.querySelector(".Circle").style.left = (e.offsetX / 896 * 100) + `%`

            CurrentSong.currentTime = ((e.offsetX / 896 * 100) * CurrentSong.duration) / 100

        })

        document.querySelector(".Songtime").innerHTML = `${SongTime(CurrentSong.currentTime)} \\ ${SongTime(CurrentSong.duration)}`

        document.querySelector(".Circle").style.left = ((CurrentSong.currentTime * 100) / CurrentSong.duration) + `%`

    })

}

function AddSongs(title, desc, url) {
    let SongsList = document.querySelector(".SongsList")

    SongsList.innerHTML += `
        <div class="Song flex">
            <img class="Songbanner" src="assets/ab67616d00001e027b5fd77735d2fa9cc7e982df.jpeg" alt="SongImage">
            <div class="SongInfo flex">
                <h4 data-url="${url}">${title}</h4>
                <p>${desc}</p>
            </div>
            <img class="ImgScale Playbtn" data-url="${url}" src="assets/PlayPause.svg" alt="play">
        </div>`
}

document.querySelector(".hemburger").addEventListener("click", () => {
    let leftbox = document.querySelector(".leftbox")

    if (leftbox.style.left === "0px") {
        document.querySelector(".Menu").src = 'assets/hemburger.png.png'
        leftbox.style.left = "-400px";
        document.querySelector(".SpotifyPlaylists").style.opacity = 1;
        document.querySelector(".SongBar").style.opacity = 1;
        // leftbox.style.opacity = 1;

    } else {
        document.querySelector(".Menu").src = 'assets/Cross.svg'
        leftbox.style.left = "0px";
        document.querySelector(".SpotifyPlaylists").style.opacity = 0.3;
        document.querySelector(".SongBar").style.opacity = 0.3;
        // leftbox.style.opacity = 1;
    }
})

document.querySelector("#volume").addEventListener("change", (e) => {
    // console.log(e.target.value);
    CurrentSong.volume = (e.target.value) / 100
    if (CurrentSong.volume == 0) {

        document.querySelector(".volSvg").src = "assets/mute.svg"
    } else {

        document.querySelector(".volSvg").src = "assets/volume.svg"
    }
    // console.log(CurrentSong.volume = (e.target.value) / 100);

})
document.querySelector(".volSvg").addEventListener("click", (e) => {
    console.log('yes');
    if (CurrentSong.volume > 0) {
        CurrentSong.volume = 0
        document.querySelector("#volume").value = 0
        document.querySelector(".volSvg").src = "assets/mute.svg"

    } else {
        CurrentSong.volume = 1
        document.querySelector("#volume").value = 100
        document.querySelector(".volSvg").src = "assets/volume.svg"

    }
})

async function Playlists() {
    let a = await fetch(`http://127.0.0.1:3000/Songs/`)
    let res = await a.text()
    let div = document.createElement("div")
    div.innerHTML = res
    All_folder = div.getElementsByTagName("a")
    // console.log(All_folder);
    for (let i = 1; i < All_folder.length; i++) {
        const Folder_name = All_folder[i].innerText.replace("/", "");

        let b = await fetch(`http://127.0.0.1:3000/Songs/${Folder_name}/info.json`)
        let response = await b.json()
        console.log(Folder_name);
        Addplaylists(Folder_name, response.title, response.description, response.src)

    }

}
Playlists()



function Addplaylists(Folder_name, title, description, src) {
    let cardcontainer = document.querySelector(".cardcontainer");

    let card = document.createElement("div");
    card.className = "card flex";
    card.dataset.folder = Folder_name;

    card.innerHTML = `
        <div class="play"><img src="assets/playbutton.svg"></div>
        <img src="${src}">
        <div} class="cardtext">
            <h3>${title}</h3>
            <p>${description}</p>
        </div>`;

    // ✅ Add click listener here
    card.addEventListener("click", () => {
        console.log("Clicked:", Folder_name);
        document.querySelector(".SongsList").innerHTML = "";
        main(Folder_name);
    });

    cardcontainer.appendChild(card);
}
