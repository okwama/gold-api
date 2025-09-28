export declare class EmailService {
    private readonly logger;
    private transporter;
    constructor();
    sendFinancingApplicationNotification(userEmail: string, userName: string, applicationId: number, status: 'submitted' | 'approved' | 'rejected' | 'under_review', vehicleDetails?: {
        make: string;
        model: string;
        year: number;
    }): Promise<void>;
    sendDocumentUploadNotification(userEmail: string, userName: string, applicationId: number, documentType: string, fileName: string): Promise<void>;
    private getEmailSubject;
    private getEmailTemplate;
    private formatDocumentType;
}
