
// Error Decoder - Main JavaScript

function decodeError(message, language) {
    const error = message.toLowerCase();

    const errorDatabase = {
        python: [
            {
                keywords: ["nameerror"],
                name: "NameError",
                explanation: "Python cannot find the variable or name you used.",
                reason: "The variable may not have been declared or its name may be misspelled.",
                fix: "Check the spelling and make sure the variable is defined before using it."
            },
            {
                keywords: ["typeerror"],
                name: "TypeError",
                explanation: "An operation is being performed on an incompatible data type.",
                reason: "You may be combining or using different data types incorrectly.",
                fix: "Check the data types and convert them if necessary."
            },
            {
                keywords: ["syntaxerror"],
                name: "SyntaxError",
                explanation: "Python found invalid syntax in your code.",
                reason: "You may have missed a colon, bracket or quotation mark.",
                fix: "Check the syntax and correct the missing or misplaced symbols."
            },
            {
                keywords: ["indentationerror"],
                name: "IndentationError",
                explanation: "The indentation of your Python code is incorrect.",
                reason: "Python requires consistent indentation.",
                fix: "Use consistent spaces or tabs throughout your code."
            },
            {
                keywords: ["indexerror"],
                name: "IndexError",
                explanation: "You tried to access an item outside a list or sequence.",
                reason: "The requested index does not exist.",
                fix: "Check the list length and use a valid index."
            },
            {
                keywords: ["zerodivisionerror"],
                name: "ZeroDivisionError",
                explanation: "You attempted to divide a number by zero.",
                reason: "The denominator has a value of zero.",
                fix: "Check the denominator before performing division."
            }
        ],

        c: [
            {
                keywords: ["expected ';'", "expected ';' before"],
                name: "Missing Semicolon",
                explanation: "A statement is missing a semicolon.",
                reason: "C statements generally end with a semicolon.",
                fix: "Add a semicolon at the end of the statement."
            },
            {
                keywords: ["undeclared"],
                name: "Undeclared Variable",
                explanation: "A variable is being used without being declared.",
                reason: "The variable may be missing a declaration or its name may be incorrect.",
                fix: "Declare the variable before using it and check its spelling."
            },
            {
                keywords: ["undefined reference"],
                name: "Undefined Reference",
                explanation: "The linker cannot find the definition of a function or variable.",
                reason: "A required function implementation or library may be missing.",
                fix: "Provide the function definition and link the required files or libraries."
            },
            {
                keywords: ["segmentation fault"],
                name: "Segmentation Fault",
                explanation: "Your program attempted to access invalid memory.",
                reason: "This can happen when using an invalid pointer or accessing memory incorrectly.",
                fix: "Check pointer values, array boundaries and memory access."
            },
            {
                keywords: ["implicit declaration"],
                name: "Implicit Declaration",
                explanation: "A function is being used without a proper declaration.",
                reason: "The required function declaration or header file may be missing.",
                fix: "Include the correct header file or declare the function."
            }
        ],

        java: [
            {
                keywords: ["nullpointerexception"],
                name: "NullPointerException",
                explanation: "Your program is trying to use an object that has a null value.",
                reason: "The object has not been initialized.",
                fix: "Initialize the object or check whether it is null before using it."
            },
            {
                keywords: ["cannot find symbol"],
                name: "Cannot Find Symbol",
                explanation: "Java cannot recognize a variable, method or class.",
                reason: "The name may be misspelled or not declared.",
                fix: "Check the spelling, declaration and scope."
            },
            {
                keywords: ["classnotfoundexception"],
                name: "ClassNotFoundException",
                explanation: "Java cannot find the required class.",
                reason: "The class may be missing from the classpath.",
                fix: "Check the classpath and make sure the required class is available."
            },
            {
                keywords: ["arrayindexoutofboundsexception"],
                name: "ArrayIndexOutOfBoundsException",
                explanation: "You tried to access an array position that does not exist.",
                reason: "The index is outside the valid array range.",
                fix: "Check the array length and use a valid index."
            },
            {
                keywords: ["incompatible types"],
                name: "Incompatible Types",
                explanation: "You are assigning or using incompatible data types.",
                reason: "The expected type does not match the supplied value.",
                fix: "Use compatible data types or perform an appropriate conversion."
            }
        ],

        javascript: [
            {
                keywords: ["referenceerror"],
                name: "ReferenceError",
                explanation: "JavaScript cannot find the variable or reference.",
                reason: "The variable may not be declared or may be outside its scope.",
                fix: "Declare the variable and check its spelling and scope."
            },
            {
                keywords: ["typeerror"],
                name: "TypeError",
                explanation: "An operation is being performed on an unsuitable value.",
                reason: "You may be accessing a property of an invalid value or calling something that is not a function.",
                fix: "Check the value and make sure it supports the operation."
            },
            {
                keywords: ["syntaxerror"],
                name: "SyntaxError",
                explanation: "JavaScript found invalid syntax in your code.",
                reason: "You may have missed a bracket, quotation mark or other symbol.",
                fix: "Review the code and correct the syntax."
            },
            {
                keywords: ["rangeerror"],
                name: "RangeError",
                explanation: "A value is outside the allowed range.",
                reason: "A function received a value that is not within its acceptable range.",
                fix: "Check the value and keep it within the permitted range."
            }
        ]
    };

    const selectedErrors = errorDatabase[language];

    if (!selectedErrors) {
        return null;
    }

    return selectedErrors.find(item =>
        item.keywords.some(keyword => error.includes(keyword))
    ) || null;
}


// Decode button functionality

document.getElementById("decodeButton").addEventListener("click", function () {

    const input = document.getElementById("errorInput").value.trim();
    const language = document.getElementById("languageSelect").value;
    const output = document.getElementById("message");

    if (input === "") {
        output.textContent = "Please enter an error message first.";
        return;
    }

    const result = decodeError(input, language);

    if (result) {
        output.innerHTML = `
            <h3>${result.name}</h3>
            <p><strong>What it means:</strong> ${result.explanation}</p>
            <p><strong>Why it happens:</strong> ${result.reason}</p>
            <p><strong>How to fix it:</strong> ${result.fix}</p>
        `;
    } else {
        output.textContent =
            "Sorry, this error is not currently supported. Try another error message.";
    }
});


// Clear button functionality

document.getElementById("clearButton").addEventListener("click", function () {

    document.getElementById("errorInput").value = "";
    document.getElementById("message").innerHTML = "";

});
