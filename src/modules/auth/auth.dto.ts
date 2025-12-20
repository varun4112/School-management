import { IsEmail,IsNotEmpty,IsString,MinLength,MaxLength,IsNumber } from "class-validator";


export class LoginDto {
    @IsEmail()
    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(255)
    password: string;
}

export class addSchoolDto{
    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    name: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    address: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    phone: string;

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    email: string;
}

export class activateDeactivateSchoolDto{
    @IsNotEmpty()
    @IsNumber()
    School_id: number;
}