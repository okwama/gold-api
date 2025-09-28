import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ImportRequestsController } from './import-requests.controller';
import { ImportRequestsService } from './import-requests.service';
import {
  ImportRequest,
  ImportRequestDocument,
  ImportRequestStatusHistory,
  ImportRequestCommunication,
} from './entities/import-request.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ImportRequest,
      ImportRequestDocument,
      ImportRequestStatusHistory,
      ImportRequestCommunication,
    ]),
  ],
  controllers: [ImportRequestsController],
  providers: [ImportRequestsService],
  exports: [ImportRequestsService],
})
export class ImportRequestsModule {}
