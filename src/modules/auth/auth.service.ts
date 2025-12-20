import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthRepository } from './auth.respository';
import { JwtService } from '@nestjs/jwt';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private authRepository: AuthRepository,
        private jwtService: JwtService

    ) { }
    async login(body: { email: string, password: string }) {
        try {
            const userData = await this.authRepository.findUserByEmail(body.email);

            const isPasswordValid = await bcrypt.compare(
                body.password,
                userData.password,
              );

            if (!userData || !isPasswordValid) {
                throw new UnauthorizedException('Invalid email or password');
            }

            const payload = {
                userId: userData.id,
                role: userData.role,
            };

            const token = this.jwtService.sign(payload);
            return {
                token,
            };
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async addSchools(body: { name: string, address: string, phone: string, email: string }) {
        try {
            const school = await this.authRepository.addSchool(body);
            
            const length = 12
            const chars =
                'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!%*?&';
            const bytes = crypto.randomBytes(length);

            let password = '';

            for (let i = 0; i < length; i++) {
                password += chars[bytes[i] % chars.length];
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await this.authRepository.addUser({ ...body, role: 'SCHOOL_ADMIN', school_id: school.id, password: hashedPassword });
            return {
                school,
                user,
            };
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async getSchools() {
        try {
            const schools = await this.authRepository.getSchools();
            return schools;
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async activateDeactivateSchool(body: { School_id: number }) {
        try {
            const school = await this.authRepository.activateDeactivateSchool(body);
            return school;
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }


}
