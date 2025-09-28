import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
export declare class AuthController {
    private readonly authService;
    private readonly logger;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        user: import("./interfaces/auth.interface").UserClientResponse;
        token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: import("./interfaces/auth.interface").UserClientResponse;
        token: string;
    }>;
    getProfile(req: any): Promise<{
        user: import("./interfaces/auth.interface").UserClientResponse;
    }>;
    updateProfile(req: any, updateProfileDto: UpdateProfileDto): Promise<{
        message: string;
        user: import("./interfaces/auth.interface").UserClientResponse;
    }>;
    changePassword(req: any, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    guestAccess(): Promise<{
        message: string;
        features: {
            browseCars: boolean;
            searchCars: boolean;
            viewCarDetails: boolean;
            saveFavorites: boolean;
            contactDealer: boolean;
            requestImport: boolean;
        };
    }>;
}
