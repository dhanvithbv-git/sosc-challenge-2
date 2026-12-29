## AI Development Log – Error Decoder
#1. Which tool and model did you use? Include the Hugging Face link.

I used OpenCode Desktop as my AI development tool and Qwen3 1.7B (qwen3:1.7b) as the open-source AI model through Ollama.
Hugging Face: https://huggingface.co/Qwen/Qwen3-1.7B

#2. Which prompt helped you the most, and why? Paste the actual prompt.

The prompt that helped me the most was the one I used to develop the JavaScript error-decoding functionality.
Example prompt:
""Now build my project called Error Decoder.
Create a complete, beginner-friendly web application using only HTML, CSS and JavaScript.
Create these three files in the current project folder:
1. index.html
2. style.css
3. script.js

Requirements:
- Give the application a clean, modern and responsive design.
- Add a text area where users can paste programming errors.
- Add a language selector with Python, C, Java and JavaScript.
- Add a Decode Error button.
- Detect common errors using simple JavaScript rules.
- Explain what the error means in beginner-friendly language.
- Show why the error occurs and suggest how to fix it.
- Include a clear button.
- Display a helpful message when an unsupported error is entered.

Do not use external APIs, AI services, frameworks or paid services.
Do not install packages.
Make sure all three files work together.

Create the actual files in my current project folder, not example text or placeholder files. After creating them, explain what each file does.""

This prompt was helpful because it clearly explained the application's requirements and helped generate the basic functionality.

#3. When was the AI wrong? How did you find out, and what did you do?

During development, some generated code and suggestions needed corrections. I did not blindly accept the AI-generated code. I checked the application by entering different programming errors and observing the results. I tested Python NameError, C missing semicolon, Java NullPointerException and JavaScript ReferenceError. I also tested unsupported errors and the Clear button. Whenever something needed improvement, I asked the AI for corrections and tested the updated code again.

#4. Which important decision did you make yourself, and why?

I decided to build Error Decoder as a simple rule-based application instead of making the application dependent on an AI API. I chose this approach because beginners need quick and understandable explanations of common programming errors. It also makes the application easier to run without an API key, internet connection or additional AI service.