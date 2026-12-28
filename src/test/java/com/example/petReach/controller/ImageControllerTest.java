package com.example.petReach.controller;

import com.example.petReach.service.S3Service;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockMultipartFile;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ImageControllerTest {

    @Mock private S3Service s3Service;
    @InjectMocks private ImageController imageController;

    @Test
    @DisplayName("rejects empty file")
    void rejectsEmptyFile() {
        var file = new MockMultipartFile("file", "test.jpg", "image/jpeg", new byte[0]);
        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
    }

    @Test
    @DisplayName("rejects file larger than 10MB")
    void rejectsLargeFile() {
        byte[] data = new byte[11 * 1024 * 1024];
        var file = new MockMultipartFile("file", "big.jpg", "image/jpeg", data);
        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertTrue(response.getBody().toString().contains("too large"));
    }

    @Test
    @DisplayName("rejects non-image file types")
    void rejectsNonImage() {
        var file = new MockMultipartFile("file", "malware.exe", "application/octet-stream", "data".getBytes());
        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
    }

    @Test
    @DisplayName("rejects PDF disguised as image")
    void rejectsPdf() {
        var file = new MockMultipartFile("file", "doc.pdf", "application/pdf", "data".getBytes());
        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
    }

    @Test
    @DisplayName("accepts valid JPEG under 10MB")
    void acceptsValidJpeg() throws Exception {
        var file = new MockMultipartFile("file", "photo.jpg", "image/jpeg", "jpegdata".getBytes());
        when(s3Service.uploadFile(any())).thenReturn("uuid_photo.jpg");

        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    @DisplayName("accepts valid PNG")
    void acceptsValidPng() throws Exception {
        var file = new MockMultipartFile("file", "photo.png", "image/png", "pngdata".getBytes());
        when(s3Service.uploadFile(any())).thenReturn("uuid_photo.png");

        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    @DisplayName("accepts valid WebP")
    void acceptsValidWebp() throws Exception {
        var file = new MockMultipartFile("file", "photo.webp", "image/webp", "webpdata".getBytes());
        when(s3Service.uploadFile(any())).thenReturn("uuid_photo.webp");

        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    @DisplayName("accepts valid GIF")
    void acceptsValidGif() throws Exception {
        var file = new MockMultipartFile("file", "anim.gif", "image/gif", "gifdata".getBytes());
        when(s3Service.uploadFile(any())).thenReturn("uuid_anim.gif");

        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    @DisplayName("returns pre-signed URL for valid filename")
    void returnsPresignedUrl() {
        when(s3Service.generatePresignedUrl("file123.jpg")).thenReturn("https://s3.aws.com/presigned");
        var response = imageController.getPresignedUrl("file123.jpg");
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("https://s3.aws.com/presigned", response.getBody());
    }

    @Test
    @DisplayName("returns 500 when S3 upload fails")
    void handles3Failure() throws Exception {
        var file = new MockMultipartFile("file", "photo.jpg", "image/jpeg", "data".getBytes());
        when(s3Service.uploadFile(any())).thenThrow(new RuntimeException("S3 down"));

        var response = imageController.uploadImage(file);
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
    }
}
