package com.aurora.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

@Slf4j
@Service
@ConditionalOnProperty(name = "aurora.keep-alive.enabled", havingValue = "true", matchIfMissing = true)
public class KeepAliveService {

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    @Value("${aurora.keep-alive.target-url:https://aurora-backend-s66d.onrender.com/api/health}")
    private String targetUrl;

    @Scheduled(fixedRate = 600000, initialDelay = 120000)
    public void pingSelf() {
        if (targetUrl == null || targetUrl.isBlank() || targetUrl.contains("localhost")) {
            return;
        }

        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(targetUrl))
                    .timeout(Duration.ofSeconds(10))
                    .header("User-Agent", "AuroraKeepAlive/1.0")
                    .GET()
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            log.info("[KeepAlive] Origin ping to {} returned status {}", targetUrl, response.statusCode());
        } catch (Exception e) {
            log.warn("[KeepAlive] Non-blocking ping to {} encountered: {}", targetUrl, e.getMessage());
        }
    }
}
