document.addEventListener('DOMContentLoaded', function () {

      // Marca que o JS assumiu. O CSS só esconde conteúdo para animar depois
      // desta classe existir, então sem JS a página aparece inteira.
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. EFEITO DE SCROLL NO HEADER + RASTREAMENTO DO LINK ATIVO
      // As duas tarefas dividem uma única escuta com throttle por rAF. Antes
      // eram duas escutas soltas, a segunda lendo offsetTop de 8 seções a
      // cada evento de scroll.
      var header = document.getElementById('header');
      var navLinks = document.querySelectorAll('.header-nav-center .nav-link');
      var sections = document.querySelectorAll('section[id]');
      var ticking = false;

      function onScrollFrame() {
        var scrollY = window.pageYOffset || document.documentElement.scrollTop;

        if (header) {
          if (scrollY > 40) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
        }

        var currentSection = '';
        sections.forEach(function (section) {
          var sectionTop = section.offsetTop - 140;
          var sectionHeight = section.offsetHeight;
          if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
          }
        });

        if (currentSection) {
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
              link.classList.add('active');
            }
          });
        }

        ticking = false;
      }

      window.addEventListener('scroll', function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(onScrollFrame);
        }
      }, { passive: true });

      onScrollFrame();


      // 2. CONTROLE DO MENU MOBILE GAVETA (EXCLUSIVO MOBILE)
      var mobileMenuBtn = document.getElementById('mobileMenuBtn');
      var mobileDrawer = document.getElementById('mobileDrawer');
      var mobileLinks = document.querySelectorAll('.mobile-link');

      if (mobileMenuBtn && mobileDrawer) {
        function closeMobileMenu() {
          mobileDrawer.classList.remove('open');
          mobileMenuBtn.classList.remove('active');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }

        function toggleMobileMenu() {
          var isOpen = mobileDrawer.classList.toggle('open');
          mobileMenuBtn.classList.toggle('active', isOpen);
          mobileMenuBtn.setAttribute('aria-expanded', isOpen);
        }

        mobileMenuBtn.addEventListener('click', toggleMobileMenu);

        mobileLinks.forEach(function (link) {
          link.addEventListener('click', closeMobileMenu);
        });

        // FECHAR AO CLICAR FORA DA GAVETA
        document.addEventListener('click', function (e) {
          if (mobileDrawer.classList.contains('open') &&
              !mobileDrawer.contains(e.target) &&
              !mobileMenuBtn.contains(e.target)) {
            closeMobileMenu();
          }
        });

        // FECHAR COM ESC: a gaveta cobre a tela e precisa de saída por teclado.
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
            closeMobileMenu();
            mobileMenuBtn.focus();
          }
        });
      }


      // 3. ACCORDION DAS PERGUNTAS FREQUENTES (FAQ)
      // A altura agora é responsabilidade do CSS (grid-template-rows), então
      // o JS não mede mais scrollHeight a cada clique. Só alterna o estado.
      var faqItems = document.querySelectorAll('.faq-item');

      faqItems.forEach(function (item, index) {
        var btn = item.querySelector('.faq-question-btn');
        var panel = item.querySelector('.faq-answer-panel');
        if (!btn || !panel) return;

        // Estado legível para leitor de tela, não só visualmente.
        if (!panel.id) {
          panel.id = 'faq-panel-' + (index + 1);
        }
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', panel.id);

        btn.addEventListener('click', function () {
          var isActive = item.classList.contains('active');

          // FECHA OUTROS ITENS PARA MANTER UM POR VEZ
          faqItems.forEach(function (otherItem) {
            otherItem.classList.remove('active');
            var otherBtn = otherItem.querySelector('.faq-question-btn');
            if (otherBtn) {
              otherBtn.setAttribute('aria-expanded', 'false');
            }
          });

          if (!isActive) {
            item.classList.add('active');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });


      // 4. ENVIO DO FORMULÁRIO COM REDIRECIONAMENTO WHATSAPP
      var projectForm = document.getElementById('projectForm');
      if (projectForm) {
        projectForm.addEventListener('submit', function (e) {
          e.preventDefault();

          var name = document.getElementById('formName').value.trim();
          var phone = document.getElementById('formPhone').value.trim();
          var city = document.getElementById('formCity').value.trim();
          var size = document.getElementById('formSize').value;
          var notes = document.getElementById('formNotes').value.trim();

          var message = 'Olá, equipe da META Construção Rápida!\n\n';
          message += 'Gostaria de solicitar um estudo de projeto:\n';
          message += '• Nome: ' + name + '\n';
          message += '• Telefone: ' + phone + '\n';
          message += '• Região em SC: ' + city + '\n';
          message += '• Área estimada: ' + size + '\n';
          if (notes) {
            message += '• Detalhes do lote: ' + notes + '\n';
          }

          var encodedMessage = encodeURIComponent(message);
          var whatsappUrl = 'https://wa.me/554896948185?text=' + encodedMessage;

          // Abre o WhatsApp com a mensagem formatada
          window.open(whatsappUrl, '_blank');
        });
      }


      // 5. ENTRADA DE CONTEÚDO
      // Itens de grade apenas — eles já são listas. Títulos de seção não
      // entram: a alternância escuro/claro já os anuncia.
      // A classe .motion-ready é o que autoriza o CSS a esconder qualquer
      // coisa. Ela só entra depois que o observador existe de fato, e dentro
      // de try/catch: se algo aqui falhar, nada nunca foi escondido e a
      // página aparece inteira. Conteúdo invisível não é um risco aceitável
      // em troca de uma animação de entrada.
      if (!reduceMotion && 'IntersectionObserver' in window) {
        var revealSelector = [
          '.diff-card',
          '.service-card',
          '.project-card',
          '.team-card',
          '.testimonial-card',
          '.process-step-card',
          '.process-pipeline',
          '.featured-intro',
          '.about-media-wrapper',
          '.contact-card-box',
          '.contact-form-wrapper'
        ].join(',');

        var revealTargets = document.querySelectorAll(revealSelector);

        try {
          var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-in');
                revealObserver.unobserve(entry.target);
              }
            });
          }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

          revealTargets.forEach(function (el) {
            revealObserver.observe(el);
          });

          document.documentElement.classList.add('motion-ready');

          // Rede de segurança em dois estágios. Depois de 3s, se NENHUM alvo
          // foi revelado, o observador não está entregando neste ambiente:
          // revela tudo e desiste da animação. Uma entrada bonita não vale o
          // risco de uma página em branco.
          window.setTimeout(function () {
            var revealed = 0;
            revealTargets.forEach(function (el) {
              if (el.classList.contains('is-in')) revealed++;
            });

            if (revealed === 0) {
              document.documentElement.classList.remove('motion-ready');
              return;
            }

            revealTargets.forEach(function (el) {
              if (!el.classList.contains('is-in') &&
                  el.getBoundingClientRect().top < window.innerHeight * 1.5) {
                el.classList.add('is-in');
              }
            });
          }, 3000);
        } catch (err) {
          document.documentElement.classList.remove('motion-ready');
        }
      }


      // 6. LAÇOS INFINITOS PARAM FORA DA TELA
      // O zoom do hero roda sobre a maior imagem da página; não há motivo
      // para mantê-lo vivo enquanto o visitante lê o rodapé.
      var heroSection = document.querySelector('.hero-section');
      if (heroSection && 'IntersectionObserver' in window) {
        var heroObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            heroSection.classList.toggle('is-offscreen', !entry.isIntersecting);
          });
        }, { threshold: 0 });

        heroObserver.observe(heroSection);
      }

    });
