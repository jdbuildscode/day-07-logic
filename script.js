// ARRAYS — lists of things
let skills = [
  { name: "HTML", status: "learned" },
  { name: "CSS", status: "learned" },
  { name: "Flexbox", status: "learned" },
  { name: "JavaScript", status: "in-progress" },
  { name: "React", status: "in-progress" },
  { name: "TypeScript", status: "in-progress" }
]

// LOOPS — show all skills
function showAll() {
  let list = document.getElementById("filtered-list")
  list.innerHTML = ""
  for (let i = 0; i < skills.length; i++) {
    let skill = skills[i]
    list.innerHTML += "<li>" + skill.name +
      "<span class='" + skill.status + "'>" + skill.status + "</span></li>"
  }
}

// CONDITIONS — show only learned skills
function showLearned() {
  let list = document.getElementById("filtered-list")
  list.innerHTML = ""
  for (let i = 0; i < skills.length; i++) {
    let skill = skills[i]
    if (skill.status === "learned") {
      list.innerHTML += "<li>" + skill.name +
        "<span class='learned'>learned</span></li>"
    }
  }
}

// CONDITIONS — show only in progress skills
function showInProgress() {
  let list = document.getElementById("filtered-list")
  list.innerHTML = ""
  for (let i = 0; i < skills.length; i++) {
    let skill = skills[i]
    if (skill.status === "in-progress") {
      list.innerHTML += "<li>" + skill.name +
        "<span class='in-progress'>in progress</span></li>"
    }
  }
}

// Show skills list on page load
function showSkillsList() {
  let list = document.getElementById("skills-list")
  for (let i = 0; i < skills.length; i++) {
    list.innerHTML += "<li>" + skills[i].name +
      "<span class='" + skills[i].status + "'>" + skills[i].status + "</span></li>"
  }
}

// CONDITIONS — progress message
function checkProgress() {
  let days = 7
  let message = document.getElementById("progress-message")
  if (days < 7) {
    message.innerHTML = "🔥 Just getting started!"
    message.style.color = "#ffaa00"
  } else if (days < 30) {
    message.innerHTML = "💪 Building momentum. Keep going!"
    message.style.color = "#00aaff"
  } else if (days < 90) {
    message.innerHTML = "🚀 Serious progress. You are unstoppable!"
    message.style.color = "#00ff88"
  } else {
    message.innerHTML = "🏆 Elite level. You made it!"
    message.style.color = "#ffaa00"
  }
}

// Run on page load
showSkillsList()
checkProgress()
showAll()