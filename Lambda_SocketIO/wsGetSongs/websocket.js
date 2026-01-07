// websocket.js
let AWS = require("aws-sdk");

let db = require('database');
let songdb = require('songs');

module.exports.getSendMessagePromises = async (message, domainName, stage) => {
    //Get connection IDs of clients
    let clientIdArray = (await db.getConnectionIds()).Items;
    let songs_array = (await songdb.getSongs()).Items;
    console.log("\nClient IDs:\n" + JSON.stringify(clientIdArray));
    console.log("\nSongs:\n" + JSON.stringify(songs_array));

    //Create API Gateway management class.
    const apigwManagementApi = new AWS.ApiGatewayManagementApi({
        endpoint: domainName + '/' + stage
    });

    //Try to send message to connected clients
    let msgPromiseArray = clientIdArray.map( async item => {
        try{
            console.log("Sending message '" + message + "' to: " + item.ConnectionId);

            //Create parameters for API Gateway
            let apiMsg = {
                ConnectionId: item.ConnectionId,
                Data: message
            };

            //Wait for API Gateway to execute and log result
            await apigwManagementApi.postToConnection(apiMsg).promise();
            console.log("Message '" + message + "' sent to: " + item.ConnectionId);
        }
        catch(err){
            console.error("Failed to send message");
            console.error(JSON.stringify(err));
        }
    });

    return msgPromiseArray;
};