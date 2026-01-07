let AWS = require("aws-sdk");

let documentClient = new AWS.DynamoDB.DocumentClient();

module.exports.getSongs = async () => {
    
    let params = {
        TableName: "Songs",
        Limit:400,
        ProjectionExpression: 'instance_id, danceability,artist_name, track_name, popularity, duration_ms'
    };
    return documentClient.scan(params).promise();
};