import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  ParseIntPipe,
  HttpStatus,
  HttpCode,
  Logger,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ImportRequestsService } from './import-requests.service';
import {
  CreateImportRequestDto,
  UpdateImportRequestDto,
  QuoteRequestDto,
  StatusUpdateDto,
  CreateCommunicationDto,
  ImportRequestFiltersDto,
} from './dto/create-import-request.dto';
import { Public } from '../auth/decorators/public.decorator';

@Controller('import-requests')
@UseGuards(JwtAuthGuard)
export class ImportRequestsController {
  private readonly logger = new Logger(ImportRequestsController.name);

  constructor(private readonly importRequestsService: ImportRequestsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createImportRequest(
    @Request() req: any,
    @Body() createDto: CreateImportRequestDto,
  ) {
    this.logger.log(`Creating import request for user ${req.user.id}`);
    return await this.importRequestsService.createImportRequest(req.user.id, createDto);
  }

  @Get()
  async findAll(
    @Request() req: any,
    @Query() filters: ImportRequestFiltersDto,
  ) {
    this.logger.log(`Finding import requests for user ${req.user.id}`);
    return await this.importRequestsService.findAll(req.user.id, filters);
  }

  @Get('statistics')
  async getStatistics(@Request() req: any) {
    this.logger.log(`Getting statistics for user ${req.user.id}`);
    return await this.importRequestsService.getStatistics(req.user.id);
  }

  @Get(':id')
  async findById(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
  ) {
    this.logger.log(`Finding import request ${id} for user ${req.user.id}`);
    return await this.importRequestsService.findById(id, req.user.id);
  }

  @Put(':id')
  async updateImportRequest(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateImportRequestDto,
  ) {
    this.logger.log(`Updating import request ${id} for user ${req.user.id}`);
    return await this.importRequestsService.updateImportRequest(id, req.user.id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteImportRequest(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
  ) {
    this.logger.log(`Deleting import request ${id} for user ${req.user.id}`);
    await this.importRequestsService.deleteImportRequest(id, req.user.id);
  }

  @Post(':id/communications')
  @HttpCode(HttpStatus.CREATED)
  async addCommunication(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() communicationDto: CreateCommunicationDto,
  ) {
    this.logger.log(`Adding communication to import request ${id} for user ${req.user.id}`);
    return await this.importRequestsService.addCommunication(id, req.user.id, communicationDto);
  }

  // Admin endpoints (these would typically be in a separate admin controller)
  @Put(':id/status')
  async updateStatus(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() statusUpdateDto: StatusUpdateDto,
  ) {
    this.logger.log(`Updating status for import request ${id} by admin ${req.user.id}`);
    return await this.importRequestsService.updateStatus(id, statusUpdateDto, req.user.id);
  }

  @Post(':id/quote')
  @HttpCode(HttpStatus.CREATED)
  async provideQuote(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() quoteDto: QuoteRequestDto,
  ) {
    this.logger.log(`Providing quote for import request ${id} by admin ${req.user.id}`);
    return await this.importRequestsService.provideQuote(id, quoteDto, req.user.id);
  }

  // Public endpoints for guest users
  @Public()
  @Post('guest')
  @HttpCode(HttpStatus.CREATED)
  async createGuestImportRequest(@Body() createDto: CreateImportRequestDto) {
    this.logger.log('Creating guest import request');
    // For guest requests, we'll use a default user ID or create a guest user
    // This is a simplified approach - in production, you might want to handle guest users differently
    return await this.importRequestsService.createImportRequest(0, createDto);
  }

  @Public()
  @Get('public/statistics')
  async getPublicStatistics() {
    this.logger.log('Getting public statistics');
    return await this.importRequestsService.getStatistics();
  }
}
