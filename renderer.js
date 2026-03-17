// Listen for exit shortcut
window.launcher.onExitShortcut(() => {
  const pw = prompt("Enter admin password to exit:");
  if (pw === "12345") {
    window.close();
    window.close(); // extra call for safety
  } else if (pw !== null) {
    alert("❌ Wrong password");
  }
});