package com.example.petReach.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class RateLimitFilter implements Filter {

    private final Map<String, RateInfo> requestCounts = new ConcurrentHashMap<>();
    private static final int MAX_REQUESTS_PER_MINUTE = 120;
    private static final int MAX_AUTH_REQUESTS_PER_MINUTE = 5;

    @Scheduled(fixedRate = 300_000)
    public void cleanupStaleEntries() {
        long now = System.currentTimeMillis();
        requestCounts.entrySet().removeIf(e -> now - e.getValue().windowStart > 120_000);
    }

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String clientIp = getClientIp(req);
        String path = req.getRequestURI();

        int limit = MAX_REQUESTS_PER_MINUTE;
        if (path.startsWith("/auth/login") || path.startsWith("/auth/signup") || path.startsWith("/auth/forgot-password")) {
            limit = MAX_AUTH_REQUESTS_PER_MINUTE;
        } else if (path.startsWith("/api/email") || path.startsWith("/client/book") || path.startsWith("/client/cancel")) {
            limit = 10;
        } else if (path.startsWith("/api/analytics/track-view") || path.contains("check-username")) {
            limit = 20;
        }

        String key = clientIp + ":" + getPathGroup(path);
        RateInfo info = requestCounts.compute(key, (k, v) -> {
            long now = System.currentTimeMillis();
            if (v == null || now - v.windowStart > 60_000) {
                return new RateInfo(now, new AtomicInteger(1));
            }
            v.count.incrementAndGet();
            return v;
        });

        if (info.count.get() > limit) {
            res.setStatus(429);
            res.setContentType("application/json");
            res.getWriter().write("{\"error\":\"Too many requests. Please try again later.\"}");
            return;
        }

        chain.doFilter(request, response);
    }

    private String getClientIp(HttpServletRequest request) {
        // Use remoteAddr as primary — X-Forwarded-For is spoofable.
        // Behind Nginx proxy, remoteAddr will be 127.0.0.1 so use
        // X-Real-IP set by our own Nginx config (not client-controlled).
        String realIp = request.getHeader("X-Real-IP");
        if (realIp != null && !realIp.isEmpty()) {
            return realIp.trim();
        }
        return request.getRemoteAddr();
    }

    private String getPathGroup(String path) {
        if (path.startsWith("/auth")) return "/auth";
        if (path.startsWith("/api/email")) return "/email";
        if (path.startsWith("/client/book")) return "/book";
        if (path.startsWith("/client/cancel")) return "/cancel";
        if (path.startsWith("/api/analytics/track-view")) return "/track-view";
        if (path.contains("check-username")) return "/check-username";
        return "/general";
    }

    private static class RateInfo {
        long windowStart;
        AtomicInteger count;
        RateInfo(long windowStart, AtomicInteger count) {
            this.windowStart = windowStart;
            this.count = count;
        }
    }
}
