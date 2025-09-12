import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateUserInputDto } from './dto/create-account.dto';

@Controller('users')
@ApiTags('[Users] Users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Create user
  @Post('signup')
  @ApiOperation({
    summary: 'Signup',
  })
  async signup(
    @Body() dto: CreateUserInputDto
  ) {
    return this.usersService.signup(dto);
  }
}
