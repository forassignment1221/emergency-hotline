document.addEventListener('click', function(e){
 
    let alertMessage="";
    console.log(e.target.id);
    if (e.target.id==="call-button-emergency") {
        alertMessage="জাতীয় জরুরি সেবা, 999";
    }
    else if (e.target.id==="call-button-police") {
        alertMessage="পুলিশ, 999";
       
    }
    else if (e.target.id==="call-button-fireservice") {
       alertMessage="ফায়ার সার্ভিস, 999";
        
    }
    else if (e.target.id==="call-button-ambulance") {
        alertMessage="অ্যাম্বুলেন্স, 1994-999999";
        
    }
    else if (e.target.id==="call-button-helpline") {
        alertMessage="নারী ও শিশু সহায়তা, 109";
        
    }
    else if (e.target.id==="call-button-dudok") {
        alertMessage="দুদক, 106";
        
    }
    else if (e.target.id==="call-button-electricity") {
        alertMessage="বিদ্যুৎ বিভ্রাট, 16216";
        
    }
    else if (e.target.id==="call-button-ngo") {
        alertMessage="ব্র্যাক, 16445";
        
    }
    else if (e.target.id==="call-button-railway") {
        alertMessage="বাংলাদেশ রেলওয়ে, 163";
        
    }


    if (alertMessage!="") {
        let coin=document.getElementById("coin").innerText;
        let coinNumber=parseInt(coin);
        if (coinNumber<20) {
            alert("Insufficient Funds!")
            
        } 
        else 
        {
            alert(alertMessage);
            reduceCoin(coinNumber);
            addHistory(alertMessage);
        }
    }
    
})

function reduceCoin(coinNumber) {

    coinNumber=coinNumber-20;
    document.getElementById("coin").innerText=coinNumber;

}
function heartShapeIconClick() {
    let countHeartShape= document.getElementById("count-heart-shape").innerText;
    console.log(countHeartShape);
    let countHeartShapeNumber=parseInt(countHeartShape);
    countHeartShapeNumber++;
    console.log(countHeartShapeNumber)
    document.getElementById("count-heart-shape").innerText=countHeartShapeNumber;

}
function addHistory(alertMessage) {
    console.log(alertMessage);
    let arr=alertMessage.split(",");
    let serviceName=arr[0];
    let phoneNumber=arr[1];
    let now = new Date();

    let time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
    });
    console.log(time);
    console.log("Add history");
    let callHistoryContainer=document.getElementById("call-history-container");
   let html=`
                <div id="call-info" class=" bg-gray-300 flex justify-between items-center rounded-[5px] p-4 "  >
                    <div>
                        <p class="text-[12px]">${serviceName}</p>
                        <p class="text-[10px] opacity-80">${phoneNumber}</p>
                    </div>
                    <p class="text-[12px]">
                       ${time}
                    </p>
                </div>
    `
   callHistoryContainer.innerHTML += html;


}

function onClearButtonClick() {
    let callHistoryContainer=document.getElementById("call-history-container");
    callHistoryContainer.innerHTML = "";
}