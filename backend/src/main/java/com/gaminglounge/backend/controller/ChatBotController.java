package com.gaminglounge.backend.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.dto.ChatRequest;
import com.gaminglounge.backend.dto.ChatResponse;
import com.gaminglounge.backend.service.ChatBotService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/chatbot", produces = MediaType.APPLICATION_JSON_VALUE)
public class ChatBotController {

    private static final Logger logger = LoggerFactory.getLogger(ChatBotController.class);

    private final ChatBotService chatBotService;

    public ChatBotController(ChatBotService chatBotService) {
        this.chatBotService = chatBotService;
    }

    @PostMapping(path = "/message", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ChatResponse> message(@RequestBody ChatRequest request) {
        try {
            String reply = chatBotService.getReply(request != null ? request.getMessage() : null);
            return ResponseEntity.ok(new ChatResponse(reply));
        } catch (Exception e) {
            logger.error("Unhandled error in chatbot endpoint", e);
            return ResponseEntity.status(500)
                    .body(new ChatResponse("Sorry, an error occurred while processing your request."));
        }
    }
}
