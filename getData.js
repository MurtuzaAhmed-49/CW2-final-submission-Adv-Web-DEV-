var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var getData;
(function (getData) {
    var AWS = require("aws-sdk");
    var fs = require("fs");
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
    var documentClient = new AWS.DynamoDB.DocumentClient();
    function scanTable() {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            var params, scannedRes, items, err_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        params = {
                            TableName: 'Songs',
                            p: 'artist_name, track_name, popularity, duration_ms'
                        };
                        scannedRes = [];
                        items = null;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, documentClient.scan(params).promise().then(function (data) { return data.Items; })];
                    case 2:
                        items = _b.sent();
                        /// used for calling all keys for thier elements ... used here
                        items && scannedRes.push.apply(scannedRes, items);
                        params.pkey = (_a = items === null || items === void 0 ? void 0 : items[items.length - 1]) === null || _a === void 0 ? void 0 : _a.insstance_id;
                        return [3 /*break*/, 4];
                    case 3:
                        err_1 = _b.sent();
                        console.error('Scan error:', JSON.stringify(err_1));
                        return [3 /*break*/, 5];
                    case 4:
                        if (typeof params.pkey !== 'undefined') return [3 /*break*/, 1];
                        _b.label = 5;
                    case 5:
                        console.log('Successful scan:');
                        console.log(scannedRes);
                        return [2 /*return*/];
                }
            });
        });
    }
    scanTable();
})(getData || (getData = {}));
//# sourceMappingURL=getData.js.map