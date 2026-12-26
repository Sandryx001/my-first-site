const button = document.getElementById("goalBtn");
const message = document.getElementById("message");
let clicks =0;

button.addEventListener("click", () =>{
    clicks++;
  message.textContent = `You've got this! keep going! (x${clicks})`;
 // message.textContent = `You've got this! keep going! (x${clicks})`;
});