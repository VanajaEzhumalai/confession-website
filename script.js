function openPopup() {
  document.getElementById("audioPopup").classList.remove("hidden");
}

function closePopup() {
  const audio = document.getElementById("popupAudio");
  audio.pause();
  document.getElementById("audioPopup").classList.add("hidden");
}

window.onload = () => {
  setTimeout(() => {
    document.getElementById("main-heading").classList.remove("hidden");
  }, 1000);

  setTimeout(() => {
    document.getElementById("photo").classList.remove("hidden");
  }, 2000);

  setTimeout(() => {
    document.getElementById("message").classList.remove("hidden");
  }, 3000);
};


