"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var EmailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const nodemailer = __importStar(require("nodemailer"));
let EmailService = EmailService_1 = class EmailService {
    logger = new common_1.Logger(EmailService_1.name);
    transporter;
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
    }
    async sendFinancingApplicationNotification(userEmail, userName, applicationId, status, vehicleDetails) {
        const subject = this.getEmailSubject(status, vehicleDetails);
        const html = this.getEmailTemplate(userName, applicationId, status, vehicleDetails);
        try {
            await this.transporter.sendMail({
                from: process.env.SMTP_FROM || 'Gold Standard Cars <noreply@goldstandardcars.com>',
                to: userEmail,
                subject,
                html,
            });
            this.logger.log(`Email sent successfully to ${userEmail} for application ${applicationId}`);
        }
        catch (error) {
            this.logger.error(`Failed to send email to ${userEmail}:`, error);
            throw error;
        }
    }
    async sendDocumentUploadNotification(userEmail, userName, applicationId, documentType, fileName) {
        const subject = 'Document Uploaded - Gold Standard Cars';
        const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af;">Document Uploaded Successfully</h2>
        <p>Dear ${userName},</p>
        <p>We have successfully received your document:</p>
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Document Type:</strong> ${this.formatDocumentType(documentType)}</p>
          <p><strong>File Name:</strong> ${fileName}</p>
          <p><strong>Application ID:</strong> #${applicationId}</p>
          <p><strong>Uploaded:</strong> ${new Date().toLocaleString()}</p>
        </div>
        <p>Your document has been added to your financing application. You can view your application status and upload additional documents by visiting your account.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${process.env.FRONTEND_URL}/financing" style="background-color: #1e40af; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">View Application</a>
        </div>
        <p style="color: #6b7280; font-size: 14px;">If you have any questions, please contact our support team.</p>
      </div>
    `;
        try {
            await this.transporter.sendMail({
                from: process.env.SMTP_FROM || 'Gold Standard Cars <noreply@goldstandardcars.com>',
                to: userEmail,
                subject,
                html,
            });
            this.logger.log(`Document upload notification sent to ${userEmail}`);
        }
        catch (error) {
            this.logger.error(`Failed to send document notification to ${userEmail}:`, error);
        }
    }
    getEmailSubject(status, vehicleDetails) {
        const vehicle = vehicleDetails ? ` - ${vehicleDetails.make} ${vehicleDetails.model} ${vehicleDetails.year}` : '';
        switch (status) {
            case 'submitted':
                return `Financing Application Submitted${vehicle} - Gold Standard Cars`;
            case 'approved':
                return `🎉 Financing Application Approved${vehicle} - Gold Standard Cars`;
            case 'rejected':
                return `Financing Application Update${vehicle} - Gold Standard Cars`;
            case 'under_review':
                return `Financing Application Under Review${vehicle} - Gold Standard Cars`;
            default:
                return 'Financing Application Update - Gold Standard Cars';
        }
    }
    getEmailTemplate(userName, applicationId, status, vehicleDetails) {
        const vehicle = vehicleDetails ? `${vehicleDetails.make} ${vehicleDetails.model} ${vehicleDetails.year}` : 'your selected vehicle';
        let statusMessage = '';
        let actionButton = '';
        let statusColor = '#1e40af';
        switch (status) {
            case 'submitted':
                statusMessage = 'Your financing application has been submitted successfully!';
                actionButton = '<a href="' + process.env.FRONTEND_URL + '/financing" style="background-color: #1e40af; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">Upload Documents</a>';
                break;
            case 'approved':
                statusMessage = 'Congratulations! Your financing application has been approved.';
                statusColor = '#059669';
                actionButton = '<a href="' + process.env.FRONTEND_URL + '/financing" style="background-color: #059669; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">View Approval Details</a>';
                break;
            case 'rejected':
                statusMessage = 'We regret to inform you that your financing application was not approved.';
                statusColor = '#dc2626';
                actionButton = '<a href="' + process.env.FRONTEND_URL + '/financing" style="background-color: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">View Application</a>';
                break;
            case 'under_review':
                statusMessage = 'Your financing application is now under review.';
                actionButton = '<a href="' + process.env.FRONTEND_URL + '/financing" style="background-color: #1e40af; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">View Application</a>';
                break;
        }
        return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: ${statusColor};">${statusMessage}</h2>
        <p>Dear ${userName},</p>
        <p>We wanted to update you on the status of your financing application for ${vehicle}.</p>
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Application ID:</strong> #${applicationId}</p>
          <p><strong>Vehicle:</strong> ${vehicle}</p>
          <p><strong>Status:</strong> <span style="color: ${statusColor}; font-weight: bold;">${status.replace('_', ' ').toUpperCase()}</span></p>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        </div>
        <div style="text-align: center; margin: 30px 0;">
          ${actionButton}
        </div>
        <p>If you have any questions about your application, please don't hesitate to contact our financing team.</p>
        <p style="color: #6b7280; font-size: 14px;">Best regards,<br>Gold Standard Cars Financing Team</p>
      </div>
    `;
    }
    formatDocumentType(documentType) {
        return documentType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = EmailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], EmailService);
//# sourceMappingURL=email.service.js.map