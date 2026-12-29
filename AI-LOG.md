# AI Development Log – Error Decoder

## 1. Project Overview

**Project Name:** Error Decoder  
**Challenge:** SOSC Recruitment Round 2 – Technical Challenge  
**Purpose:** To develop a beginner-friendly web application that helps students understand programming errors and find possible solutions.

Error Decoder allows users to paste programming error messages, select the programming language, and receive a simple explanation of the error and suggestions to fix it.

## 2. AI Tools and Models Used

**AI Development Tool:** OpenCode Desktop

**Open-Source AI Model:** Qwen3 1.7B  
**Model Identifier:** `qwen3:1.7b`  
**Model Platform:** Ollama

**Hugging Face Model Link:**  
https://huggingface.co/Qwen/Qwen3-1.7B

The open-source model was used during the development process to assist with understanding, generating, and improving the project code.

## 3. Development Process

The project was developed using HTML, CSS, and JavaScript.

The development process included:

1. Understanding the problem statement and identifying the need for a beginner-friendly programming error decoder.
2. Planning the application's basic structure and features.
3. Creating the HTML page with a text area, programming language selection, and buttons.
4. Developing JavaScript logic to identify common programming errors using keyword matching.
5. Creating a database of common errors and their explanations for Python, C, Java, and JavaScript.
6. Designing the application using CSS with a dark developer-themed interface.
7. Testing the application with different error messages.
8. Organizing the project files and removing unnecessary files.
9. Creating a README file and uploading the project to GitHub using Git.

## 4. Application Features

- Accepts programming error messages from users.
- Supports Python, C, Java, and JavaScript.
- Identifies several common programming errors.
- Displays the meaning and possible reason for an error.
- Provides suggestions to help beginners correct errors.
- Displays a friendly message for unsupported errors.
- Includes a Clear button to reset the input and output.

## 5. Errors and Corrections During Development

During development, different improvements and corrections were made with the assistance of AI.

- The project files were reorganized into a cleaner folder structure.
- Duplicate and unnecessary files were removed.
- The HTML file path was checked to ensure that the CSS and JavaScript files loaded correctly.
- The JavaScript error-matching logic was improved to support multiple programming languages.
- The Clear button functionality was checked to ensure that both the input and decoded result were cleared.
- Unsupported error messages were handled with a user-friendly response.
- Git line-ending warnings were encountered during staging. These were identified as warnings rather than errors.

## 6. Testing

The application was tested with different programming error messages.

| Language | Test Error | Result |
|---|---|---|
| Python | NameError: name 'total' is not defined | Correct explanation displayed |
| C | error: expected ';' before 'return' | Correct explanation displayed |
| Java | java.lang.NullPointerException | Correct explanation displayed |
| JavaScript | ReferenceError: total is not defined | Correct explanation displayed |
| Python | SomeRandomError: something went wrong | Unsupported error message displayed |

The Clear button was also tested and successfully cleared both the input field and the decoded result.

JavaScript syntax was checked using the Node.js command:

`node --check project\script.js`

No syntax errors were reported.

## 7. GitHub and Version Control

The project was maintained using Git and uploaded to a public GitHub repository.

**GitHub Repository:**  
https://github.com/dhanvithbv-git/sosc-challenge-2

The initial commit was created with the message:

`Initial commit: Add Error Decoder application`

The project was successfully pushed to the remote GitHub repository on the main branch.

## 8. Learning Outcomes

Through this project, I learned:

- How to develop a basic web application using HTML, CSS, and JavaScript.
- How to use JavaScript conditions and keyword matching.
- How to organize project files and maintain a clean folder structure.
- How to test application functionality using different inputs.
- How to use an open-source AI model during software development.
- How to use Git and GitHub for version control and project submission.
- The importance of checking and testing AI-assisted code instead of accepting every suggestion without verification.

## 9. Conclusion

Developing Error Decoder helped me understand the process of building a simple software solution to a real problem faced by beginners in programming.

AI tools assisted me during development, but the generated code and suggestions were checked through testing and corrections. This project improved my understanding of web development, debugging, open-source AI tools, and version control.
