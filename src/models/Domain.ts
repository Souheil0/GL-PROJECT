import mongoose, { Schema, Document, Model } from 'mongoose';
import { IDomain } from '@/types';

export interface IDomainDocument extends Omit<IDomain, 'id'>, Document { }

const DomainSchema = new Schema<IDomainDocument>({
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

export const Domain: Model<IDomainDocument> = mongoose.models.Domain || mongoose.model<IDomainDocument>('Domain', DomainSchema);
