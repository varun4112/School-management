import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class AuthRepository {
  constructor(private prisma: PrismaService) {}

  async findUserByEmail(email: string): Promise<any> {
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        SELECT id, role, password FROM "User" WHERE email = ${email} AND is_active = true LIMIT 1
      `;
      return result[0] || null;
    }
    catch(error) {
      console.log("error.message in findUserByEmail", error.message)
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
    catch(error) {
      throw new Error(error.message);
    }
  }

  async addSchool(body: { name: string }): Promise<any> {
    console.log("body", body)
    try {
      const result = await this.prisma.$queryRaw<any[]>` 
        INSERT INTO "School" (name, "createdAt", "updatedAt", "is_active")
        VALUES (${body.name}, NOW(), NOW(), true)
        RETURNING *
      `;
      return result[0] || null;
    }
    catch(error) {
      throw new Error(error.message);
    }
  }
}