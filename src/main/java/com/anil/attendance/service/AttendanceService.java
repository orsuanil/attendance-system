package com.anil.attendance.service;

import com.anil.attendance.entity.Attendance;
import com.anil.attendance.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository repository;

    public List<Attendance> getAllAttendance() {
        return repository.findAll();
    }

    public Attendance saveAttendance(Attendance attendance) {

        Optional<Attendance> existing =
                repository.findAttendanceByStudentIdAndDate(
                        attendance.getStudentId(),
                        attendance.getDate()
                );

        if (existing.isPresent()) {
            throw new RuntimeException("Attendance already marked for today.");
        }

        return repository.save(attendance);
    }

    public void deleteAttendance(Long id) {
        repository.deleteById(id);
    }

    public double getAttendancePercentage(Long studentId) {

        long total = repository.countTotal(studentId);

        if (total == 0) {
            return 0;
        }

        long present = repository.countPresent(studentId);

        return (present * 100.0) / total;
    }

}