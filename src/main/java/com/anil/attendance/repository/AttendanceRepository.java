package com.anil.attendance.repository;

import com.anil.attendance.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    @Query("SELECT a FROM Attendance a WHERE a.studentId = :studentId AND a.date = :date")
    Optional<Attendance> findAttendanceByStudentIdAndDate(
            @Param("studentId") Long studentId,
            @Param("date") String date
    );

    @Query("""
    SELECT COUNT(a)
    FROM Attendance a
    WHERE a.studentId = :studentId
    AND a.status = 'Present'
    """)
    long countPresent(@Param("studentId") Long studentId);

    @Query("""
    SELECT COUNT(a)
    FROM Attendance a
    WHERE a.studentId = :studentId
    """)
    long countTotal(@Param("studentId") Long studentId);

}