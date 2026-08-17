import mongoose, { Schema, Document } from 'mongoose';

export interface IRuleCondition {
  field: string;
  operator: string;
  value: string | number | string[];
}

export interface IEligibilityRule extends Document {
  schemeId: mongoose.Types.ObjectId;
  conditions: IRuleCondition[];
  logic: 'AND' | 'OR';
  requiredFields: string[];
  createdAt: Date;
  updatedAt: Date;
}

const conditionSchema = new Schema<IRuleCondition>(
  {
    field: { type: String, required: true },
    operator: { type: String, required: true },
    value: { type: Schema.Types.Mixed, required: true },
  },
  { _id: false }
);

const eligibilityRuleSchema = new Schema<IEligibilityRule>(
  {
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme', required: true, index: true },
    conditions: [conditionSchema],
    logic: { type: String, enum: ['AND', 'OR'], default: 'AND' },
    requiredFields: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model<IEligibilityRule>('EligibilityRule', eligibilityRuleSchema);