import mammoth from 'mammoth';

try {
  const result = await mammoth.extractRawText({ path: 'data/Website-TOGA-c22352.docx' });
  console.log("=== DOCUMENT CONTENT ===\n");
  console.log(result.value);
  console.log("\n=== END DOCUMENT ===");
} catch (error) {
  console.error("Error reading document:", error.message);
}
