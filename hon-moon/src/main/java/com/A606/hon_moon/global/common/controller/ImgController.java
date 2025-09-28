package com.A606.hon_moon.global.common.controller;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@RestController
@RequestMapping("/images")
public class ImgController {

    private final String uploadDir = "uploads/"; // 서버 업로드 폴더

    // -------------------- 이미지 업로드 --------------------
    @PostMapping("/upload")
    public String uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if(originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String newFileName = UUID.randomUUID() + extension;

            Path uploadPath = Paths.get(uploadDir);
            if(!Files.exists(uploadPath)) Files.createDirectories(uploadPath);

            Path filePath = uploadPath.resolve(newFileName);
            file.transferTo(filePath.toFile());

            return "업로드 성공! 파일명: " + newFileName;
        } catch (IOException e) {
            e.printStackTrace();
            return "업로드 실패!";
        }
    }

    // -------------------- 이미지 다운로드 --------------------
    @GetMapping("/{filename}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) {
        try {
            Path file = Paths.get(uploadDir + filename);
            Resource resource = new UrlResource(file.toUri());

            if(resource.exists() || resource.isReadable()) {
                MediaType contentType = MediaType.IMAGE_JPEG;
                if(filename.endsWith(".png")) contentType = MediaType.IMAGE_PNG;
                else if(filename.endsWith(".gif")) contentType = MediaType.IMAGE_GIF;

                return ResponseEntity.ok()
                        .contentType(contentType)
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (MalformedURLException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
