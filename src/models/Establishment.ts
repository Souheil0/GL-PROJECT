import mongoose, { Schema, Document, Model } from 'mongoose';
import { IEstablishment } from '@/types';

export interface IEstablishmentDocument extends Omit<IEstablishment, 'id'>, Document { }

const EstablishmentSchema = new Schema<IEstablishmentDocument>({
    name: { type: String, required: true },
    nameAr: { type: String },
    type: {
        type: String,
        enum: ['UNIVERSITY', 'SCHOOL', 'INSTITUTE'],
        required: true
    },
    city: { type: String, required: true },
    wilaya: { type: String, required: true },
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

export const Establishment: Model<IEstablishmentDocument> = mongoose.models.Establishment || mongoose.model<IEstablishmentDocument>('Establishment', EstablishmentSchema);
