import { BadRequestException, Controller, Get, Post, Body, UseGuards, Req, UnauthorizedException, Patch } from '@nestjs/common';
import { AuthService } from './auth.service';
import { addSchoolDto, LoginDto, activateDeactivateSchoolDto } from './auth.dto';
import { JwtAuthGuard } from './guard/jwt-auth.guard';
import { SkipThrottle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}
    @Post('login')
    async login(@Body() dto:LoginDto) {
        try {
            const token = await this.authService.login(dto);
            return token;
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Get('list_schools')
    @UseGuards(JwtAuthGuard)
    async addSchools(@Req() req: any) {
        try {
            const schools = await this.authService.getSchools();
            return schools;
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Post('add_schools')
    @UseGuards(JwtAuthGuard)
    async getSchools(@Req() req: any, @Body() dto: addSchoolDto) {
        try {
            if(req.user.role !== 'SUPER_ADMIN') {
                throw new UnauthorizedException('You are not authorized to add schools');
            }
            const schools = await this.authService.addSchools(dto);
            return schools;
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Patch('activate_deactivate_school')
    @UseGuards(JwtAuthGuard)
    async activateDeactivateSchool(@Req() req: any, @Body() dto: activateDeactivateSchoolDto) {
        try {
            if(req.user.role != 'SUPER_ADMIN') {
                throw new UnauthorizedException('You are not authorized to activate or deactivate schools');
            }
            const schools = await this.authService.activateDeactivateSchool(dto);
            return schools;
        }
        catch (error) {
            throw new BadRequestException(error.message);
        }
    }
}
