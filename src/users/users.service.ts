import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User, UserWithoutPassword } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCnt = 0;

  constructor() {
    void this.seedAdmin();
  }

  private async seedAdmin(): Promise<void> {
    const hashedPassword = await bcrypt.hash('admin', 10);
    this.users.push({
      id: ++this.idCnt,
      email: 'admin@gmail.com',
      password: hashedPassword,
      role: 'admin',
    });
  }

  findAll(): UserWithoutPassword[] {
    return this.users.map(({ password: _, ...user }) => user);
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  async create(createUserDto: CreateUserDto): Promise<UserWithoutPassword>;
  async create(
    email: string,
    password: string,
    role?: string,
  ): Promise<UserWithoutPassword>;
  async create(
    emailOrDto: string | CreateUserDto,
    password?: string,
    role = 'user',
  ): Promise<UserWithoutPassword> {
    let email: string;
    let pwd: string;
    let userRole: string;

    if (typeof emailOrDto === 'string') {
      email = emailOrDto;
      pwd = password!;
      userRole = role;
    } else {
      email = emailOrDto.email;
      pwd = emailOrDto.password;
      userRole = emailOrDto.role || 'user';
    }

    const existingUser = this.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(pwd, 10);
    const user: User = {
      id: ++this.idCnt,
      email,
      password: hashedPassword,
      role: userRole,
    };
    this.users.push(user);

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  findOne(id: number): UserWithoutPassword | undefined {
    const user = this.users.find((u) => u.id === id);
    if (!user) return undefined;
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async update(
    id: number,
    updateUserDto: UpdateUserDto,
  ): Promise<UserWithoutPassword> {
    const userIndex = this.users.findIndex((u) => u.id === id);
    if (userIndex === -1) {
      throw new NotFoundException('User not found');
    }

    const updateData: Partial<User> = {};
    if (updateUserDto.email) updateData.email = updateUserDto.email;
    if (updateUserDto.password) {
      updateData.password = await bcrypt.hash(updateUserDto.password, 10);
    }
    if (updateUserDto.role) updateData.role = updateUserDto.role;

    this.users[userIndex] = { ...this.users[userIndex], ...updateData };
    const { password: _, ...userWithoutPassword } = this.users[userIndex];
    return userWithoutPassword;
  }

  remove(id: number): UserWithoutPassword {
    const inx = this.users.findIndex((u) => u.id === id);
    if (inx === -1) {
      throw new NotFoundException('User not found');
    }

    const user = this.users[inx];
    this.users.splice(inx, 1);
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
