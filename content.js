function autoConnect() {
  // Collect all "Connect" buttons
  const connectButtons = Array.from(
    document.querySelectorAll("button")
  ).filter(btn => btn.innerText.trim() === "Connect");

  let i = 0;

  function clickNext() {
    if (i >= connectButtons.length) {
      console.log("Done connecting.");
      return;
    }

    const btn = connectButtons[i];
    if (btn) {
      btn.scrollIntoView({ behavior: "smooth", block: "center" });
      btn.click();
      console.log("Clicked Connect on:", btn);

      // After clicking Connect, check for confirmation popup
      setTimeout(() => {
        const sendBtn =
          document.querySelector('button[aria-label="Send now"]') ||
          document.querySelector('button[aria-label="Send without a note"]');

        if (sendBtn) {
          sendBtn.click();
          console.log("Clicked Send without a note");
        }
      }, 1000);
    }

    i++;
    setTimeout(clickNext, 3000); // move to next after 3s
  }

  clickNext();
}

autoConnect();
