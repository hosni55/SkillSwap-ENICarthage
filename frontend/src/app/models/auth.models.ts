export interface AuthenticationRequest {
    email: string;
    password: string;
}

export interface AuthenticationResponse {
    accessToken: string;
    refreshToken: string;
    userId: number;
    universityId?: number;
    universityName?: string;
    universityShortName?: string;
    email: string;
    fullName: string;
    role: string;
    credits?: number;
    averageRating?: number;
    totalSessions?: number;
    department?: string;
    year?: string;
    profilePicture?: string;
}

export interface RegisterRequest {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    studentId: string;
    universityId: number;
    department: string;
    year: string;
}
export interface University {
    id: number;
    name: string;
    shortName: string;
    emailDomain: string;
    autoVerify: boolean;
}
