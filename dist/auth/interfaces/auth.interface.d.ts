export interface UserClient {
    id: number;
    full_name: string;
    email: string;
    password: string;
    phone_number: string;
    location: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface UserClientResponse {
    id: number;
    full_name: string;
    email: string;
    phone_number: string;
    location: string;
    bio?: string;
    avatar_url?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}
export interface JwtPayload {
    sub: number;
    email: string;
    full_name: string;
    iat?: number;
    exp?: number;
}
