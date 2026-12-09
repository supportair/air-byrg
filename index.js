const express = require('express');
const path = require('path');

const app = express();

// Отдаём картинку (сработает, даже если cat.png в папке public или в корне)



app.get('/', (req, res) => {
    const userId = req.query.id || 'Клик без ID (Просто переход на сайт)';
    const mskTime = new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" });
    
    // Пишем лог в панель Vercel вместо файла ips.txt (чтобы не было ошибки EROFS)
    console.log(`[НОВЫЙ КЛИК] ${mskTime} | ID: ${userId}`);

    res.send(`<!DOCTYPE html>

<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Учебная тренировка по информационной безопасности</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <style>
    :root {
      --ink: #19221d;
      --forest: #1f5d46;
      --leaf: #dcebb2;
      --paper: #f7f5ed;
      --line: #d5ddd0;
      --accent: #f2b84b;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      color: var(--ink);
      background:
        radial-gradient(circle at 6% 8%, rgba(220, 235, 178, .9) 0 11%, transparent 25%),
        radial-gradient(circle at 96% 88%, rgba(242, 184, 75, .16) 0 9%, transparent 23%),
        var(--paper);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      min-height: 100vh;
    }

    .page-grid {
      background-image: linear-gradient(rgba(31, 93, 70, .045) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 93, 70, .045) 1px, transparent 1px);
      background-size: 28px 28px;
    }

    .eyebrow::before {
      content: "";
      width: .65rem;
      height: .65rem;
      border-radius: 999px;
      background: var(--accent);
      display: inline-block;
      margin-right: .55rem;
      box-shadow: 0 0 0 5px rgba(242, 184, 75, .18);
    }

    .cat-frame {
      position: relative;
      overflow: hidden;
      background: #d9d0b5;
      box-shadow: 18px 18px 0 var(--leaf);
      animation: reveal-image .8s cubic-bezier(.2, .8, .2, 1) both;
    }

    .cat-frame::after {
      content: "";
      position: absolute;
      inset: 0;
      border: 1px solid rgba(25, 34, 29, .16);
      pointer-events: none;
    }

    .cat-frame img {
      display: block;
      width: 100%;
      height: auto;
    }

    .copy-reveal { animation: copy-in .75s .16s cubic-bezier(.2, .8, .2, 1) both; }

    .recommendation {
      border-top: 1px solid var(--line);
      animation: copy-in .6s calc(.33s + var(--delay)) cubic-bezier(.2, .8, .2, 1) both;
    }

    .recommendation-number {
      color: var(--forest);
      font-family: Georgia, "Times New Roman", serif;
      font-size: 1.75rem;
      font-style: italic;
      line-height: 1;
    }

    .report-link {
      display: inline-flex;
      align-items: center;
      gap: .7rem;
      color: #fff;
      background: var(--forest);
      padding: .9rem 1.15rem;
      font-weight: 750;
      text-decoration: none;
      transition: transform .2s ease, background .2s ease;
    }

    .report-link:hover { background: #174735; transform: translateY(-2px); }
    .report-link:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }

    @keyframes reveal-image {
      from { opacity: 0; transform: translateY(22px) rotate(-1.5deg); }
      to { opacity: 1; transform: translateY(0) rotate(0); }
    }

    @keyframes copy-in {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 720px) {
      .cat-frame { box-shadow: 10px 10px 0 var(--leaf); }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    }
  </style>
</head>
<body class="page-grid">
  <main class="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-6 sm:px-8 sm:py-10 lg:px-10">
    <header class="flex items-center justify-between border-b border-[#d5ddd0] pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#547161]">
      <span>Информационная безопасность</span>
      <span>Тренировка</span>
    </header>

    <section class="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)] lg:gap-16 lg:py-14" aria-labelledby="training-title">
      <figure class="m-0">
        <div class="cat-frame">
          <img src="https://habrastorage.org/r/w1560/getpro/habr/upload_files/f66/862/ecf/f66862ecf2401ae911a81fb3dbb29640.png" alt="Мем с котом" referrerpolicy="no-referrer" decoding="async">
        </div>
        <figcaption class="mt-5 max-w-md text-sm leading-6 text-[#5a6a60]">
          Знакомое и привлекательное предложение в письме может оказаться приманкой. Перед переходом остановитесь и проверьте источник.
        </figcaption>
      </figure>

      <div class="copy-reveal">
        <p class="eyebrow mb-5 text-sm font-bold uppercase tracking-[0.12em] text-[#1f5d46]">Это была тренировка ИБ</p>
        <h1 id="training-title" class="max-w-xl text-4xl font-extrabold tracking-[-0.045em] text-[#19221d] sm:text-5xl lg:text-6xl">
          Вы перешли<br>по фишинговой ссылке
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-8 text-[#445249] sm:text-xl">
          Ничего страшного: данная ссылка не запрашивает пароли, не загружает файлы и не запускает сторонние программы.
        </p>

<p class="mt-9 max-w-xl text-lg leading-8 text-[#445249] sm:text-xl">
         Чтобы в бущем уверенно отличать учебные тесты от настоящих ловушек злоумышленников, ознакомьтесь с памяткой ниже:
        </p>

        <div class="mt-8 max-w-xl">
          <div class="recommendation grid grid-cols-[2.6rem_1fr] gap-3 py-5" style="--delay: .02s">
            <span class="recommendation-number">01</span>
            <p class="m-0 text-[15px] leading-6 text-[#354239]"><strong class="text-[#19221d]">Не переходите по ссылке и не открывайте вложение,</strong> если письмо вы не ждали или оно создаёт ощущение срочности.</p>
          </div>
          <div class="recommendation grid grid-cols-[2.6rem_1fr] gap-3 py-5" style="--delay: .09s">
            <span class="recommendation-number">02</span>
            <p class="m-0 text-[15px] leading-6 text-[#354239]"><strong class="text-[#19221d]">Проверьте полный адрес отправителя и домен ссылки.</strong> Имя в поле «От кого» можно подделать.</p>
          </div>
          <div class="recommendation grid grid-cols-[2.6rem_1fr] gap-3 py-5" style="--delay: .16s">
            <span class="recommendation-number">03</span>
            <p class="m-0 text-[15px] leading-6 text-[#354239]"><strong class="text-[#19221d]">Если сомневаетесь, уточните запрос по известному каналу</strong> или перешлите письмо в отдел обеспечения безопасности.</p>
          </div>
        </div>

        <p class="mt-4 max-w-xl text-lg font-bold leading-8 text-[#1f5d46]">
          Пожалуйста, прямо сейчас сообщите в отдел обеспечения безопасности (Тел:448 или почта:v.popova@air-burg.ru). Это нужно для проверки скорости реагирования специалиста по информационной бехопасности
        </p>
      </div>
    </section>

    <footer class="flex flex-col justify-between gap-2 border-t border-[#d5ddd0] pt-4 text-xs leading-5 text-[#5a6a60] sm:flex-row sm:items-center">
      <span>Тренировка по повышению осведомлённости сотрудников и проверки скорости реагирования специалиста ИБ</span>
      <span>Переход по ссылке зафиксирован только для результатов тренировки</span>
    </footer>
  </main>


</body>
</html>
`); 
});

module.exports = app;
