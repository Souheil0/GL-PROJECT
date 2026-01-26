import mongoose, { Schema, Document, Model } from 'mongoose';
import { IOffer, OfferType, OfferStatus } from '@/types';

export interface IOfferDocument extends Omit<IOffer, 'id' | 'company' | 'requiredSpecialties' | 'requiredCompetencies' | 'targetEstablishments' | 'companyId' | 'requiredSpecialtyIds' | 'requiredCompetencyIds' | 'targetEstablishmentIds'>, Document {
    companyId: mongoose.Types.ObjectId;
    requiredSpecialtyIds: mongoose.Types.ObjectId[];
    requiredCompetencyIds: mongoose.Types.ObjectId[];
    targetEstablishmentIds: mongoose.Types.ObjectId[];
}

const OfferSchema = new Schema<IOfferDocument>({
    companyId: { type: Schema.Types.ObjectId, ref: 'CompanyProfile', required: true },

    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: Object.values(OfferType), required: true },
    duration: { type: String },
    location: { type: String, required: true },
    city: { type: String, required: true },
    wilaya: { type: String, required: true },
    isRemote: { type: Boolean, default: false },

    requiredSpecialtyIds: [{ type: Schema.Types.ObjectId, ref: 'Specialty' }],
    requiredCompetencyIds: [{ type: Schema.Types.ObjectId, ref: 'Competency' }],
    minLevel: { type: String, enum: ['L1', 'L2', 'L3', 'M1', 'M2'] },

    isTargeted: { type: Boolean, default: false },
    targetEstablishmentIds: [{ type: Schema.Types.ObjectId, ref: 'Establishment' }],

    externalTestUrl: { type: String },
    applicationDeadline: { type: Date },

    // Additional fields for simplified form
    domain: { type: String },
    specialty: { type: String },
    requirements: { type: String },
    salary: { type: String },
    startDate: { type: Date },

    status: { type: String, enum: Object.values(OfferStatus), default: OfferStatus.DRAFT },

    viewCount: { type: Number, default: 0 },
    applicationCount: { type: Number, default: 0 },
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

export const Offer: Model<IOfferDocument> = mongoose.models.Offer || mongoose.model<IOfferDocument>('Offer', OfferSchema);
