const insightNumber = document.getElementById("insight-number");
const insightText = document.getElementById("insight-text");
const generateBtn = document.getElementById("generate-btn");

async function fetchInsight() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache"
    });

    const data = await response.json();

    insightNumber.textContent = data.slip.id;
    insightText.textContent = `"${data.slip.advice}"`;

  } catch (error) {
    insightText.textContent = "Unable to load insight. Please try again.";
  }
}

generateBtn.addEventListener("click", fetchInsight);
