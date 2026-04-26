const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const header = document.querySelector('header');
const sections = document.querySelectorAll('section');
const heroHeading = document.querySelector('.hero h1');
const terminalCode = document.getElementById('typedCode');

smoothScrollLinks.forEach(link => {
    link.addEventListener('click', function (event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.style.backgroundColor = 'rgba(6, 17, 10, 0.98)';
    } else {
        header.style.backgroundColor = 'rgba(6, 17, 10, 0.94)';
    }
});

const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(section);
});

function typeHeroLine(parts, partIndex = 0, charIndex = 0) {
    if (!heroHeading) return;

    const currentPart = parts[partIndex];
    const isTagged = Boolean(currentPart.className);
    const partText = currentPart.text;
    const typedText = partText.slice(0, charIndex);

    const renderedParts = parts.slice(0, partIndex).map(part => {
        return part.className
            ? `<span class="${part.className}">${part.text}</span>`
            : part.text;
    }).join('');

    const currentRendered = isTagged
        ? `<span class="${currentPart.className}">${typedText}</span>`
        : typedText;

    heroHeading.innerHTML = `${renderedParts}${currentRendered}<span class="cursor">|</span>`;

    if (charIndex < partText.length) {
        setTimeout(() => typeHeroLine(parts, partIndex, charIndex + 1), 70);
        return;
    }

    if (partIndex < parts.length - 1) {
        setTimeout(() => typeHeroLine(parts, partIndex + 1, 0), 120);
        return;
    }

    const finalText = parts.map(part => part.className
        ? `<span class="${part.className}">${part.text}</span>`
        : part.text).join('');
    heroHeading.innerHTML = finalText;
}

const terminalLines = [
    '// current workspace',
    'const portfolio = {',
    '  name: "Mia Taylor",',
    '  style: "green + amber codebase",',
    '  focus: "planning, business, backend, robotics, IT"',
    '};',
    '',
    '// build the portfolio like a real repo',
    'npm run dev'
];

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function typeTerminalLine(lineIndex = 0, charIndex = 0) {
    if (!terminalCode) return;

    const currentLine = terminalLines[lineIndex];
    const typedText = currentLine.slice(0, charIndex);
    const previous = terminalLines.slice(0, lineIndex).map(escapeHtml).join('\n');
    terminalCode.innerHTML = `${previous}${previous ? '\n' : ''}${escapeHtml(typedText)}<span class="cursor">|</span>`;

    if (charIndex < currentLine.length) {
        setTimeout(() => typeTerminalLine(lineIndex, charIndex + 1), 35);
        return;
    }

    if (lineIndex < terminalLines.length - 1) {
        setTimeout(() => typeTerminalLine(lineIndex + 1, 0), 180);
        return;
    }

    terminalCode.textContent = terminalLines.join('\n');
}

window.addEventListener('load', () => {
    const heroParts = [
        { text: "Hi, I'm " },
        { text: 'Mia Taylor', className: 'highlight' }
    ];

    typeHeroLine(heroParts);
    typeTerminalLine();
});

const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-6px) scale(1.01)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});
