# Error Decoder

A beginner-friendly web application that helps new programmers understand common programming errors and learn how to fix them.

## Problem Statement

Beginners often find programming errors confusing and struggle to understand why they occur and how to solve them. Error Decoder aims to make debugging easier by explaining common error messages in simple language.

## About the Project

Error Decoder is a simple web-based tool where users can paste an error message, select their programming language and decode the error.

It explains:
- What the error means.
- Why the error occurs.
- How to fix the error.

## Supported Programming Languages

- Python
- C
- Java
- JavaScript

## Features

- Simple and beginner-friendly interface.
- Keyword-based error detection.
- Error explanations in easy-to-understand language.
- Suggested solutions for recognized errors.
- Language selection.
- Clear button to reset the input and result.
- Friendly message for unsupported errors.
- No external API required to run the application.

## Technologies Used

- HTML
- CSS
- JavaScript

## AI Model Used During Development

An open-source AI model was used during the development process:

- Model: Qwen3 1.7B
- Platform: Ollama
- Model page: https://huggingface.co/Qwen/Qwen3-1.7B

The model was used as a development assistant. The application itself uses JavaScript keyword matching and does not require an AI API.

## How to Run the Project

1. Clone the repository:

   `git clone https://github.com/dhanvithbv-git/sosc-challenge-2.git`

2. Open the project folder in VS Code.

3. Open the `project` folder.

4. Run `index.html` using the VS Code Live Server extension.

5. Open the local URL displayed by Live Server.

## How to Use

1. Paste a programming error message into the text area.
2. Select the corresponding programming language.
3. Click **Decode Error**.
4. Read the explanation, reason and suggested fix.
5. Click **Clear** to start again.

## Project Structure

```text
sosc-challenge-2/
│
├── README.md
├── style.css
│
└── project/
    ├── index.html
    └── script.js
```

## Future Improvements

- Support more programming errors.
- Add more detailed debugging suggestions.
- Improve error detection accuracy.
- Add additional programming languages.

## License

This project is open source and intended for educational purposes.