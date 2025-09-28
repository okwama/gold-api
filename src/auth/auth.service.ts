import { Injectable, UnauthorizedException, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UserClientResponse } from './interfaces/auth.interface';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Register a new user
   */
  async register(registerDto: RegisterDto): Promise<{ user: UserClientResponse; token: string }> {
    const { full_name, email, password, phone_number, location } = registerDto;

    // Check if user already exists
    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = this.userRepository.create({
      full_name,
      email,
      password: hashedPassword,
      phone_number,
      location,
    });

    // Save user to database
    const savedUser = await this.userRepository.save(newUser);

    // Generate JWT token
    const token = this.generateToken(savedUser);

    this.logger.log(`New user registered: ${full_name} (${email})`);

    return {
      user: {
        id: savedUser.id,
        full_name: savedUser.full_name,
        email: savedUser.email,
        phone_number: savedUser.phone_number,
        location: savedUser.location,
        bio: savedUser.bio,
        avatar_url: savedUser.avatar_url,
        is_active: savedUser.is_active,
        created_at: savedUser.createdAt.toISOString(),
        updated_at: savedUser.updatedAt.toISOString(),
      },
      token,
    };
  }

  /**
   * Login user
   */
  async login(loginDto: LoginDto): Promise<{ user: UserClientResponse; token: string }> {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate JWT token
    const token = this.generateToken(user);

    this.logger.log(`User logged in: ${user.full_name} (${email})`);

    return {
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone_number: user.phone_number,
        location: user.location,
        bio: user.bio,
        avatar_url: user.avatar_url,
        is_active: user.is_active,
        created_at: user.createdAt.toISOString(),
        updated_at: user.updatedAt.toISOString(),
      },
      token,
    };
  }

  /**
   * Validate user from JWT token
   */
  async validateUser(payload: any): Promise<UserClientResponse | null> {
    const user = await this.userRepository.findOne({ where: { id: payload.sub } });
    if (user) {
      return {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone_number: user.phone_number,
        location: user.location,
        bio: user.bio,
        avatar_url: user.avatar_url,
        is_active: user.is_active,
        created_at: user.createdAt.toISOString(),
        updated_at: user.updatedAt.toISOString(),
      };
    }
    return null;
  }

  /**
   * Update user profile
   */
  async updateProfile(userId: number, updateProfileDto: UpdateProfileDto): Promise<UserClientResponse> {
    this.logger.log(`Updating profile for user ${userId}`);

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Check if email is being changed and if it's already taken
    if (updateProfileDto.email && updateProfileDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({ where: { email: updateProfileDto.email } });
      if (existingUser) {
        throw new ConflictException('Email is already taken by another user');
      }
    }

    // Update user fields
    Object.assign(user, updateProfileDto);
    user.updatedAt = new Date();

    const updatedUser = await this.userRepository.save(user);

    this.logger.log(`Profile updated successfully for user ${userId}`);

    return {
      id: updatedUser.id,
      full_name: updatedUser.full_name,
      email: updatedUser.email,
      phone_number: updatedUser.phone_number,
      location: updatedUser.location,
      bio: updatedUser.bio,
      avatar_url: updatedUser.avatar_url,
      is_active: updatedUser.is_active,
      created_at: updatedUser.createdAt.toISOString(),
      updated_at: updatedUser.updatedAt.toISOString(),
    };
  }

  /**
   * Change user password
   */
  async changePassword(userId: number, changePasswordDto: ChangePasswordDto): Promise<{ message: string }> {
    this.logger.log(`Changing password for user ${userId}`);

    const { currentPassword, newPassword, confirmPassword } = changePasswordDto;

    // Validate password confirmation
    if (newPassword !== confirmPassword) {
      throw new UnauthorizedException('New password and confirmation do not match');
    }

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    // Hash new password
    const saltRounds = 10;
    const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    user.password = hashedNewPassword;
    user.updatedAt = new Date();

    await this.userRepository.save(user);

    this.logger.log(`Password changed successfully for user ${userId}`);

    return {
      message: 'Password changed successfully',
    };
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId: number): Promise<UserClientResponse> {
    this.logger.log(`Getting profile for user ${userId}`);

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      phone_number: user.phone_number,
      location: user.location,
      bio: user.bio,
      avatar_url: user.avatar_url,
      is_active: user.is_active,
      created_at: user.createdAt.toISOString(),
      updated_at: user.updatedAt.toISOString(),
    };
  }

  /**
   * Generate JWT token
   */
  private generateToken(user: User): string {
    const payload = {
      sub: user.id,
      email: user.email,
      full_name: user.full_name,
    };
    return this.jwtService.sign(payload);
  }
}
