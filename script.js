let startTime;
const text = document.getElementById("text").innerText;
const input = document.getElementById("input");

input.addEventListener("focus", () => {
  startTime = new Date();
});

input.addEventListener("input", () => {
  if (input.value === text) {
    let endTime = new Date();
    let timeTaken = (endTime - startTime) / 1000;
    document.getElementById("result").innerText =
      "आपने " + timeTaken + " सेकंड में पूरा किया!";
  }
});
