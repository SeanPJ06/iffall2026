// Open a description when a Library book is clicked.
var bookWindow = document.getElementById('book-window');
if (bookWindow) {
  var books = document.querySelectorAll('button.book');
  var bookPicture = document.getElementById('book-picture');
  var bookTitle = document.getElementById('book-title');
  var bookDescription = document.getElementById('book-description');

  for (var i = 0; i < books.length; i++) {
    books[i].addEventListener('click', function() {
      var picture = this.querySelector('img');
      bookPicture.src = picture.src;
      bookPicture.alt = picture.alt;
      bookTitle.textContent = picture.alt;
      bookDescription.textContent = this.dataset.description;
      bookWindow.showModal();
    });
  }

  document.getElementById('close-book').addEventListener('click', function() {
    bookWindow.close();
  });
}

// Click Lowly to show or hide his greeting.
var worms = document.querySelectorAll('.worm-button');
for (var j = 0; j < worms.length; j++) {
  worms[j].addEventListener('click', function() {
    var message = this.querySelector('.worm-message');
    message.textContent = 'Hello there! A busy day in Busytown!';
    message.classList.toggle('visible');
    this.classList.remove('wiggle');
    void this.offsetWidth;
    this.classList.add('wiggle');
  });
}

// Move the apple car along the curve of the road.
var car = document.querySelector('.driving-apple');
if (car) {
  var road = document.querySelector('.road-line');
  var path = document.getElementById('car-path');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var paused = reducedMotion.matches;
  var progress = 0.08;
  var previousTime = 0;

  reducedMotion.addEventListener('change', function(event) {
    paused = event.matches;
  });

  function driveCar(time) {
    if (previousTime && !paused) {
      progress = (progress + Math.min(time - previousTime, 50) / 18000) % 1;
    }
    previousTime = time;
    var point = path.getPointAtLength(progress * path.getTotalLength());
    car.style.left = (point.x / 1200 * road.clientWidth) + 'px';
    car.style.top = (road.getBoundingClientRect().top - road.parentElement.getBoundingClientRect().top + point.y) + 'px';
    requestAnimationFrame(driveCar);
  }

  requestAnimationFrame(driveCar);
}