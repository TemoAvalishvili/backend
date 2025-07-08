import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class AuthService {
  async register(data: { email: string; password: string; name: string }) {
    const user = await prisma.user.create({ data });
    return { id: user.id };
  }

  async login(data: { email: string; password: string }) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user || user.password !== data.password) {
      throw new Error('Invalid credentials');
    }

    const { id, email, name } = user;
    return { id, email, name };
  }
}
