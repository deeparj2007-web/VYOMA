 const scanButton =
document.querySelector("#run-scan");

const confidenceValue =
document.querySelector("#confidence-value");

const alertLocation =
document.querySelector("#alert-location");

const satelliteState =
document.querySelector("#satellite-state");

const detections = [
{
 confidence:"94%",
 location:"Central India",
 state:"ALERT READY"
},
{
 confidence:"91%",
 location:"Maharashtra Forest Belt",
 state:"AI INFERENCE"
},
{
 confidence:"96%",
 location:"Odisha Dry Zone",
 state:"PASS ACTIVE"
}
];

let index = -1;

function runScan(){

 satelliteState.textContent =
 "SCANNING...";

 setTimeout(()=>{

   index =
   (index+1)%detections.length;

   const d =
   detections[index];

   confidenceValue.textContent =
   d.confidence;

   alertLocation.textContent =
   d.location;

   satelliteState.textContent =
   d.state;

 },2000);

}

scanButton.addEventListener(
"click",
runScan
);