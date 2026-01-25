import mongoose, { Schema, Document, Model } from 'mongoose';
import { IStudentProfile, IEducation, IExperience, IStudentCompetency, CompetencyLevel } from '@/types';

// Sub-schemas
const EducationSchema = new Schema<any>({
    establishmentId: { type: Schema.Types.ObjectId, ref: 'Establishment', required: true },
    domainId: { type: Schema.Types.ObjectId, ref: 'Domain', required: true },
    specialtyId: { type: Schema.Types.ObjectId, ref: 'Specialty', required: true },
    degree: { type: String, enum: ['LICENSE', 'MASTER', 'ENGINEER', 'DOCTORATE', 'OTHER'], required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    isCurrent: { type: Boolean, default: false },
    gpa: { type: Number },
}, { _id: true }); // Keep _id for subdocuments

const ExperienceSchema = new Schema<IExperience>({
    title: { type: String, required: true },
    company: { type: String, required: true },
    description: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    isCurrent: { type: Boolean, default: false },
    type: { type: String, enum: ['INTERNSHIP', 'PFE', 'JOB', 'VOLUNTEER', 'OTHER'], required: true },
}, { _id: true });

const StudentCompetencySchema = new Schema<any>({
    competencyId: { type: Schema.Types.ObjectId, ref: 'Competency', required: true },
    level: { type: String, enum: Object.values(CompetencyLevel), required: true },
}, { _id: false });

export interface IStudentProfileDocument extends Omit<IStudentProfile, 'id' | 'user' | 'currentEstablishment' | 'currentDomain' | 'currentSpecialty' | 'userId' | 'currentEstablishmentId' | 'currentDomainId' | 'currentSpecialtyId'>, Document {
    userId: mongoose.Types.ObjectId;
    currentEstablishmentId?: string;
    currentDomainId?: string;
    currentSpecialtyId?: string;
}

const StudentProfileSchema = new Schema<IStudentProfileDocument>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    phone: { type: String, required: true },
    dateOfBirth: { type: Date },
    city: { type: String },
    wilaya: { type: String },

    currentEstablishmentId: { type: String },
    currentDomainId: { type: String },
    currentSpecialtyId: { type: String },
    currentLevel: { type: String, enum: ['L1', 'L2', 'L3', 'M1', 'M2', 'DOCTORATE', 'OTHER'], required: true },

    bio: { type: String },
    education: [EducationSchema],
    experiences: [ExperienceSchema],
    competencies: [StudentCompetencySchema],

    portfolioUrl: { type: String },
    githubUrl: { type: String },
    linkedinUrl: { type: String },

    // CV fields
    cvUrl: { type: String },
    cvFileName: { type: String },
    cvFileSize: { type: Number },
    cvUploadedAt: { type: Date },

    isPublic: { type: Boolean, default: true },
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

export const StudentProfile: Model<IStudentProfileDocument> = mongoose.models.StudentProfile || mongoose.model<IStudentProfileDocument>('StudentProfile', StudentProfileSchema);
