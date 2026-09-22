(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const route = document.querySelector('.route-section');
  const routeIntro = document.querySelector('.route-intro');
  if (route && routeIntro) {
    ScrollTrigger.matchMedia({
      '(min-width: 901px)': function () {
        ScrollTrigger.create({
          trigger: route,
          start: 'top top+=96',
          end: 'bottom bottom-=90',
          pin: routeIntro,
          pinSpacing: false,
          invalidateOnRefresh: true
        });
      }
    });
  }

  const cards = gsap.utils.toArray('.participate-section .cta-card');
  if (cards.length) {
    ScrollTrigger.matchMedia({
      '(min-width: 621px)': function () {
        gsap.fromTo(cards,
          { y: 90, opacity: 0, scale: .92 },
          {
            y: 0, opacity: 1, scale: 1,
            stagger: .14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.participate-section',
              start: 'top 83%',
              end: 'top 24%',
              scrub: .8,
              invalidateOnRefresh: true
            }
          }
        );
      },
      '(max-width: 620px)': function () {
        cards.forEach(function (card, index) {
          gsap.fromTo(card,
            { scale: .92, opacity: .68 },
            {
              scale: 1, opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'top top+=' + (88 + index * 13),
                scrub: true
              }
            }
          );
        });
      }
    });
  }
})();
