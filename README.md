# Course Management System

Express, EJS, and MongoDB app built in the same structure as the student's course admin project.

## Features

- Add course
- View all courses
- Edit course
- Delete course
- Search course by name, instructor, or mode
- Course mode limited to `online` or `offline`

## Routes

- `/` home
- `/getdata` view all courses
- `/insertdata` add course form
- `/createdata` create course
- `/edit/:courseid` edit course form
- `/update/:courseid` update course
- `/delete/:id` delete course
- `/searchcourse?query=...` search courses
