import mongoose, { Schema, Document, Model } from 'mongoose';
import { IUser, UserRole } from '@/types';

// Interface for the User document in MongoDB, extending the public IUser interface
// We add 'password' here as it's stored in the DB but not exposed in the public interface
export interface IUserDocument extends Omit<IUser, 'id'>, Document {
    password?: string; // Optional because it might be excluded in queries
}

const UserSchema = new Schema<IUserDocument>({
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: 6,
    },
    role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.STUDENT,
        required: true,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    twoFactorEnabled: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        transform: function (doc, ret: any) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
            delete ret.password; // Never return password
        }
    },
    toObject: { virtuals: true }
});

// Prevent model recompilation error in development
export const User: Model<IUserDocument> = mongoose.models.User || mongoose.model<IUserDocument>('User', UserSchema);
