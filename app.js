// Robust infinite-loop carousel implementation.
const list = document.querySelector('.carousel .list');
let slides = Array.from(list.querySelectorAll('.item'));
const slideCount = slides.length;

// add clones at both ends
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slideCount - 1].cloneNode(true);
list.appendChild(firstClone);
list.insertBefore(lastClone, list.firstChild);

// positionIndex refers to the current position in the DOM (including clones).
let positionIndex = 1; // start at first real slide
// set initial transform without animation
list.style.transition = 'none';
list.style.transform = `translateX(-${positionIndex * 100}%)`;

// indicators (dots)
const indicators = document.querySelectorAll('.carousel-indicators .indicator');

function updateIndicators() {
    if (!indicators) return;
    const active = (positionIndex - 1 + slideCount) % slideCount;
    indicators.forEach((btn, i) => {
        btn.classList.toggle('active', i === active);
    });
}

function goToPosition(index, smooth = true) {
    if (smooth) list.style.transition = 'transform 600ms ease-in-out';
    else list.style.transition = 'none';
    list.style.transform = `translateX(-${index * 100}%)`;
    positionIndex = index;
    updateIndicators();
}

function nextItem() {
    goToPosition(positionIndex + 1, true);
}

function prevItem() {
    goToPosition(positionIndex - 1, true);
}

// After transition, if we're on a clone, jump to the corresponding real slide without animation
list.addEventListener('transitionend', () => {
    if (positionIndex === 0) {
        // Moved to the lastClone at the start — jump to real last
        list.style.transition = 'none';
        positionIndex = slideCount;
        list.style.transform = `translateX(-${positionIndex * 100}%)`;
        updateIndicators();
    } else if (positionIndex === slideCount + 1) {
        // Moved to the firstClone at the end — jump to real first
        list.style.transition = 'none';
        positionIndex = 1;
        list.style.transform = `translateX(-${positionIndex * 100}%)`;
        updateIndicators();
    }
});

// wire up indicator clicks
if (indicators) {
    indicators.forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.index);
            goToPosition(idx + 1, true);
        });
    });
}

// initialize indicators
updateIndicators();

// Vision page appearing



