// Matrix Canvas Effect
const canvas = document.getElementById('cyber-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const characters = "0101010101011010011001110011011010110101111000";
const charArray = characters.split('');
const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(3, 6, 15, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        
        if(Math.random() > 0.98) {
            ctx.fillStyle = '#ffffff';
        } else {
            ctx.fillStyle = 'rgba(0, 210, 255, 0.35)';
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 33);

// Typewriter Effect
const words = ["Cybersecurity Engineer", "SOC Analyst", "App Developer", "Graphic Designer"];
let i = 0;
let timer;

function typingEffect() {
	let word = words[i].split("");
	var loopTyping = function() {
		if (word.length > 0) {
			document.getElementById('typewriter').innerHTML += word.shift();
		} else {
			setTimeout(deletingEffect, 2000);
			return false;
		}
		timer = setTimeout(loopTyping, 100);
	};
	loopTyping();
}

function deletingEffect() {
	let word = words[i].split("");
	var loopDeleting = function() {
		if (word.length > 0) {
			word.pop();
			document.getElementById('typewriter').innerHTML = word.join("");
		} else {
			if (words.length > (i + 1)) {
				i++;
			} else {
				i = 0;
			}
			setTimeout(typingEffect, 500);
			return false;
		}
		timer = setTimeout(loopDeleting, 60);
	};
	loopDeleting();
}
typingEffect();

// Scroll Reveal
const sections = document.querySelectorAll('.reveal-section');
const observerOptions = {
    root: null,
    threshold: 0.15
};

const sectionObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});
