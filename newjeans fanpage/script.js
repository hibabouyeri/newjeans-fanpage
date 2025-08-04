
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("form-message").textContent = "💌 Message sent to NewJeans! Thank you!";
  this.reset();
});
function playSong(title, path) {
  const player = document.getElementById("player");
  const source = player.querySelector("source");
  const songLabel = document.getElementById("current-song");

  source.src = path;     // Update the song file
  player.load();         // Reload the audio element
  player.play();         // Start playing
  songLabel.textContent = `Now Playing: ${title}`;
}
