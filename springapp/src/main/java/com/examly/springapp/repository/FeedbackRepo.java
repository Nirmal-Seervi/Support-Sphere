package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Feedback;

public interface FeedbackRepo extends JpaRepository<Feedback,Long>{
<<<<<<< HEAD
    List<Feedback> findByUser_UserId(Long userId);
=======
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
}
