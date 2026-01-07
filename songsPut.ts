namespace PutSongs {


    const AWS = require("aws-sdk");

    const fs = require("fs");


    //Tell AWS about region
    AWS.config.update({
        region: "us-east-1",
        endpoint: "https://dynamodb.us-east-1.amazonaws.com"
    });


    const documentClient = new AWS.DynamoDB.DocumentClient();
    async function storeData(): Promise<void> {

        const csvData = fs.readFileSync("music_genre.csv", "utf-8");

        // |Data Structure look like this
        // {
        //     instance_id: '30033.0',
        //     artist_name: 'AC Slater',
        //     track_name: 'Bass Inside',
        //     popularity: '54.0',
        //     acousticness: '0.00112',
        //     danceability: '0.905',
        //     duration_ms: '264000.0',
        //     energy: '0.838',
        //     instrumentalness: '0.8390000000000001',
        //     key: 'F#',
        //     liveness: '0.608',
        //     loudness: '-6.837999999999999',
        //     mode: 'Major',
        //     speechiness: '0.0499',
        //     tempo: '126.007',
        //     obtained_date: '4-Apr',
        //     valence: '0.4639999999999999',
        //     music_genre: 'Electronic'
        // }


        const rows = csvData.split("\n");

        // console.log(rows)

        const keys = rows[0].split(",");

        // first row skipping
        rows.shift();

        const items = rows.map((row) => {

            // splitng by , and
            const values = row.split(",");
            const item = {};

            for (let i = 0; i < keys.length; i++) {
                if (i < values.length) {
                    item[keys[i].trim()] = values[i].trim();
                }
            }

            return item;
        });


        let date: Date = new Date();

        // console.log("UNIX: " + date.getTime());

        //Create new DocumentClient
        let documentClient = new AWS.DynamoDB.DocumentClient();

        // the timestamp is concidering "Record At"
        for (const item of items) {
            console.log(item.instance_id);
            const timestamp = new Date().getTime();
            const params = {
                TableName: "Songs",
                Item: {
                    ...item, // include all attributes with ...
                    "instance_id":item.instance_id,
                    "songid":item.instance_id, // additionally there is an songid field where i suppose to write instance_id
                    "timestamp":timestamp // same as timestamp , sorry it is dummy timestamp , i was trying to convert recorded_at attrubute fund failed
                },
            };

            try {
                await documentClient.put(params).promise();
                console.log(`Item with songid ${item.songid} uploaded successfully.`);
            } catch (err) {
                console.error(`ERROR uploading item with songid ${item.songid}: ${JSON.stringify(err)}`);
            }
        }
    }
    storeData();
}
