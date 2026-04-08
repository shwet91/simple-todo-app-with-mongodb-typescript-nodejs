"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    const mongoUri = process.env.DB_URL || process.env.MONGODB_URI;
    if (!mongoUri) {
        throw new Error("MongoDB connection string missing. Set DB_URL or MONGODB_URI.");
    }
    await mongoose_1.default.connect(mongoUri);
    console.log("Mongo connected");
};
exports.connectDB = connectDB;
//# sourceMappingURL=db.js.map