/*
==========================================================
Win Meet
Home Page Controller
==========================================================
*/

import {
    ROOM_CODE_LENGTH,
    ROOM_CHARACTERS
} from "./config.js";


/*
==========================================================
HTML Elements
==========================================================
*/

const displayNameInput =
    document.getElementById("displayName");

const meetingCodeInput =
    document.getElementById("meetingCode");


const createMeetingBtn =
    document.getElementById("createMeetingBtn");


const joinMeetingBtn =
    document.getElementById("joinMeetingBtn");


const statusMessage =
    document.getElementById("statusMessage");



/*
==========================================================
Status
==========================================================
*/

function setStatus(message, color = "#5f6368") {

    statusMessage.textContent = message;

    statusMessage.style.color = color;

}



/*
==========================================================
Generate Room Code
==========================================================
*/

function generateRoomCode() {

    let room = "";

    for (
        let i = 0;
        i < ROOM_CODE_LENGTH;
        i++
    ) {

        room +=
            ROOM_CHARACTERS.charAt(
                Math.floor(
                    Math.random() *
                    ROOM_CHARACTERS.length
                )
            );

    }

    return room;

}



/*
==========================================================
Save Name
==========================================================
*/

function saveName(name) {

    localStorage.setItem(
        "winmeet_name",
        name
    );

}



/*
==========================================================
Load Name
==========================================================
*/

function loadName() {

    const savedName =
        localStorage.getItem(
            "winmeet_name"
        );


    if(savedName){

        displayNameInput.value =
            savedName;

    }

}


loadName();



/*
==========================================================
Create Meeting
==========================================================
*/

createMeetingBtn.onclick = function(){

    const name =
        displayNameInput.value.trim();


    if(name === ""){

        setStatus(
            "Please enter your name.",
            "#EA4335"
        );

        return;

    }


    saveName(name);


    const room =
        generateRoomCode();



    // IMPORTANT:
    // This browser is the host

    localStorage.setItem(
        "winmeet_mode",
        "host"
    );



    window.location.href =
        `room.html?room=${room}&name=${encodeURIComponent(name)}`;

};




/*
==========================================================
Join Meeting
==========================================================
*/

joinMeetingBtn.onclick = function(){

    const name =
        displayNameInput.value.trim();


    const room =
        meetingCodeInput.value
        .trim()
        .toUpperCase();



    if(name === ""){

        setStatus(
            "Please enter your name.",
            "#EA4335"
        );

        return;

    }



    if(room === ""){

        setStatus(
            "Please enter meeting code.",
            "#EA4335"
        );

        return;

    }



    saveName(name);



    // IMPORTANT:
    // This browser is the guest

    localStorage.setItem(
        "winmeet_mode",
        "guest"
    );



    window.location.href =
        `room.html?room=${room}&name=${encodeURIComponent(name)}`;

};




/*
==========================================================
Press Enter to Join
==========================================================
*/

meetingCodeInput.addEventListener(
    "keypress",
    function(event){

        if(event.key === "Enter"){

            joinMeetingBtn.click();

        }

    }
);