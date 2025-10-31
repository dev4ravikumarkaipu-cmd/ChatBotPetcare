import { Controller, Get, Post, Body, Query } from "@nestjs/common";
import { RemindersService } from "./reminders.service";

@Controller("api/reminders")
export class RemindersController {
  constructor(private remindersService: RemindersService) {}

  @Get()
  async list(@Query("userId") userId?: number) {
    const uid = Number(userId || 1);
    const reminders = await this.remindersService.list(uid);
    return { reminders };
  }

  @Post()
  async create(@Body() body: any) {
    const { userId, petId, title, when } = body;
    if (!userId || !petId || !title || !when) return { error: "userId, petId, title, when required" };
    const reminder = await this.remindersService.create(body);
    return { reminder };
  }
}
