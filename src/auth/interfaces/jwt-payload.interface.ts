export interface JwtPayload {
  email: string;
  sub: number;
  role: string;
}

export interface RequestUser {
  userId: number;
  email: string;
  role: string;
}
