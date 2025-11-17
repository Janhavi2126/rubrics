var btnCheck = document.querySelector("#btnCheck");
function Showfinal() {
  var parm1 = parseInt(document.querySelector("#parm1").value);
  var parm2 = parseInt(document.querySelector("#parm2").value);
  var parm3 = parseInt(document.querySelector("#parm3").value);
  var parm4 = parseInt(document.querySelector("#parm4").value);
  var parm5 = parseInt(document.querySelector("#parm5").value);

  var finalscore = document.querySelector("#finalscore");
  var sum = parm1 + parm2 + parm3 + parm4 + parm5;
  var avg = sum / 5;
  if (
    avg <= 5 &&
    parm1 <= 5 &&
    parm2 <= 5 &&
    parm3 <= 5 &&
    parm4 <= 5 &&
    parm5 <= 5
  ) {
    finalscore.style.color = "Green";
    finalscore.value = `Final Score: ${avg}`;
  } else {
    finalscore.style.color = "Red";
    finalscore.value = "Check Your Inputs";
  }
}

// attach event listener (preferred over inline onclick)
btnCheck.addEventListener("click", Showfinal);
