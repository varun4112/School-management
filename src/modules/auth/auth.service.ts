import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthRepository } from './auth.respository';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private authRepository: AuthRepository,
        private jwtService: JwtService
    
    ) { }
    async login(body: { email: string, password: string }) {
        try {
            const userData = await this.authRepository.findUserByEmail(body.email);
            console.log("userdata in service login", userData)

            if (!userData) {
                throw new UnauthorizedException('Invalid email or password');
            }

            if(userData.password !== body.password) {
                throw new UnauthorizedException('Invalid password');
            }

            const payload = {
                userId: userData.id,
                role: userData.role,
            };

            const accessToken = this.jwtService.sign(payload);
            return {
                accessToken,
            };
        }
        catch (error) {
            console.log("error.message in service login", error.message)
            throw new BadRequestException(error.message);
        }
    }

    async addSchools(body: { name: string }) {
        try {
            const school = await this.authRepository.addSchool(body);
            return school;
        }
        catch (error) {
            console.log("error.message in service addSchools", error.message)
            throw new BadRequestException(error.message);
        }
    }


}
