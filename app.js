// // Happy Button
// happyBtn.onclick = function () {
//     message.innerHTML = "Keep Smiling 😊";
//     document.body.style.backgroundColor = "lightgreen";
//     message.style.color = "green";
// };
// // Sad Button
// sadBtn.onclick = function () {
//     message.innerHTML = "everything will be fine";
//     document.body.style.backgroundColor = "lightblue";
//     message.style.color = "blue";
// };

// // Angry Button
// angryBtn.onclick = function () {
//     message.innerHTML = "relax and breathe";
//     document.body.style.backgroundColor = "red";
//     message.style.color = "darkred";
// };
const text = document.getElementById("text");
const count = document.getElementById("count");

text.addEventListener("input", () => {
  count.textContent = text.value.length;
});