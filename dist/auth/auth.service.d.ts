import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UserClientResponse } from './interfaces/auth.interface';
import { User } from './entities/user.entity';
export declare class AuthService {
    private readonly userRepository;
    private readonly jwtService;
    private readonly logger;
    constructor(userRepository: Repository<User>, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        user: UserClientResponse;
        token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: UserClientResponse;
        token: string;
    }>;
    validateUser(payload: any): Promise<UserClientResponse | null>;
    updateProfile(userId: number, updateProfileDto: UpdateProfileDto): Promise<UserClientResponse>;
    changePassword(userId: number, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    getUserProfile(userId: number): Promise<UserClientResponse>;
    private generateToken;
}
