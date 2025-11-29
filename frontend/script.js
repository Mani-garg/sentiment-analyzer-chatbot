async function analyze() {
  const text = document.getElementById("userInput").value;

  const response = await fetch("http://localhost:5000/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  const data = await response.json();

  document.getElementById("result").innerHTML = `
    <strong>Sentiment:</strong> ${data.sentiment}<br>
    <strong>Confidence:</strong> ${data.confidence}<br>
    <strong>Explanation:</strong> ${data.explanation}
  `;
}
