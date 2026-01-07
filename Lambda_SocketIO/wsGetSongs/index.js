//Import external library with websocket functions
let ws = require('websocket');

let AWS = require("aws-sdk");

let songdb = require('songs');

//Hard coded domain name and stage - use when pushing messages from server to client
let domainName = "8oe1ie73h9.execute-api.us-east-1.amazonaws.com";
let stage = "production"; 

exports.handler = async (event) => {
    try {
        //Get Message from event
        
        let songs_array = (await songdb.getSongs()).Items;
        console.log("\nSongs:\n" + JSON.stringify(songs_array));
        
        const msg = JSON.parse(event.body).data;
        console.log("Message: " + msg+JSON.stringify(songs_array));

        //Allocate domain name and stage dynamically
        domainName = event.requestContext.domainName;
        stage = event.requestContext.stage;
        console.log("Domain: " + domainName + " stage: " + stage);

        //Get promises to send messages to connected clients
        let sendMsgPromises = await ws.getSendMessagePromises(JSON.stringify(songs_array), domainName, stage); 

        //Execute promises
        await Promise.all(sendMsgPromises);
    }
    catch(err){
        return { statusCode: 500, body: "Error: " + JSON.stringify(err) };
    }

    //Success
    return { statusCode: 200, body: "Data sent successfully." };
};
