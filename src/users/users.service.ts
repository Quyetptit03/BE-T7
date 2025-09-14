import { Injectable, Logger } from "@nestjs/common";
import { CreateUserInputDto } from "./dto/create-account.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { EUserRole, User } from "./entities/user.entity";
import { Repository } from "typeorm";
import { hashPassword } from "src/utils/hash-password";

@Injectable()
export class UsersService {
    private readonly logger = new Logger(UsersService.name);

    constructor(
        @InjectRepository(User)
        private readonly users: Repository<User>,
    ) {
        
    }

    async signup(dto: CreateUserInputDto) {
        try {
            const {email, name, password} = dto;

            //kiểm tra user có tồn tại chưa
            const exists = await this.users.findOne({
                where: {
                    email,
                }
            });

            if(exists) {
                return {
                    success: false,
                    error: 'Email already exists',
                }
            }

            const hashedPassword = await hashPassword(password);

            const users = this.users.create({
                email: email,
                name: name,
                password: hashedPassword,
                role: EUserRole.USER,
            });

            await this.users.save(users);

            return users;
        } catch (error) {
            return {
                success: false,
                error: error.message
            }
        }
    }
    
}
