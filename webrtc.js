/*
==========================================================
Win Meet
WebRTC Engine
Version 2.0

Phase 2:
- Camera
- Microphone
- Peer Connection
- Firebase Signaling
- Mic Control
==========================================================
*/


import { db } from "./firebase.js";

import {
    collection,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    addDoc,
    onSnapshot
}
from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";



/*
==========================================================
Configuration
==========================================================
*/


const ICE_SERVERS = {

    iceServers: [

        {
            urls:[
                "stun:stun.l.google.com:19302",
                "stun:stun1.l.google.com:19302"
            ]
        }

    ]

};



/*
==========================================================
Variables
==========================================================
*/


let localStream = null;

let remoteStream = null;

let peerConnection = null;

let roomID = null;

let micEnabled = true;



/*
==========================================================
Video Elements
==========================================================
*/


function getLocalVideo(){

    return document.getElementById(
        "localVideo"
    );

}



function createRemoteVideo(){

    let video =
        document.getElementById(
            "remoteVideo"
        );


    if(video)
        return video;



    const grid =
        document.getElementById(
            "videoGrid"
        );


    video =
        document.createElement(
            "video"
        );


    video.id =
        "remoteVideo";


    video.autoplay = true;

    video.playsInline = true;


    grid.appendChild(video);


    return video;

}



/*
==========================================================
Camera + Microphone
==========================================================
*/


export async function startCamera(){


    localStream =
        await navigator.mediaDevices
        .getUserMedia({

            video:true,

            audio:true

        });



    const video =
        getLocalVideo();



    if(video){

        video.srcObject =
            localStream;

    }



    return true;

}




/*
==========================================================
Create Peer Connection
==========================================================
*/


function createPeerConnection(){


    peerConnection =
        new RTCPeerConnection(
            ICE_SERVERS
        );



    localStream
    .getTracks()
    .forEach(track=>{


        peerConnection.addTrack(

            track,

            localStream

        );


    });



    remoteStream =
        new MediaStream();



    const remoteVideo =
        createRemoteVideo();



    remoteVideo.srcObject =
        remoteStream;



    peerConnection.ontrack =
    event=>{


        event.streams[0]
        .getTracks()
        .forEach(track=>{


            remoteStream.addTrack(
                track
            );


        });


    };


}




/*
==========================================================
Create Room
==========================================================
*/


export async function createRoom(roomCode){


    roomID =
        roomCode;


    await startCamera();


    createPeerConnection();



    const roomRef =
        doc(
            db,
            "rooms",
            roomID
        );



    const callerCandidates =
        collection(
            roomRef,
            "callerCandidates"
        );



    peerConnection.onicecandidate =
    async event=>{


        if(event.candidate){


            await addDoc(

                callerCandidates,

                event.candidate.toJSON()

            );


        }


    };



    const offer =
        await peerConnection
        .createOffer();



    await peerConnection
    .setLocalDescription(
        offer
    );



    await setDoc(

        roomRef,

        {

            offer:{

                type:offer.type,

                sdp:offer.sdp

            }

        }

    );



    onSnapshot(
        roomRef,
        async snapshot=>{


            const data =
                snapshot.data();



            if(
                data.answer &&
                !peerConnection.currentRemoteDescription
            ){


                await peerConnection
                .setRemoteDescription(

                    new RTCSessionDescription(
                        data.answer
                    )

                );


            }


        }
    );



}



/*
==========================================================
Join Room
==========================================================
*/


export async function joinRoom(roomCode){


    roomID =
        roomCode;


    await startCamera();


    createPeerConnection();



    const roomRef =
        doc(
            db,
            "rooms",
            roomID
        );



    const roomSnapshot =
        await getDoc(
            roomRef
        );



    if(!roomSnapshot.exists()){

        alert(
            "Meeting room does not exist."
        );

        return;

    }



    const roomData =
        roomSnapshot.data();



    const calleeCandidates =
        collection(
            roomRef,
            "calleeCandidates"
        );



    peerConnection.onicecandidate =
    async event=>{


        if(event.candidate){


            await addDoc(

                calleeCandidates,

                event.candidate.toJSON()

            );


        }


    };



    await peerConnection
    .setRemoteDescription(

        new RTCSessionDescription(
            roomData.offer
        )

    );



    const answer =
        await peerConnection
        .createAnswer();



    await peerConnection
    .setLocalDescription(
        answer
    );



    await updateDoc(

        roomRef,

        {

            answer:{

                type:answer.type,

                sdp:answer.sdp

            }

        }

    );



}



/*
==========================================================
Microphone Control
==========================================================
*/


export function toggleMicrophone(){


    if(!localStream)
        return false;



    const audioTrack =
        localStream
        .getAudioTracks()[0];



    if(!audioTrack)
        return false;



    micEnabled =
        !micEnabled;



    audioTrack.enabled =
        micEnabled;



    return micEnabled;


}