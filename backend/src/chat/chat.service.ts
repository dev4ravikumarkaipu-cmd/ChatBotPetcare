import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import "dotenv/config";
import OpenAI from "openai";

type PetSummary = {
  id: number;
  name: string;
  species: string;
  breed?: string;
  weightKg?: number;
};

@Injectable()
export class ChatService {
  private openai: OpenAI;

  constructor(private prisma: PrismaService) {
    // Initialize OpenAI client
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY, // Store in .env
    });
  }

  private normalize(text: string) {
    return text.toLowerCase();
  }

  private async getPetSummary(petId?: number): Promise<PetSummary | null> {
    if (!petId) return null;
    const p = await this.prisma.pet.findUnique({ where: { id: petId } });
    if (!p) return null;
    return {
      id: p.id,
      name: p.name,
      species: p.species,
      breed: p.breed ?? undefined,
      weightKg: p.weightKg ?? undefined,
    };
  }

  private urgentCheck(text: string) {
    const urgent = [
      "blood",
      "difficulty breathing",
      "seizure",
      "collapse",
      "unconscious",
      "not breathing",
    ];
    return urgent.some((u) => text.includes(u));
  }

  private async vetSearch(query: string): Promise<any[]> {
    // Future: replace this with a real vet API
    const MOCK_CLINICS = [
      {
        id: "c1",
        name: "Happy Paws Vet Clinic",
        address: "12 Bark Street, Demo City",
        phone: "555-0101",
      },
      {
        id: "c2",
        name: "PetCare Animal Hospital",
        address: "45 Meow Lane, Demo City",
        phone: "555-0202",
      },
    ];
    if (query.includes("near") || query.includes("city")) return MOCK_CLINICS;
    return MOCK_CLINICS;
  }

  public async respond({
    userId = 1,
    petId,
    message,
  }: {
    userId?: number;
    petId?: number;
    message: string;
  }) {
    const text = this.normalize(message);
    const pet = await this.getPetSummary(petId);

    // 🧾 Save user message to DB
    await this.prisma.chatMessage.create({
      data: {
        userId,
        petId,
        sender: "user",
        text: message,
      },
    });

    // Urgent case detection
    if (this.urgentCheck(text)) {
      const reply = `⚠️ This sounds urgent — please contact an emergency vet immediately. I can help you find nearby emergency clinics if you share your city name.`;

      await this.prisma.chatMessage.create({
        data: { userId, petId, sender: "bot", text: reply },
      });

      return reply;
    }

    // Vet search
    if (text.includes("vet") || text.includes("clinic") || text.includes("find vet")) {
      const results = await this.vetSearch(text);
      const reply = results.length
        ? `🐾 I found these clinics:\n${results
            .map((r) => `• ${r.name} — ${r.address} (Phone: ${r.phone})`)
            .join("\n")}\nWould you like directions or contact info?`
        : `I couldn't find any clinics in my current database. Please specify your city or enable location.`;

      await this.prisma.chatMessage.create({
        data: { userId, petId, sender: "bot", text: reply },
      });

      return reply;
    }

    // Dynamic AI-Powered Chat
    const petContext = pet
      ? `Pet Info: ${pet.name}, a ${pet.species}${
          pet.breed ? ` (${pet.breed})` : ""
        } weighing around ${pet.weightKg ?? "unknown"} kg.`
      : "No pet info provided.";

    const prompt = `
You are an expert veterinary assistant named "PetCare AI".
Provide accurate, empathetic, and actionable advice about pets’ health, feeding, vaccinations, grooming, and general well-being.

Context:
${petContext}

User says: "${message}"

Your answer should:
- Be friendly and concise.
- Use emojis occasionally (🐾, 🐶, 🐱, ❤️) when appropriate.
- Warn the user to contact a vet if symptoms seem serious.
`;

    const completion = await this.openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 300,
    });

    const aiReply =
      completion.choices[0].message?.content?.trim() ||
      "I'm sorry, I couldn’t understand that. Could you please rephrase?";

    //  Save AI reply to DB
    await this.prisma.chatMessage.create({
      data: { userId, petId, sender: "bot", text: aiReply },
    });

    return aiReply;
  }

  // 🕘 Retrieve chat history
  public async getChatHistory(userId: number) {
    return this.prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
    });
  }
}
