package com.anil.attendance.service;

import com.anil.attendance.entity.Student;
import com.anil.attendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repository;

    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    public Student saveStudent(Student student) {
        return repository.save(student);
    }
    public Student updateStudent(Long id, Student student) {

        student.setId(id);

        return repository.save(student);

    }

    public void deleteStudent(Long id) {
        repository.deleteById(id);
    }
}