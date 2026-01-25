import mongoose, { Schema, Document, Model } from 'mongoose';
import { ICompanyProfile } from '@/types';

export interface ICompanyProfileDocument extends Omit<ICompanyProfile, 'id' | 'user' | 'partnerEstablishmentIds' | 'userId'>, Document {
    userId: mongoose.Types.ObjectId;
    partnerEstablishmentIds: mongoose.Types.ObjectId[];
}

const CompanyProfileSchema = new Schema<ICompanyProfileDocument>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String },
    sector: { type: String, required: true },
    size: { type: String, enum: ['STARTUP', 'SME', 'LARGE', 'MULTINATIONAL'] },

    phone: { type: String, required: true },
    website: { type: String },
    address: { type: String },
    city: { type: String, required: true },
    wilaya: { type: String, required: true },

    logoUrl: { type: String },

    partnerEstablishmentIds: [{ type: Schema.Types.ObjectId, ref: 'Establishment' }],

    isVerified: { type: Boolean, default: false },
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

export const CompanyProfile: Model<ICompanyProfileDocument> = mongoose.models.CompanyProfile || mongoose.model<ICompanyProfileDocument>('CompanyProfile', CompanyProfileSchema);
