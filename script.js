document.addEventListener("DOMContentLoaded", () => {
  const timelineData = [
    {
      title: "11 ноября — памятная дата",
      meta: "Финал кампании",
      text:
        "11 ноября 1480 года завершилось Стояние на Угре. Бескровная победа над Ордой закрепила независимость Руси."
    },
    {
      title: "Отказ от дани Орде",
      meta: "1476 год",
      text:
        "Иван III демонстративно разорвал грамоту хана и прекратил выплату выхода. С этого шага началось открытое противостояние."
    },
    {
      title: "Угроза со стороны Ахмата и союзников",
      meta: "Накануне 1480",
      text:
        "Ахмат искал момент для карательного похода. Ливонцы шли на Псков, братья Ивана III метили к Литве, Казимир IV обещал помощь Орде."
    },
    {
      title: "Поход Ахмата и срыв помощи",
      meta: "Лето 1480",
      text:
        "Ордынская рать дошла до Угры через литовские земли и ждала союзников. Но набег крымцев на Подолье отвлёк Казимира, и помощь не пришла."
    },
    {
      title: "Действия Ивана III и его братьев",
      meta: "Усиление рубежа",
      text:
        "Сына Ивана Молодого поставили держать переправы, а великокняжеские полки пополнились дружинами братьев после примирения."
    },
    {
      title: "Поместное войско — новая сила",
      meta: "Военная реформа",
      text:
        "Дворянская конница, вооружённая на доходы от поместий, стала ядром армии. С каждого надела — один всадник, у знати — целые отряды."
    },
    {
      title: "Первое столкновение и огнестрельное оружие",
      meta: "8 октября 1480",
      text:
        "Пушки и пищали на позициях сорвали переправу Ахмата. Четырёхдневный огонь показал перевес над ордынскими луками."
    },
    {
      title: "Удар по столице Орды",
      meta: "Волга · Сарай",
      text:
        "Отряд Ивана III прошёл по Волге и ударил по беззащитному Сараю. Успех в тылу подорвал мораль войска Ахмата."
    },
    {
      title: "Отступление Ахмата",
      meta: "11 ноября 1480",
      text:
        "Река замёрзла, но хан не решился на бой: союзники не подошли, лошадям нечем кормиться, русская армия не ослабла. Ахмат ушёл, разорив земли Литвы."
    }
  ];

  const timelineList = document.getElementById("timelineList");
  const tocLinks = Array.from(document.querySelectorAll(".toc__link"));

  renderTimeline(timelineData, timelineList);
  setupScrollSpy(tocLinks);
});

function renderTimeline(data, container) {
  if (!container || !data?.length) return;

  container.innerHTML = data
    .map(
      (item, idx) => `
        <article class="timeline-card">
          <div class="timeline-card__marker">${String(idx + 1).padStart(2, "0")}</div>
          <div class="timeline-card__meta">${item.meta || "Событие"}</div>
          <h3 class="timeline-card__title">${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function setupScrollSpy(links) {
  if (!links.length || typeof IntersectionObserver === "undefined") return;

  const targets = links
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const match = targets.find((t) => t.target === entry.target);
        if (!match) return;
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("is-active"));
          match.link.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.5, 1] }
  );

  targets.forEach(({ target }) => observer.observe(target));
}
