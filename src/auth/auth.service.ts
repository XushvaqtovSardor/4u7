import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/login.dto';
import { UpdateAuthDto } from './dto/register.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  create(private usersService:UsersService,
    private jwtService:JwtService
  ) {}
  async validateUser(username:string,password:string){
    const user=await this.usersService.findByUsername
  }
  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
