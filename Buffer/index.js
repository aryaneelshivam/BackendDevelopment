// --- 1. Encode String into Buffer ---
const originalString = "Hello Node.js Buffer!";
const buffer = Buffer.from(originalString, 'utf-8');

console.log("1. Encoding String into Buffer:");
console.log("Original String:", originalString);
console.log("Buffer (Hex):", buffer);
console.log("Buffer (Raw Bytes):", buffer.toJSON().data);
console.log("------------------------------------------");

// --- 2. Decode Buffer back to String ---
const decodedString = buffer.toString('utf-8');

console.log("2. Decoding Buffer back to String:");
console.log("Decoded String:", decodedString);
console.log("------------------------------------------");

// --- 3. Compare Buffers ---
const buf1 = Buffer.from('abc');
const buf2 = Buffer.from('abc');
const buf3 = Buffer.from('abcd');

console.log("3. Comparing Buffers:");
console.log(`Buffer 1 ('abc') vs Buffer 2 ('abc'):`, buf1.compare(buf2)); // 0 if equal
console.log(`Buffer 1 ('abc') vs Buffer 3 ('abcd'):`, buf1.compare(buf3)); // -1 if buf1 is "smaller"
console.log(`Buffer 3 ('abcd') vs Buffer 1 ('abc'):`, buf3.compare(buf1)); // 1 if buf3 is "larger"

// Using Buffer.equals for simple equality
console.log(`Are buf1 and buf2 equal?`, buf1.equals(buf2));
console.log("------------------------------------------");

// --- 4. Copy Buffer ---
const sourceBuffer = Buffer.from("Copy this text!");
// Create a destination buffer with enough space
const destBuffer = Buffer.alloc(sourceBuffer.length);

// Copy sourceBuffer into destBuffer
sourceBuffer.copy(destBuffer);

console.log("4. Copying Buffer:");
console.log("Source Buffer:", sourceBuffer.toString());
console.log("Destination Buffer (after copy):", destBuffer.toString());

// Demonstrating partial copy
const partialDest = Buffer.alloc(4);
sourceBuffer.copy(partialDest, 0, 0, 4); // target, targetStart, sourceStart, sourceEnd
console.log("Partial Copy (first 4 bytes):", partialDest.toString());
console.log("------------------------------------------");
