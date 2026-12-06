

function getGreeting() {
  const messages = {
    morning: "Good morning!",
    afternoon: "Good afternoon!",
    evening: "Good evening!",
  };

  const hour = new Date().getHours();

  let timeOfDay;
  if (hour >= 5 && hour < 12) {
    timeOfDay = "morning";
  } else if (hour >= 12 && hour < 17) {
    timeOfDay = "afternoon";
  } else if (hour >= 17 && hour < 23) {
    timeOfDay = "evening";
  }

  return messages[timeOfDay];

}
    const paragraph = document.getElementById("greeting");
    paragraph.textContent = getGreeting();