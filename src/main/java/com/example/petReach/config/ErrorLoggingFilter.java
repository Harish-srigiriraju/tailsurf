package com.example.petReach.config;

import com.example.petReach.entity.ErrorLog;
import com.example.petReach.repository.ErrorLogRepository;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.util.ContentCachingResponseWrapper;

import java.io.IOException;

@Component
@Order(1)
@RequiredArgsConstructor
public class ErrorLoggingFilter implements Filter {

    private final ErrorLogRepository errorLogRepository;

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        ContentCachingResponseWrapper res = new ContentCachingResponseWrapper((HttpServletResponse) response);

        try {
            chain.doFilter(request, res);
        } finally {
            int status = res.getStatus();
            if (status >= 400) {
                try {
                    String body = new String(res.getContentAsByteArray(), res.getCharacterEncoding());
                    String message = body.length() > 2000 ? body.substring(0, 2000) : body;

                    errorLogRepository.save(ErrorLog.builder()
                            .statusCode(status)
                            .method(req.getMethod())
                            .path(req.getRequestURI())
                            .message(message)
                            .errorType(status >= 500 ? "SERVER_ERROR" : status == 401 ? "AUTH_FAILURE" : status == 403 ? "FORBIDDEN" : "CLIENT_ERROR")
                            .ip(req.getRemoteAddr())
                            .userAgent(truncate(req.getHeader("User-Agent"), 500))
                            .build());
                } catch (Exception e) {
                    // Don't let logging failures affect the response
                }
            }
            res.copyBodyToResponse();
        }
    }

    private String truncate(String s, int max) {
        return s != null && s.length() > max ? s.substring(0, max) : s;
    }
}
