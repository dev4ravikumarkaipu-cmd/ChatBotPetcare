import { Controller, Post, Body, Param, Get } from "@nestjs/common";
import { ChatService } from "./chat.service";
import { ChatRequestDto } from "./dto/chat-request.dto";

@Controller("api/chat")
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Post()
  async chat(@Body() body: ChatRequestDto) {
    const { userId = 1, petId, message } = body;
    try {
      const reply = await this.chatService.respond({ userId, petId, message });
      return { reply };
    } catch (err) {
      console.error(err);
      return { error: "AI error" };
    }
  }


  @Get("history/:userId")
async getChatHistory(@Param("userId") userId: string) {
  return this.chatService.getChatHistory(Number(userId));
}

}
