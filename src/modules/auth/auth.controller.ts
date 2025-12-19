import { BadRequestException, Controller, Get, Post, Body, UseGuards, Req, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { addSchoolDto, LoginDto } from './auth.dto';
import { JwtAuthGuard } from './guard/jwt-auth.guard';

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
            console.log("error.message in controller login", error.message)
            throw new BadRequestException(error.message);
        }
    }

    @Get('schools')
    @UseGuards(JwtAuthGuard)
    async addSchools(@Req() req: any) {
        try {
            // const schools = await this.authService.getSchools();
            // return schools;
        }
        catch (error) {
            console.log("error.message in controller getSchools", error.message)
            throw new BadRequestException(error.message);
        }
    }

    @Get('add_schools')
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
            console.log("error.message in controller getSchools", error.message)
            throw new BadRequestException(error.message);
        }
    }
}
