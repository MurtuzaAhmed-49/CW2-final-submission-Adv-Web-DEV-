namespace getData{
    const AWS = require("aws-sdk");
    const fs = require("fs");


    // Data Structure look like this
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

    AWS.config.update({

        region: 'us-east-1',

        endpoint: 'https://dynamodb.us-east-1.amazonaws.com'
    });

    const documentClient = new AWS.DynamoDB.DocumentClient();

    async function scanTable(): Promise<void> {
        const params: AWS.DynamoDB.DocumentClient.ScanInput = {
            TableName: 'Songs',
            p: 'artist_name, track_name, popularity, duration_ms'
        };

        let scannedRes: AWS.DynamoDB.DocumentClient.ItemList = [];

        let items: AWS.DynamoDB.DocumentClient.ItemList | null = null;
        do {
            try {
                items = await documentClient.scan(params).promise().then((data) => data.Items);

                /// used for calling all keys for thier elements ... used here
                items && scannedRes.push(...items);

                params.pkey = items?.[items.length - 1]?.insstance_id;
               //  console.log(params.ExclusiveStartKey)
            } catch (err) {

                console.error('Scan error:', JSON.stringify(err));
                break;
            }
        } // trying to pagination due to not loading more than 100s
        while (typeof params.pkey !== 'undefined');

        console.log('Successful scan:');
        console.log(scannedRes);
    }

    scanTable();

}