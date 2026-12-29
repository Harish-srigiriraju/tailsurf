package com.example.petReach.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.UUID;

@Service
@Slf4j
public class S3Service {

    @Value("${aws.s3.endpoint:}")
    private String endpoint;

    @Value("${aws.s3.bucket-name:tailsurf-photos}")
    private String bucketName;

    @Value("${aws.access-key:}")
    private String accessKey;

    @Value("${aws.secret-key:}")
    private String secretKey;

    @Value("${supabase.service-key:${aws.secret-key:}}")
    private String supabaseServiceKey;

    private final HttpClient httpClient = HttpClient.newHttpClient();

    private boolean isSupabase() {
        return endpoint != null && endpoint.contains("supabase.co");
    }

    private String getSupabaseBaseUrl() {
        if (endpoint.contains("/storage/v1/s3")) {
            return endpoint.replace("/storage/v1/s3", "");
        }
        return endpoint;
    }

    public String uploadFile(MultipartFile file) throws IOException {
        String originalName = file.getOriginalFilename();
        if (originalName == null) originalName = "upload";
        String safeName = originalName
                .replaceAll("[/\\\\]", "")
                .replaceAll("[^a-zA-Z0-9._-]", "_");
        String fileName = UUID.randomUUID() + "_" + safeName;

        if (isSupabase()) {
            return uploadToSupabase(file, fileName);
        } else {
            return uploadToS3(file, fileName);
        }
    }

    private String uploadToSupabase(MultipartFile file, String fileName) throws IOException {
        String baseUrl = getSupabaseBaseUrl();
        String uploadUrl = baseUrl + "/storage/v1/object/" + bucketName + "/" + fileName;

        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(uploadUrl))
                    .header("Authorization", "Bearer " + supabaseServiceKey)
                    .header("Content-Type", file.getContentType())
                    .header("x-upsert", "true")
                    .POST(HttpRequest.BodyPublishers.ofByteArray(file.getBytes()))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() >= 200 && response.statusCode() < 300) {
                log.info("Uploaded to Supabase: {}", fileName);
                return fileName;
            } else {
                log.error("Supabase upload failed: {} - {}", response.statusCode(), response.body());
                throw new IOException("Upload failed: " + response.body());
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IOException("Upload interrupted", e);
        }
    }

    private String uploadToS3(MultipartFile file, String fileName) throws IOException {
        try {
            com.amazonaws.auth.BasicAWSCredentials credentials = new com.amazonaws.auth.BasicAWSCredentials(accessKey, secretKey);
            com.amazonaws.services.s3.AmazonS3 s3 = com.amazonaws.services.s3.AmazonS3ClientBuilder.standard()
                    .withCredentials(new com.amazonaws.auth.AWSStaticCredentialsProvider(credentials))
                    .withRegion(com.amazonaws.regions.Regions.US_EAST_2)
                    .build();

            com.amazonaws.services.s3.model.ObjectMetadata metadata = new com.amazonaws.services.s3.model.ObjectMetadata();
            metadata.setContentType(file.getContentType());
            metadata.setContentLength(file.getSize());
            s3.putObject(new com.amazonaws.services.s3.model.PutObjectRequest(bucketName, fileName, file.getInputStream(), metadata));
            return fileName;
        } catch (Exception e) {
            throw new IOException("S3 upload failed: " + e.getMessage(), e);
        }
    }

    public String generatePresignedUrl(String fileName) {
        if (isSupabase()) {
            return generateSupabaseSignedUrl(fileName);
        }

        try {
            com.amazonaws.auth.BasicAWSCredentials credentials = new com.amazonaws.auth.BasicAWSCredentials(accessKey, secretKey);
            com.amazonaws.services.s3.AmazonS3 s3 = com.amazonaws.services.s3.AmazonS3ClientBuilder.standard()
                    .withCredentials(new com.amazonaws.auth.AWSStaticCredentialsProvider(credentials))
                    .withRegion(com.amazonaws.regions.Regions.US_EAST_2)
                    .build();

            java.util.Date expiration = new java.util.Date(System.currentTimeMillis() + 1000 * 60 * 60);
            return s3.generatePresignedUrl(
                    new com.amazonaws.services.s3.model.GeneratePresignedUrlRequest(bucketName, fileName)
                            .withMethod(com.amazonaws.HttpMethod.GET)
                            .withExpiration(expiration)
            ).toString();
        } catch (Exception e) {
            log.error("Failed to generate pre-signed URL", e);
            return null;
        }
    }

    private String generateSupabaseSignedUrl(String fileName) {
        String baseUrl = getSupabaseBaseUrl();
        String signUrl = baseUrl + "/storage/v1/object/sign/" + bucketName + "/" + fileName;

        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(signUrl))
                    .header("Authorization", "Bearer " + supabaseServiceKey)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"expiresIn\":3600}"))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            String body = response.body();
            log.info("Supabase sign response: {} - {}", response.statusCode(), body);

            if (response.statusCode() >= 200 && response.statusCode() < 300) {
                for (String key : new String[]{"\"signedURL\":\"", "\"signedUrl\":\"", "\"signed_url\":\""}) {
                    int idx = body.indexOf(key);
                    if (idx >= 0) {
                        String url = body.substring(idx + key.length());
                        url = url.substring(0, url.indexOf("\""));
                        if (url.startsWith("http")) return url;
                        if (url.startsWith("/storage/v1/")) return baseUrl + url;
                        if (url.startsWith("/")) return baseUrl + "/storage/v1" + url;
                        return url;
                    }
                }
            }
            log.error("Could not parse signed URL from response");
            return null;
        } catch (Exception e) {
            log.error("Failed to generate Supabase signed URL", e);
            return null;
        }
    }
}
