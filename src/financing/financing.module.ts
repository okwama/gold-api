import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinancingController } from './financing.controller';
import { FinancingService } from './financing.service';
import { DocumentService } from './document.service';
import { EmailModule } from '../email/email.module';
import { FinancingApplication } from './entities/financing-application.entity';
import { FinancingDocument } from './entities/financing-document.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FinancingApplication, FinancingDocument]),
    EmailModule,
  ],
  controllers: [FinancingController],
  providers: [FinancingService, DocumentService],
  exports: [FinancingService, DocumentService],
})
export class FinancingModule {}
