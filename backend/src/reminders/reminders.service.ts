import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Injectable()
export class RemindersService {
  constructor(private prisma: PrismaService) {}

  async list(userId = 1) {
    return this.prisma.reminder.findMany({ where: { userId }, include: { pet: true }});
  }

  async create(data: { userId: number; petId: number; title: string; when: string }) {
    return this.prisma.reminder.create({
      data: {
        userId: data.userId,
        petId: data.petId,
        title: data.title,
        when: new Date(data.when)
      }
    });
  }
}
