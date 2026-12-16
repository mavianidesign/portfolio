// Rolagem e arraste do carrossel de Minhas Finanças XR; estilos em project-inovacoes-disruptivas.css.
// A faixa de logos do Laboratório usa animação CSS e não participa deste carrossel.
const financasCarousel = document.querySelector(".financas-carousel__scroller");

if (financasCarousel) {
  // Valores seguros para testar velocidade, arraste e inércia sem alterar a lógica.
  const carouselInteraction = {
    // Multiplica a rolagem vertical do mouse/trackpad convertida para movimento horizontal.
    // Maior = roda mais rápido; menor = movimento mais lento.
    wheelSpeed: 1.5,
    // Limita a velocidade inicial da inércia criada pela roda.
    // Maior = deslize após a roda pode começar mais rápido.
    maxMomentumVelocity: 2,
    // Reduz a velocidade calculada pela roda antes de iniciar a inércia.
    // Menor = mais inércia; maior = menos inércia.
    wheelMomentumDivisor: 60,
    // Multiplica a distância percorrida durante o arraste.
    // Maior = conteúdo acompanha o ponteiro mais rapidamente.
    dragSensitivity: 1.5,
    // Velocidade mínima para iniciar/manter a inércia. Maior = a animação para antes.
    minMomentumVelocity: 0.02,
    // Evita saltos quando o navegador demora a entregar um quadro de animação.
    maxFrameElapsed: 32,
    // Referência de duração de um quadro para o cálculo de desaceleração.
    frameDuration: 48,
    // Atrito aplicado a cada quadro de referência. Entre 0 e 1:
    // mais próximo de 1 = inércia mais longa; mais próximo de 0 = para mais rápido.
    momentumFriction: 0.8,
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pointerId = null;
  let lastPointerX = 0;
  let lastPointerTime = 0;
  let velocity = 0;
  let momentumFrame = null;

  // Move o conteúdo horizontalmente e limita a rolagem ao início e ao fim do carrossel.
  const moveBy = (distance) => {
    // Maior posição válida de rolagem; evita espaço vazio depois do último card.
    const maxScrollLeft = financasCarousel.scrollWidth - financasCarousel.clientWidth;
    const previousScrollLeft = financasCarousel.scrollLeft;
    const nextScrollLeft = Math.min(maxScrollLeft, Math.max(0, previousScrollLeft + distance));

    financasCarousel.scrollLeft = nextScrollLeft;
    // Retorna o deslocamento real: pode ser menor que o pedido ao encostar em uma ponta.
    return nextScrollLeft - previousScrollLeft;
  };

  // Cancela qualquer inércia em andamento antes de uma nova interação.
  const stopMomentum = () => {
    if (momentumFrame) cancelAnimationFrame(momentumFrame);
    momentumFrame = null;
  };

  // Continua o movimento depois da roda ou do arraste, reduzindo a velocidade gradualmente.
  const startMomentum = () => {
    if (reducedMotion.matches || Math.abs(velocity) < carouselInteraction.minMomentumVelocity) return;

    // Momento do último quadro, usado para manter a animação estável em diferentes telas.
    let previousTime = performance.now();
    const tick = (time) => {
      const elapsed = Math.min(time - previousTime, carouselInteraction.maxFrameElapsed);
      previousTime = time;
      const moved = moveBy(velocity * elapsed);

      velocity *= Math.pow(
        carouselInteraction.momentumFriction,
        elapsed / carouselInteraction.frameDuration,
      );

      // Para quando a velocidade fica imperceptível ou quando uma ponta bloqueia o movimento.
      if (Math.abs(velocity) < carouselInteraction.minMomentumVelocity || Math.abs(moved) < 0.01) {
        momentumFrame = null;
        return;
      }

      momentumFrame = requestAnimationFrame(tick);
    };

    momentumFrame = requestAnimationFrame(tick);
  };

  financasCarousel.addEventListener("wheel", (event) => {
    // Deixa a rolagem horizontal nativa passar sem interferência.
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    // Converte a roda vertical em deslocamento horizontal com a velocidade configurada.
    const distance = event.deltaY * carouselInteraction.wheelSpeed;
    const moved = moveBy(distance);

    // Se o carrossel chegou ao limite, a página pode continuar rolando normalmente.
    if (!moved) return;

    event.preventDefault();
    stopMomentum();
    // Define a velocidade inicial da inércia e limita picos de trackpads muito rápidos.
    velocity = Math.max(
      -carouselInteraction.maxMomentumVelocity,
      Math.min(carouselInteraction.maxMomentumVelocity, distance / carouselInteraction.wheelMomentumDivisor),
    );
    startMomentum();
  }, { passive: false });

  financasCarousel.addEventListener("pointerdown", (event) => {
    // Ignora botões secundários/auxiliares do mouse, mas aceita toque, caneta e clique principal.
    if (event.pointerType === "mouse" && event.button !== 0) return;

    stopMomentum();
    pointerId = event.pointerId;
    lastPointerX = event.clientX;
    lastPointerTime = event.timeStamp;
    velocity = 0;
    // Mantém os eventos do ponteiro mesmo se ele sair visualmente da área do carrossel.
    financasCarousel.setPointerCapture(pointerId);
    // Classe usada pelo CSS para indicar que o arraste está ativo.
    financasCarousel.classList.add("is-dragging");
  });

  financasCarousel.addEventListener("pointermove", (event) => {
    // Só o mesmo toque/clique que começou o arraste pode mover o carrossel.
    if (event.pointerId !== pointerId) return;

    // Intervalo desde o último movimento; mínimo de 1 evita divisão por zero.
    const elapsed = Math.max(event.timeStamp - lastPointerTime, 1);
    // Distância horizontal aplicada ao conteúdo, ajustada pela sensibilidade do arraste.
    const distance = (lastPointerX - event.clientX) * carouselInteraction.dragSensitivity;
    const moved = moveBy(distance);

    // Atualiza a velocidade que será usada pela inércia ao soltar o ponteiro.
    velocity = moved / elapsed;
    lastPointerX = event.clientX;
    lastPointerTime = event.timeStamp;
  });

  const endDrag = (event) => {
    if (event.pointerId !== pointerId) return;

    // Libera o ponteiro capturado e encerra o estado visual de arraste.
    if (financasCarousel.hasPointerCapture(pointerId)) {
      financasCarousel.releasePointerCapture(pointerId);
    }

    pointerId = null;
    financasCarousel.classList.remove("is-dragging");
    // Mantém o deslizamento após soltar, exceto para quem reduziu movimento no sistema.
    startMomentum();
  };

  financasCarousel.addEventListener("pointerup", endDrag);
  financasCarousel.addEventListener("pointercancel", endDrag);

  financasCarousel.querySelectorAll("img").forEach((image) => {
    // Evita que a imagem seja arrastada pelo navegador em vez do próprio carrossel.
    image.addEventListener("dragstart", (event) => event.preventDefault());
    // Evita o menu de contexto sobre imagens durante a interação de toque/clique prolongado.
    image.addEventListener("contextmenu", (event) => event.preventDefault());
  });
}
