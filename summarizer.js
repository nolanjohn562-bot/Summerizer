// Simple summarization logic (demo only)
/*
 * This function just extracts the first 2 sentences as a "summary".
 * For real summarization, integrate with an API like OpenAI, HuggingFace, or Cohere.
 */
function summarizeText(text) {
    // Split text by sentence (naive approach)
    const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [];
    if (sentences.length === 0) return "No summary available.";
    return sentences.slice(0, 2).join(' ');
}

document.getElementById('summarizeBtn').addEventListener('click', function() {
    const input = document.getElementById('inputText').value;
    const summary = summarizeText(input);
    document.getElementById('summaryOutput').textContent = summary;
});
