import mongoose, { Schema } from "mongoose";
import { required } from "zod/mini";
const schema = mongoose.Schema;

const userSchema = new schema({
	username: { type: String, unique: true, trim: true },
	email: { type: String, lowercase: true, required: true, unique: true },
	password: { type: String, required: true, length: 64 }
});

const contentSchema = new schema({
	title: String,
	url: String,
	type: String,
	tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'tags' }],
	userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true }

});


export const contentModel = mongoose.model('content', contentSchema);

export const userModel = mongoose.model('users', userSchema);


