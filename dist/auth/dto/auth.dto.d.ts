export declare class RegisterDto {
    full_name: string;
    email: string;
    password: string;
    phone_number: string;
    location: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthResponseDto {
    user: {
        id: number;
        full_name: string;
        email: string;
        phone_number: string;
        location: string;
        createdAt: Date;
        updatedAt: Date;
    };
    token: string;
}
