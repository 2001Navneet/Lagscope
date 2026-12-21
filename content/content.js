chrome.runtime.onMessage.addListener((message,sender,sendResponse)=>{
    if(message.type==="ANALYZE"){
        const images = document.querySelectorAll("img");
        const missingAlt= [...images].filter((img)=>!img.alt).length;
        sendResponse({missingAlt});
        }
    }
)