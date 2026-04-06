CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    role VARCHAR(20) -- admin / instructor / student
);

CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100),
    instructor_id INT
);

CREATE TABLE enrollments (
    id SERIAL PRIMARY KEY,
    student_id INT,
    course_id INT
);

-- Sample Data
INSERT INTO users (name, role) VALUES ('Admin', 'admin');
INSERT INTO users (name, role) VALUES ('Instructor1', 'instructor');
INSERT INTO users (name, role) VALUES ('Student1', 'student');