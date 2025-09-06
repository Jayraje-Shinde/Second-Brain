import mongoose, { Schema } from "mongoose";
const schema = mongoose.Schema;
const objectId = Schema.ObjectId;

const userSchema = new schema({
	username: { type: 'string', unique: true, trim: true },
	email: { type: 'string', lowercase: true, required: true, unique: true },
	password: { type: "string", required: true, length: 64 }
});

const contentSchema = new schema({

});

export const userModel = mongoose.model('users', userSchema);


