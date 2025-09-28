import { Controller, Post, Body, HttpCode, HttpStatus, UseGuards, Get, Request, Put, Logger } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  /**
   * Register a new user
   */
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return await this.authService.register(registerDto);
  }

  /**
   * Login user
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }

  /**
   * Get current user profile
   */
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req) {
    this.logger.log(`Getting profile for user ${req.user.id}`);
    const user = await this.authService.getUserProfile(req.user.id);
    return {
      user,
    };
  }

  /**
   * Update user profile
   */
  @Put('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Request() req, @Body() updateProfileDto: UpdateProfileDto) {
    this.logger.log(`Updating profile for user ${req.user.id}`);
    const user = await this.authService.updateProfile(req.user.id, updateProfileDto);
    return {
      message: 'Profile updated successfully',
      user,
    };
  }

  /**
   * Change user password
   */
  @Put('change-password')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async changePassword(@Request() req, @Body() changePasswordDto: ChangePasswordDto) {
    this.logger.log(`Changing password for user ${req.user.id}`);
    const result = await this.authService.changePassword(req.user.id, changePasswordDto);
    return result;
  }

  /**
   * Test endpoint for guest browsing
   */
  @Get('guest')
  async guestAccess() {
    return {
      message: 'Welcome! You are browsing as a guest. Register or login for full access.',
      features: {
        browseCars: true,
        searchCars: true,
        viewCarDetails: true,
        saveFavorites: false,
        contactDealer: false,
        requestImport: false,
      },
    };
  }
}

