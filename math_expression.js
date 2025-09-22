// Task 7:
// • Create a JavaScript file.
// • Write a mathematical expression that involves multiple operators :  [(15 • 3 * 2) ÷ 3 + 4²] * 2 • (8 ÷ 2)².
// • Predict the result.
// • Run the code and verify the result.
// • If the result is different from your prediction, explain why and how to use parentheses to ensure the desired order of operations




// let expression = [(15 * 3 * 2) % 3 + 4**2] * 2 * (8 % 2)**2;
let expression = [(15 * 3 * 2) / 3 + 4**2] * 2 * (8 / 2)**2;


alert(expression);

// mene diya hua expression khud calculate kia, oska result tha 1472

// but when i run this: [(15 * 3 * 2) % 3 + 4**2] * 2 * (8 % 2)**2, it's results was 0

// and when i run this: [(15 * 3 * 2) / 3 + 4**2] * 2 * (8 / 2)**2, it's results was 1472

// which is the same result, jo mene khud bhi calculate krke nikala tha 

// so there is an issue with % in the given expression, because in most programming languages
// % is used for modulus operations and / is used for division.

// so that's why [(15 * 3 * 2) % 3 + 4**2] * 2 * (8 % 2)**2 = 0
// and [(15 * 3 * 2) / 3 + 4**2] * 2 * (8 / 2)**2 = 1472

