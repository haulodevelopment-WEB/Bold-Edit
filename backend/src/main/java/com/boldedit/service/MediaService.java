package com.boldedit.service;

import com.boldedit.entity.MediaFile;
import com.boldedit.repository.MediaFileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MediaService {

    private final MediaFileRepository mediaFileRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Transactional
    public MediaFile uploadFile(MultipartFile file, String folder) throws IOException {
        if (file.isEmpty()) {
            throw new RuntimeException("Failed to store empty file.");
        }

        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
        String extension = "";
        if (originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }
        
        String newFilename = UUID.randomUUID().toString() + extension;
        Path targetLocation = Paths.get(uploadDir, folder, newFilename);

        Files.createDirectories(targetLocation.getParent());
        Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

        MediaFile mediaFile = new MediaFile();
        mediaFile.setFileName(originalFilename);
        mediaFile.setFileUrl("/uploads/" + folder + "/" + newFilename);
        mediaFile.setFileType(file.getContentType());
        mediaFile.setFileSize(file.getSize());

        return mediaFileRepository.save(mediaFile);
    }
}
