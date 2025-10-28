var username = "";
var time = "";
function chat() {
    //  user ka message l
    var userMessage = document.getElementById("userInput").value.toLowerCase();
    //  reply



 
    if (userMessage === "hi" || userMessage === "hello" || userMessage === "asssalamualikum") {
        reply = "Hello Kaise ho?";
    }
    else if (userMessage  === "theek" || userMessage === "fine" || userMessage === "behtar") {
        reply = "yeh sun kar acha laga '  me app ke kia madad kar sakta ho ?' ";

    }


    // else if (username) {
    //     reply = userMessage + ": me app ke kia madad kar sakta ho";
    // }


    else if (userMessage === "time" || userMessage === "time bata do " ) {
        reply = "Abhi time hai: " + new Date().toLocaleTimeString();
    }




    else if (userMessage === "bye" || userMessage === "ALLAH-HAFIz") {
        reply = "Allah app ki Hifazat kare";
    }
    else {
        reply = "Mujhe samajh nahi aaya , dobara likho!";
    }

    // reply show karna
    document.getElementById("botReply").innerText = reply;

//   box clear karna
    document.getElementById("userInput").value = "";
    
}
  // Add Enter se  
    function pressEnter(event) {
        if (event.keyCode === 13) {
            chat();
        }
    }
