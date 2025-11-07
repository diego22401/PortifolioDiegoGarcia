document.addEventListener("DOMContentLoaded", function() {
    
    const toggle = document.querySelector('#dark-toggle');
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
    
  
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        toggle.checked = true;
    }

    
    const textElement = document.querySelector(".Diego");
    const text = "DIEGO GARCIA";
    let index = 0;
    let typing = true;

    function type() {
        if (typing) {
            if (index < text.length) {
                textElement.textContent += text.charAt(index);
                index++;
                setTimeout(type, 150);
            } else {
                typing = false;
                setTimeout(type, 1000);
            }
        } else {
            if (index > 0) {
                textElement.textContent = text.substring(0, index - 1);
                index--;
                setTimeout(type, 100);
            } else {
                typing = true;
                setTimeout(type, 500);
            }
        }
    }
    type();

    
    const telefoneInput = document.getElementById('telefone');
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    });

    
    const form = document.getElementById('contactForm');
    const modal = document.getElementById('modal');
    const closeModal = document.querySelector('.close');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const mensagem = document.getElementById('mensagem').value;

        if (nome && email && telefone && mensagem) {
            modal.style.display = 'block';
            form.reset();
        }
    });

    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const welcome = document.querySelector('.welcome img');
        if (welcome) {
            welcome.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

  
    const animateElements = document.querySelectorAll('.sobremim, .container, .skill, .Abapro img');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});