import mongoose, { Schema, Document, Model } from 'mongoose';
import { ICompetency } from '@/types';

export interface ICompetencyDocument extends Omit<ICompetency, 'id'>, Document { }

const CompetencySchema = new Schema<ICompetencyDocument>({
    name: { type: String, required: true, unique: true },
    category: {
        type: String,
        enum: ['TECHNICAL', 'SOFT_SKILL', 'LANGUAGE', 'TOOL', 'OTHER'],
        required: true
    },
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

export const Competency: Model<ICompetencyDocument> = mongoose.models.Competency || mongoose.model<ICompetencyDocument>('Competency', CompetencySchema);
