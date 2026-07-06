package com.gaminglounge.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.gaminglounge.backend.dto.OrderEmailRequest;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    private static final Logger logger =
            LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendEmail(
            String to,
            String subject,
            String body) {

        SimpleMailMessage message =
                new SimpleMailMessage();

        message.setTo(to);
        message.setSubject(subject);
        message.setText(body);

        mailSender.send(message);
    }

    public void sendHtmlEmail(
            String to,
            String subject,
            String htmlContent)
            throws MessagingException {

        MimeMessage message =
                mailSender.createMimeMessage();

        MimeMessageHelper helper =
                new MimeMessageHelper(
                        message,
                        true,
                        "UTF-8");

        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(htmlContent, true);

        mailSender.send(message);
    }

    @Async
    public void sendOrderConfirmation(
            OrderEmailRequest request) {

        String bookingsHtml = "";
        String foodsHtml = "";
        String tournamentsHtml = "";

        // Gaming Bookings Section
        if (request.getBookings() != null &&
                !request.getBookings().isEmpty()) {

            StringBuilder bookingCards = new StringBuilder();

            for (String booking : request.getBookings()) {

                bookingCards.append("""
                    <div style="
                    background:#1e293b;
                    border:1px solid #334155;
                    border-left:4px solid #38bdf8;
                    border-radius:6px;
                    padding:16px;
                    margin-bottom:12px;
                    color:#f1f5f9;
                    font-size:15px;
                    line-height:1.6;
                    box-shadow:inset 0 0 10px rgba(56,189,248,0.05);">
                    """)
                    .append(booking)
                    .append("""
                    </div>
                    """);
            }

            bookingsHtml = """
                <div style="margin-top:24px;">

                    <h3 style="
                    color:#38bdf8;
                    margin:0 0 12px 0;
                    font-size:18px;
                    font-weight:700;
                    text-transform:uppercase;
                    letter-spacing:0.5px;">
                    🎮 Gaming Session
                    </h3>

                    %s

                </div>
                """.formatted(bookingCards.toString());
        }

        // Food Orders Section
        if (request.getFoods() != null &&
                !request.getFoods().isEmpty()) {

            StringBuilder foodCards = new StringBuilder();

            for (String food : request.getFoods()) {

                foodCards.append("""
                    <div style="
                    background:#1e293b;
                    border:1px solid #334155;
                    border-left:4px solid #34d399;
                    border-radius:6px;
                    padding:16px;
                    margin-bottom:12px;
                    color:#f1f5f9;
                    font-size:15px;
                    line-height:1.6;
                    box-shadow:inset 0 0 10px rgba(52,211,153,0.05);">
                    """)
                    .append(food)
                    .append("""
                    </div>
                    """);
            }

            foodsHtml = """
                <div style="margin-top:24px;">

                    <h3 style="
                    color:#34d399;
                    margin:0 0 12px 0;
                    font-size:18px;
                    font-weight:700;
                    text-transform:uppercase;
                    letter-spacing:0.5px;">
                    🍔 FOOD ORDERS
                    </h3>

                    %s

                </div>
                """.formatted(foodCards.toString());
        }

        // Tournament Section
        if (request.getTournaments() != null &&
                !request.getTournaments().isEmpty()) {

            StringBuilder tournamentCards = new StringBuilder();

            for (String tournament : request.getTournaments()) {

                tournamentCards.append("""
                    <div style="
                    background:#1e293b;
                    border:1px solid #334155;
                    border-left:4px solid #fbbf24;
                    border-radius:6px;
                    padding:16px;
                    margin-bottom:12px;
                    color:#f1f5f9;
                    font-size:15px;
                    line-height:1.6;
                    box-shadow:inset 0 0 10px rgba(251,191,36,0.05);">
                    """)
                    .append(tournament)
                    .append("""
                    </div>
                    """);
            }

            tournamentsHtml = """
                <div style="margin-top:24px;">

                    <h3 style="
                    color:#fbbf24;
                    margin:0 0 12px 0;
                    font-size:18px;
                    font-weight:700;
                    text-transform:uppercase;
                    letter-spacing:0.5px;">
                    🏆 Tournament Registrations
                    </h3>

                    %s

                </div>
                """.formatted(tournamentCards.toString());
        }

        String html = """
        <!DOCTYPE html>
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                @media only screen and (max-width: 600px) {
                    .email-body {
                        padding: 15px 10px !important;
                    }
                    .email-section {
                        padding: 25px 20px !important;
                    }
                }
            </style>
        </head>

        <body class="email-body" style="
        margin:0;
        padding:40px 20px;
        background:#020617;
        font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">

        <div style="
        width:100%%;
        box-sizing:border-box;
        background:#0f172a;
        border:1px solid #1e293b;
        border-radius:12px;
        box-shadow:0 0 20px rgba(56,189,248,0.1);
        overflow:hidden;">

        <!-- HEADER -->
        <div class="email-section" style="
        background:#0b1120;
        border-bottom:2px solid #38bdf8;
        padding:35px 40px;
        text-align:center;">

                        <div style="
            color:#f8fafc;
            font-size:28px;
            font-weight:800;
            letter-spacing:1px;
            text-transform:uppercase;">
                        <span style="color:#38bdf8;">🎮 GAME</span>SPHERE
                        </div>

                        <div style="
            color:#94a3b8;
            font-size:14px;
            margin-top:8px;
            letter-spacing:0.5px;">
                        PREMIUM GAMING LOUNGE
                        </div>

        </div>

        <!-- BODY -->
        <div class="email-section" style="padding:40px;background:#0b1120;">

            <div style="
            display:inline-block;
            background:rgba(52,211,153,0.1);
            color:#34d399;
            padding:8px 16px;
            border-radius:4px;
            font-size:13px;
            font-weight:700;
            letter-spacing:1px;
            text-transform:uppercase;
            margin-bottom:24px;
            border:1px solid rgba(52,211,153,0.3);">
            ✓ Mission Accomplished: Order Confirmed
            </div>

            <h1 style="
            margin:0 0 10px 0;
            color:#f8fafc;
            font-size:24px;
            font-weight:700;">
            Player %s, you're locked in! 🚀
            </h1>

            <p style="
            margin:0 0 30px 0;
            color:#94a3b8;
            font-size:16px;
            line-height:1.6;">
            Payment successfully processed. Your session details are generated and secured below. Get ready to dominate.
            </p>

            %s

            %s

            %s

            <!-- PAYMENT CARD -->

            <div style="
            margin-top:40px;
            background:#1e293b;
            border:1px solid #334155;
            border-radius:8px;
            padding:24px;">

                <h3 style="
                margin:0 0 20px 0;
                color:#f8fafc;
                font-size:18px;
                font-weight:700;
                text-transform:uppercase;
                letter-spacing:0.5px;">
                💳 Transaction Data
                </h3>

                <table width="100%%"
                       style="color:#cbd5e1;font-size:15px;border-collapse:collapse;">

                    <tr>
                        <td style="padding:12px 0;border-bottom:1px solid #334155;">
                            Payment Core
                        </td>

                        <td align="right" style="padding:12px 0;border-bottom:1px solid #334155;font-weight:600;color:#f8fafc;">
                            %s
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:12px 0;border-bottom:1px solid #334155;">
                            Network Status
                        </td>

                        <td align="right" style="padding:12px 0;border-bottom:1px solid #334155;color:#34d399;font-weight:600;">
                            Verified & Secure
                        </td>
                    </tr>

                    <tr>
                        <td style="
                        padding-top:20px;
                        color:#f8fafc;
                        font-weight:700;
                        font-size:16px;">
                        Total Credits
                        </td>

                        <td align="right"
                            style="
                            padding-top:20px;
                            color:#38bdf8;
                            font-weight:800;
                            font-size:24px;">
                        ₹%.2f
                        </td>
                    </tr>

                </table>

            </div>

        </div>

        <!-- FOOTER -->
        <div class="email-section" style="
        background:#0b1120;
        border-top:1px solid #1e293b;
        padding:30px 40px;
        text-align:center;">

            <p style="
            margin:0 0 10px 0;
            color:#f8fafc;
            font-size:15px;
            font-weight:600;
            letter-spacing:0.5px;">
            GAME ON.
            </p>

            <p style="
            margin:0;
            color:#64748b;
            font-size:13px;
            line-height:1.7;">
            Need backup? Contact Support at<br>
            <a href="mailto:gamesphere.lounge@gmail.com" style="color:#38bdf8;text-decoration:none;font-weight:600;">gamesphere.lounge@gmail.com</a>
            </p>

        </div>

        </div>

        </body>
        </html>
        """.formatted(
                request.getUsername(),
                bookingsHtml,
                foodsHtml,
                tournamentsHtml,
                request.getPaymentMethod(),
                request.getTotal()
        );

        try {

            sendHtmlEmail(
                    request.getEmail(),
                    "🎮 GameSphere Order Confirmation",
                    html);

        } catch (MessagingException e) {

            logger.error(
                    "Failed to send order confirmation email to {}",
                    request.getEmail(),
                    e);
        }
    }
}
