import { User } from '../../auth/entities/user.entity';
export declare enum ApplicationType {
    PRE_APPROVAL = "pre_approval",
    FULL_APPLICATION = "full_application"
}
export declare enum EmploymentStatus {
    EMPLOYED = "employed",
    SELF_EMPLOYED = "self_employed",
    UNEMPLOYED = "unemployed",
    RETIRED = "retired",
    STUDENT = "student"
}
export declare enum CreditScoreRange {
    EXCELLENT_740_PLUS = "excellent_740_plus",
    GOOD_670_739 = "good_670_739",
    FAIR_580_669 = "fair_580_669",
    POOR_BELOW_580 = "poor_below_580",
    UNKNOWN = "unknown"
}
export declare enum ApplicationStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    UNDER_REVIEW = "under_review",
    REQUIRES_DOCUMENTS = "requires_documents"
}
export declare class FinancingApplication {
    id: number;
    user_id: number;
    user: User;
    application_type: ApplicationType;
    vehicle_id: string;
    vehicle_make: string;
    vehicle_model: string;
    vehicle_year: number;
    vehicle_price: number;
    loan_amount: number;
    down_payment: number;
    loan_term_months: number;
    monthly_payment: number;
    interest_rate: number;
    employment_status: EmploymentStatus;
    annual_income: number;
    credit_score_range: CreditScoreRange;
    existing_debt: number;
    status: ApplicationStatus;
    approval_amount: number;
    approved_rate: number;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
