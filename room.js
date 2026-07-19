/*
==========================================================
Win Meet
Room Controller
Phase 2.1

Features:
- Create Meeting
- Join Meeting
- Real Microphone Toggle
- Chat UI
- Leave Meeting
==========================================================
*/


import {
    createRoom,
    joinRoom,
    toggleMicrophone
} from "./webrtc.js";



/*
==========================================================
URL Data
==========================================================
*/


const params =
    new URLSearchParams(
        window.location.search
    );


const roomID =
    params.get("room");


const userName =
    params.get("name") || "Guest";



/*
==========================================================
HTML Elements
==========================================================
*/


const roomCode =
    document.getElementById(
        "roomCode"
    );


const participantCount =
    document.getElementById(
        "participantCount"
    );


const leaveButton =
    document.getElementById(
        "leaveButton"
    );


const micButton =
    document.getElementById(
        "micButton"
    );


const chatButton =
    document.getElementById(
        "chatButton"
    );


const chatPanel =
    document.getElementById(
        "chatPanel"
    );


const sendMessage =
    document.getElementById(
        "sendMessage"
    );


const chatText =
    document.getElementById(
        "chatText"
    );


const chatMessages =
    document.getElementById(
        "chatMessages"
    );



/*
==========================================================
Start Meeting
==========================================================
*/


async function startMeeting(){


    if(roomCode){

        roomCode.textContent =
            "Room: " + roomID;

    }



    if(participantCount){

        participantCount.textContent =
            "1 Participant";

    }



    const mode =
        localStorage.getItem(
            "winmeet_mode"
        );



    if(mode === "host"){


        await createRoom(
            roomID
        );


    }

    else{


        await joinRoom(
            roomID
        );


    }


}



startMeeting();




/*
==========================================================
Microphone Control
==========================================================
*/


if(micButton){


    micButton.onclick =
    function(){


        const enabled =
            toggleMicrophone();



        if(enabled){


            micButton.textContent =
                "🎤";


            micButton.title =
                "Mute microphone";


        }

        else{


            micButton.textContent =
                "🔇";


            micButton.title =
                "Unmute microphone";


        }


    };


}





/*
==========================================================
Leave Meeting
==========================================================
*/


if(leaveButton){


    leaveButton.onclick =
    function(){


        localStorage.removeItem(
            "winmeet_mode"
        );


        window.location.href =
            "index.html";


    };


}




/*
==========================================================
Chat Panel
==========================================================
*/


if(chatButton){


    chatButton.onclick =
    function(){


        chatPanel.classList.toggle(
            "open"
        );


    };


}




/*
==========================================================
Local Chat
==========================================================
*/


if(sendMessage){


    sendMessage.onclick =
    function(){


        const message =
            chatText.value.trim();



        if(message === "")
            return;



        const item =
            document.createElement(
                "div"
            );



        item.innerHTML =
            `<b>${userName}</b><br>${message}`;



        chatMessages.appendChild(
            item
        );



        chatText.value = "";


    };


}