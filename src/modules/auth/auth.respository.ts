import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class AuthRepository {
  constructor(private prisma: PrismaService) { }

  async findUserByEmail(email: string): Promise<any> {
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        SELECT id, role, password FROM "User" WHERE email = ${email} AND is_active = true LIMIT 1
      `;
      return result[0] || null;
    }
    catch (error) {
      throw new Error(error.message);
    }
  }

  async findUserById(id: number): Promise<any | null> {
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        SELECT id, email, role, school_id FROM "User" WHERE id = ${id} AND is_active = true LIMIT 1
      `;
      return result[0] || null;
    }
    catch (error) {
      throw new Error(error.message);
    }
  }

  async addSchool(body: { name: string, address: string, phone: string, email: string }): Promise<any> {
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        INSERT INTO "School" (name, address, phone, "createdAt", "updatedAt", "is_active")
        VALUES (${body.name}, ${body.address}, ${body.phone}, NOW(), NOW(), true)
        RETURNING *
      `;
      return result[0] || null;
    }
    catch (error) {
      throw new Error(error.message);
    }
  }

  async getSchools() {
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        SELECT * FROM "School" WHERE is_active = true
      `;
      return result || null;
    }
    catch (error) {
      throw new Error(error.message);
    }
  }

  async addUser(body: { name: string, email: string, password: string, role: string, school_id: number }): Promise<any> {
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        INSERT INTO "User" (name, email, password, role, school_id, "createdAt", "updatedAt", "is_active")
        VALUES (${body.name}, ${body.email}, ${body.password}, ${body.role}, ${body.school_id}, NOW(), NOW(), true)
        RETURNING *
      `;
      return result[0] || null;
    }
    catch (error) {
      throw new Error(error.message);
    }
  }


  async activateDeactivateSchool(body: { School_id : number }): Promise<any> {
    try{
      const result = await this.prisma.$queryRaw<any[]>`
      UPDATE "School"
      SET is_active = NOT is_active
      WHERE id = ${body.School_id}
      RETURNING *
      `

    if(result[0].is_active == true){
      return {"Response": "School activated succesfully"}
    }
      
    return {"Response": "School deactivated succesfully"}
    }
    catch(error){
      throw new Error(error.message);
    }
  }
}