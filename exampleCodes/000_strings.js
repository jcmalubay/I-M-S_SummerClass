console.log("Hello, World!"); // This is a simple JavaScript file that prints "Hello, World!" to the console.

//String
let name = "John Doe";
console.log(name); // Output: John Doe

//String concatenation // The + operator is used to concatenate (combine) strings in JavaScript.
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log(fullName); // Output: John Doe

//String interpolation // Template literals (enclosed by backticks ``) allow for string interpolation, which means you can embed expressions inside a string using ${expression}.
let age = 30;
let message = `My name is ${fullName} and I am ${age} years old.`;
console.log(message); // Output: My name is John Doe and I am 30 years old.

//String methods // JavaScript provides various built-in methods for manipulating strings. Here are some examples:
let str = "Hello, World!";
console.log(str.length); // Output: 13
console.log(str.toUpperCase()); // Output: HELLO, WORLD!
console.log(str.toLowerCase()); // Output: hello, world!
console.log(str.includes("World")); // Output: true
console.log(str.indexOf("o")); // Output: 4
console.log(str.slice(0, 5)); // Output: Hello
console.log(str.replace("World", "JavaScript")); // Output: Hello, JavaScript!

//String trimming // The trim() method removes whitespace from both ends of a string.
let strWithSpaces = "   Hello, World!   ";
console.log(strWithSpaces.trim()); // Output: Hello, World!

//String splitting  // The split() method splits a string into an array of substrings based on a specified separator.
let csv = "John,Doe,30,Engineer";
let csvArray = csv.split(",");
console.log(csvArray); // Output: ["John", "Doe", "30", "Engineer"]

//String repetition // The repeat() method constructs and returns a new string which contains the specified number of copies of the string on which it was called, concatenated together.
let repeatStr = "Hello! ";
console.log(repeatStr.repeat(3)); // Output: Hello! Hello! Hello!

//String comparison // In JavaScript, string comparison is case-sensitive by default. You can use the === operator for a strict comparison or convert both strings to the same case for a case-insensitive comparison.
let str1 = "Hello";
let str2 = "hello";
console.log(str1 === str2); // Output: false (case-sensitive comparison)
console.log(str1.toLowerCase() === str2.toLowerCase()); // Output: true (case-insensitive comparison)

//String template literals // Template literals allow for multi-line strings and embedded expressions. They are enclosed by backticks (``) instead of single or double quotes.
let city = "New York";
let country = "USA";
let locationMessage = `I live in ${city}, ${country}.`;
console.log(locationMessage); // Output: I live in New York, USA.

//String escaping // In JavaScript, you can use the backslash (\) to escape special characters in a string. For example, to include a double quote inside a string that is enclosed by double quotes, you can escape it with a backslash.
let quote = 'She said, "Hello!"';
console.log(quote); // Output: She said, "Hello!"

//String padding    // The padStart() method pads the current string with another string (multiple times, if needed) until the resulting string reaches the given length. The padding is applied from the start of the current string.
let paddedStr = "5".padStart(3, "0");
console.log(paddedStr); // Output: 005
let paddedStrEnd = "5".padEnd(3, "0");
console.log(paddedStrEnd); // Output: 500

//String normalization // The normalize() method returns the Unicode Normalization Form of a given string. This can be useful for comparing strings that may have different representations but are visually identical.
let accentedStr = "Café";
let normalizedStr = accentedStr
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "");
console.log(normalizedStr); // Output: Cafe

//String searching // The search() method executes a search for a match between a regular expression and this String object. It returns the index of the first match, or -1 if no match is found.
let searchStr = "Hello, World!";
let searchIndex = searchStr.search(/World/);
console.log(searchIndex); // Output: 7

//String matching // The match() method retrieves the result of matching a string against a regular expression. It returns an array of matches or null if no match is found.
let matchStr = "The rain in Spain stays mainly in the plain.";
let matches = matchStr.match(/ain/g);
console.log(matches); // Output: ["ain", "ain", "ain", "ain"]

//String replacement with regular expressions // The replace() method can also take a regular expression as the first argument to perform more complex replacements.
let replaceStr = "The quick brown fox jumps over the lazy dog.";
let newStr = replaceStr.replace(/the/gi, "a");
console.log(newStr); // Output: A quick brown fox jumps over a lazy dog.

//String splitting with regular expressions // The split() method can also take a regular expression as the separator to split a string based on more complex patterns.
let splitStr = "apple, banana; orange|grape";
let fruits = splitStr.split(/[,;|]\s*/);
console.log(fruits); // Output: ["apple", "banana", "orange", "grape"]

//String padding with different characters // The padStart() and padEnd() methods can use any string as the padding character(s).
let paddedStr2 = "42".padStart(5, "0");
console.log(paddedStr2); // Output: 00042
let paddedStrEnd2 = "42".padEnd(5, "*");
console.log(paddedStrEnd2); // Output: 42***

//String slicing with negative indices // The slice() method can also take negative indices, which count from the end of the string.
let sliceStr = "Hello, World!";
console.log(sliceStr.slice(-6)); // Output: World! (slices the last 6 characters of the string)
console.log(sliceStr.slice(-6, -1)); // Output: World (slices from the 6th last character to the 1st last character)
