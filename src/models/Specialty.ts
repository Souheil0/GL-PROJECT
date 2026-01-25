import mongoose, { Schema, Document, Model } from 'mongoose';
import { ISpecialty } from '@/types';

export interface ISpecialtyDocument extends Omit<ISpecialty, 'id' | 'domain' | 'domainId'>, Document {
    domainId: mongoose.Types.ObjectId;
}

const SpecialtySchema = new Schema<ISpecialtyDocument>({
    domainId: { type: Schema.Types.ObjectId, ref: 'Domain', required: true },
    name: { type: String, required: true },
    nameAr: { type: String },
    code: { type: String, required: true, unique: true },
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

export const Specialty: Model<ISpecialtyDocument> = mongoose.models.Specialty || mongoose.model<ISpecialtyDocument>('Specialty', SpecialtySchema);
