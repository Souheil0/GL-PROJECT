import mongoose, { Schema, Document, Model } from 'mongoose';
import { IApplication, ApplicationStatus, IStatusChange } from '@/types';

export interface IApplicationDocument extends Omit<IApplication, 'id' | 'offer' | 'student' | 'offerId' | 'studentId'>, Document {
    offerId: mongoose.Types.ObjectId;
    studentId: mongoose.Types.ObjectId;
}

const StatusChangeSchema = new Schema<IStatusChange>({
    status: { type: String, enum: Object.values(ApplicationStatus), required: true },
    changedAt: { type: Date, default: Date.now },
    changedBy: { type: String }, // User ID
    note: { type: String },
}, { _id: false });

const ApplicationSchema = new Schema<IApplicationDocument>({
    offerId: { type: Schema.Types.ObjectId, ref: 'Offer', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'StudentProfile', required: true },

    coverLetter: { type: String },

    status: { type: String, enum: Object.values(ApplicationStatus), default: ApplicationStatus.RECEIVED },
    statusHistory: [StatusChangeSchema],
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        transform: (doc, ret: any) => {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
        }
    },
    toObject: { virtuals: true }
});

export const Application: Model<IApplicationDocument> = mongoose.models.Application || mongoose.model<IApplicationDocument>('Application', ApplicationSchema);
