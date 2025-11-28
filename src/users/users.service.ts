import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

interface User {
  id: number;
  email: string;
  password: string;
  role: string;
}
@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, email: 'admin', password: 'admin123', role: 'admin' },
    { id: 2, email: 'user', password: 'user123', role: 'user' },
  ];
  private idCnt = 1;
  constructor() {
    this.seedAdmin();
  }
  async seedAdmin() {
    const hashed = await bcrypt.hash('admin', 10);
    this.users.push({
      id: 1,
      email: 'admin@gmail.com',
      password: hashed,
      role: 'admin',
    });
    this.idCnt++;
  }
  async findAll() {
    return this.users;
  }

  async create(email: string, password: string, role = 'user') {
    const hashed = await bcrypt.hash(password, 10);
    const user: User = {
      id: this.idCnt + 1,
      email,
      password: hashed,
      role,
    };
    this.users.push(user);
  }

  async findOne(id: number) {
    return this.users.find((u) => u.id === id);
  }

  update(id: number, data: Partial<Omit<User, 'id'>>) {
    const user = this.users.findIndex((u) => u.id == id);
    Object.assign(user, data);
    return user;
  }

  remove(id: number) {
    const inx = this.users.findIndex((u) => u.id === id);
    if (inx == -1) throw new NotFoundException('user not found');
  
    const user = this.users[inx];
    this.users.splice(inx, 1);
    return user;
  }
}
