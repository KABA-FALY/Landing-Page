function toggleTheme() {
      document.documentElement.dataset.theme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    }

    // Carousel functionality
    const track = document.getElementById('carousel-track');
    let index = 0;
    setInterval(() => {
      index = (index + 1) % 3;
      track.style.transform = `translateX(-${index * 100}%)`;
    }, 3000);