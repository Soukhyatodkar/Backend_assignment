package com.internship.controller;

import com.internship.dto.TaskDTO;
import com.internship.dto.TaskCreateRequest;
import com.internship.dto.TaskUpdateRequest;
import com.internship.security.JwtTokenProvider;
import com.internship.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @PostMapping
    public ResponseEntity<TaskDTO> createTask(
            @RequestBody TaskCreateRequest request,
            HttpServletRequest httpRequest) {
        String token = getTokenFromRequest(httpRequest);
        Long userId = tokenProvider.getUserIdFromToken(token);
        TaskDTO taskDTO = taskService.createTask(userId, request.getTitle(), request.getDescription());
        return ResponseEntity.status(HttpStatus.CREATED).body(taskDTO);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<TaskDTO>> getAllTasks() {
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    @GetMapping("/my-tasks")
    public ResponseEntity<List<TaskDTO>> getUserTasks(HttpServletRequest httpRequest) {
        String token = getTokenFromRequest(httpRequest);
        Long userId = tokenProvider.getUserIdFromToken(token);
        return ResponseEntity.ok(taskService.getUserTasks(userId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTaskById(@PathVariable Long id) {
        return ResponseEntity.ok(taskService.getTaskById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(
            @PathVariable Long id,
            @RequestBody TaskUpdateRequest request) {
        TaskDTO taskDTO = taskService.updateTask(
                id,
                request.getTitle(),
                request.getDescription(),
                request.getCompleted()
        );
        return ResponseEntity.ok(taskDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }

    private String getTokenFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        throw new RuntimeException("JWT token is missing");
    }
}
