
const webcamVideo = document.querySelector("#webcam")



async function startWebcam() {
    
    try{

        const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        })

        webcamVideo.src0bject = stream;


    } catch (error) {
        console.log("error accessing webcam");
    }
    
    
}

startWebcam();
