import { ApplicationType, EmploymentStatus, CreditScoreRange } from '../entities/financing-application.entity';
export declare class CreateFinancingApplicationDto {
    application_type: ApplicationType;
    vehicle_id?: string;
    vehicle_make?: string;
    vehicle_model?: string;
    vehicle_year?: number;
    vehicle_price?: number;
    loan_amount?: number;
    down_payment?: number;
    loan_term_months?: number;
    monthly_payment?: number;
    interest_rate?: number;
    employment_status: EmploymentStatus;
    annual_income?: number;
    credit_score_range?: CreditScoreRange;
    existing_debt?: number;
    notes?: string;
}
export declare class UpdateFinancingApplicationDto {
    application_type?: ApplicationType;
    vehicle_id?: string;
    vehicle_make?: string;
    vehicle_model?: string;
    vehicle_year?: number;
    vehicle_price?: number;
    loan_amount?: number;
    down_payment?: number;
    loan_term_months?: number;
    monthly_payment?: number;
    interest_rate?: number;
    employment_status?: EmploymentStatus;
    annual_income?: number;
    credit_score_range?: CreditScoreRange;
    existing_debt?: number;
    notes?: string;
}
export declare class FinancingApplicationResponseDto {
    id: number;
    user_id: number;
    application_type: ApplicationType;
    vehicle_id?: string;
    vehicle_make?: string;
    vehicle_model?: string;
    vehicle_year?: number;
    vehicle_price?: number;
    loan_amount?: number;
    down_payment?: number;
    loan_term_months?: number;
    monthly_payment?: number;
    interest_rate?: number;
    employment_status: EmploymentStatus;
    annual_income?: number;
    credit_score_range?: CreditScoreRange;
    existing_debt?: number;
    status: string;
    approval_amount?: number;
    approved_rate?: number;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
