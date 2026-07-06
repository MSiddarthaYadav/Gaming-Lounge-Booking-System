package com.gaminglounge.backend.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.Tournament;
import com.gaminglounge.backend.repository.TournamentRepository;

@Service
public class ChatBotService {

    private static final Logger logger =
            LoggerFactory.getLogger(ChatBotService.class);

    private final TournamentRepository tournamentRepository;
    private final GeminiService geminiService;

    public ChatBotService(
            TournamentRepository tournamentRepository,
            GeminiService geminiService) {

        this.tournamentRepository = tournamentRepository;
        this.geminiService = geminiService;
    }

  public String getReply(String message) {

    if (message == null || message.isBlank()) {
       return geminiService.askGemini("""
You are the AI assistant for GameSphere Gaming Lounge.

Important rules:

- Never invent facilities.
- Only recommend things available in the lounge.
- The lounge has these gaming zones:
  • PS5 Arena
  • VR Zone
  • Gaming PCs
  • Racing Sims
  • Arcade Zone
  • Streaming Booth
  • Esports Arena
  • Party Gaming Room

- Food available:
  • Burgers
  • Pizza
  • Fries
  • Desserts
  • Energy Drinks

- If asked about games available, say the lounge has PS5 gaming, VR experiences, PC gaming, racing simulators and arcade games. Do NOT mention game titles unless the user specifically asks for recommendations.

- If you don't know something, politely say you don't have that information.

Keep replies under 80 words.

User:
""" + message);
    }

    String m = message.trim().toLowerCase();

    try {

        if (m.contains("offer")) {
            return offersReply();
        }

 if (m.contains("food")
        || m.contains("menu")
        || m.contains("pizza")
        || m.contains("burger")
        || m.contains("fries")
        || m.contains("drink")
        || m.contains("dessert")) {
            return foodReply();
        }

 if (m.contains("tournament")
        || m.contains("tournaments")
        || m.contains("competition")
        || m.contains("event")) {
            return tournamentReply();
        }

if (m.contains("booking")
        || m.contains("book")
        || m.contains("reserve")
        || m.contains("slot")
        || m.contains("session")) {
            return bookingReply();
        }

   if (m.contains("contact")
        || m.contains("admin")
        || m.contains("email")
        || m.contains("phone")) {
            return contactReply();
        }

   return geminiService.askGemini("""
You are the AI assistant for GameSphere Gaming Lounge.

Available Gaming Zones:
- PS5 Arena
- VR Zone
- Gaming PCs
- Racing Sims
- Arcade Zone
- Streaming Booth
- Esports Arena
- Party Gaming Room

Food Available:
- Burgers
- Pizza
- Fries
- Desserts
- Energy Drinks

Rules:
- You are answering for GameSphere Gaming Lounge only.
- Never invent facilities or services.
- Never recommend game titles unless the user specifically asks for examples.
- If someone asks "what should I play?", recommend one of the available gaming zones.
- Keep replies under 60 words.
- Reply in plain text only (no Markdown like **bold**, *, or #).

User:
""" + message);
    } catch (Exception e) {

        logger.error("Chatbot Error", e);

        return "Sorry, something went wrong.";
    }
}
    private String offersReply() {

        return """
🎁 Current Offers

🔥 GAME10 – Get 10% OFF on Gaming Sessions

🍔 FOOD20 – Get 20% OFF on Food Orders

🎂 BDAY50 – Enjoy 50% OFF on Your Birthday

🌙 NIGHT15 – Save 15% on Night Gaming After 10 PM

⚡ WEEKEND45 – Special Weekend Gaming Discount

👉 Open the Offers page to view all available deals and combos.
""";
    }

    private String foodReply() {

        return """
🍕 Food Menu

We have burgers, pizzas, fries, desserts, energy drinks and much more.

🔥 Customer Favorites:
• Gamer Burger
• Neon Pepperoni Pizza
• Loadout Fries
• Chocolate Brownie

👉 Open the Food Menu page to view all items and order instantly.
""";
    }

    private String tournamentReply() {

        List<Tournament> list = tournamentRepository.findAll();

        if (list.isEmpty()) {

            return """
🏆 Tournaments

No tournaments are available right now.

👉 Check back soon for upcoming events.
""";
        }

        StringBuilder sb = new StringBuilder();

        sb.append("🏆 Upcoming Tournaments\n\n");

        for (Tournament t : list) {

            sb.append("🎮 ")
              .append(t.getTitle())
              .append("\n");
        }

        sb.append("\n👉 Visit the Tournaments page to register.");

        return sb.toString();
    }

    private String bookingReply() {

        return """
🎮 Booking a session is easy!

1. Go to the Reserve page.
2. Select your favorite gaming zone.
3. Choose your preferred date & time.
4. Confirm your booking.

Need help? Contact our admin team.
""";
    }

    private String contactReply() {

        return """
📧 Email:
gamesphere.lounge@gmail.com

🎮 Need help with bookings, tournaments, food orders, or offers?

We're happy to help!
""";
    }
}