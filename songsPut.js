var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var PutSongs;
(function (PutSongs) {
    var AWS = require("aws-sdk");
    var fs = require("fs");
    //Tell AWS about region
    AWS.config.update({
        region: "us-east-1",
        endpoint: "https://dynamodb.us-east-1.amazonaws.com"
    });
    var documentClient = new AWS.DynamoDB.DocumentClient();
    function storeData() {
        return __awaiter(this, void 0, void 0, function () {
            var csvData, rows, keys, items, date, documentClient, _i, items_1, item, timestamp, params, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        csvData = fs.readFileSync("music_genre.csv", "utf-8");
                        rows = csvData.split("\n");
                        keys = rows[0].split(",");
                        // first row skipping
                        rows.shift();
                        items = rows.map(function (row) {
                            // splitng by , and
                            var values = row.split(",");
                            var item = {};
                            for (var i = 0; i < keys.length; i++) {
                                if (i < values.length) {
                                    item[keys[i].trim()] = values[i].trim();
                                }
                            }
                            return item;
                        });
                        date = new Date();
                        documentClient = new AWS.DynamoDB.DocumentClient();
                        _i = 0, items_1 = items;
                        _a.label = 1;
                    case 1:
                        if (!(_i < items_1.length)) return [3 /*break*/, 6];
                        item = items_1[_i];
                        console.log(item.instance_id);
                        timestamp = new Date().getTime();
                        params = {
                            TableName: "Songs",
                            Item: __assign(__assign({}, item), { "instance_id": item.instance_id, "songid": item.instance_id, "timestamp": timestamp // same as timestamp , sorry it is dummy timestamp , i was trying to convert recorded_at attrubute fund failed
                             }),
                        };
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, documentClient.put(params).promise()];
                    case 3:
                        _a.sent();
                        console.log("Item with songid ".concat(item.songid, " uploaded successfully."));
                        return [3 /*break*/, 5];
                    case 4:
                        err_1 = _a.sent();
                        console.error("ERROR uploading item with songid ".concat(item.songid, ": ").concat(JSON.stringify(err_1)));
                        return [3 /*break*/, 5];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/];
                }
            });
        });
    }
    storeData();
})(PutSongs || (PutSongs = {}));
//# sourceMappingURL=songsPut.js.map