"use client";
import React, { useEffect, useMemo, useState } from "react";

const translations = {
  EN: {
    nav: { home: "Home", project: "Project", about: "About Us", contact: "Contact" },
    hero: {
      eyebrow: "Creative Direction / Digital Design",
      title: "A minimal studio landing page centered around a 3D cube, motion, and reveal.",
      services: [
        {
          title: "Web Development",
          text: "Fast, responsive websites and landing pages for startups and businesses.",
        },
        {
          title: "Brand & Visual Design",
          text: "Interface design, wireframes, visual systems, and polished brand presentation.",
        },
        {
          title: "UI/UX Design",
          text: "Clear user journeys, dashboards, websites, mobile apps, and practical interface logic.",
        },
        {
          title: "3D & Motion",
          text: "Product renders, cinematic loops, visual experiments, and premium motion content.",
        },
      ],
    },
    projects: {
      eyebrow: "Featured 3D Work",
      title: "As the cube fills the screen, the work becomes the interface.",
      text: "This section is built to feel like a reveal, not just a content block. The scroll pushes the viewer deeper into the cube, then transitions into selected 3D projects with a darker cinematic stage.",
      cards: [
        {
          category: "3D Product",
          title: "Luxury Objects",
          text: "High-end product renders with controlled lighting, soft reflections, and premium composition.",
        },
        {
          category: "Motion",
          title: "Animated Campaigns",
          text: "Short-form motion pieces for ads, hero banners, and visual storytelling with cinematic timing.",
        },
        {
          category: "Environment",
          title: "Spatial Concepts",
          text: "Atmospheric scenes, installations, and abstract visual systems built for strong first impact.",
        },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Premium digital direction with clean structure and controlled motion.",
      p1: "The composition stays minimal on purpose. Strong negative space, restrained typography, and one central object create a more memorable first impression than dense layouts overloaded with content.",
      p2: "Next, this can be extended with a real project gallery, hover-driven transitions, custom type scaling, and individual pages for selected work.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Ready to build this into a full portfolio with real projects and polished interactions.",
    },
  },
  RU: {
    nav: { home: "Главная", project: "Проекты", about: "О нас", contact: "Контакты" },
    hero: {
      eyebrow: "Креативное направление / Digital Design",
      title: "Минималистичный studio landing с акцентом на 3D куб, движение и эффект раскрытия.",
      services: [
        {
          title: "Веб-разработка",
          text: "Быстрые адаптивные сайты и landing pages для брендов и бизнеса.",
        },
        {
          title: "Брендинг и визуал",
          text: "Дизайн интерфейсов, wireframes, визуальные системы и фирменная подача.",
        },
        {
          title: "UI/UX дизайн",
          text: "Понятные user flow, dashboards, сайты, мобильные приложения и логичная структура интерфейса.",
        },
        {
          title: "3D и motion",
          text: "Предметные рендеры, cinematic loops, визуальные эксперименты и премиальный motion-контент.",
        },
      ],
    },
    projects: {
      eyebrow: "Избранные 3D проекты",
      title: "Когда куб заполняет экран, сами проекты становятся интерфейсом.",
      text: "Этот блок работает как reveal-сцена, а не просто как секция с контентом. Скролл будто затягивает внутрь куба, после чего открываются selected 3D projects на тёмной cinematic-сцене.",
      cards: [
        {
          category: "3D Product",
          title: "Luxury Objects",
          text: "Премиальные предметные рендеры с контролируемым светом, мягкими отражениями и выверенной композицией.",
        },
        {
          category: "Motion",
          title: "Animated Campaigns",
          text: "Короткие motion-ролики для рекламы, hero banner и визуального сторителлинга с кинематографичным ритмом.",
        },
        {
          category: "Environment",
          title: "Spatial Concepts",
          text: "Атмосферные сцены, инсталляции и абстрактные визуальные системы для сильного первого впечатления.",
        },
      ],
    },
    about: {
      eyebrow: "О нас",
      title: "Премиальное digital-направление с чистой структурой и контролируемым движением.",
      p1: "Композиция специально остаётся минималистичной. Сильное отрицательное пространство, сдержанная типографика и один центральный объект создают более запоминающееся первое впечатление, чем перегруженные макеты.",
      p2: "Дальше это можно расширить до полноценной галереи проектов, hover-переходов, кастомного масштабирования типографики и отдельных страниц для избранных работ.",
    },
    contact: {
      eyebrow: "Контакты",
      title: "Готово к превращению в полноценное портфолио с реальными проектами и отполированными интеракциями.",
    },
  },
  AM: {
    nav: { home: "Գլխավոր", project: "Նախագծեր", about: "Մեր մասին", contact: "Կոնտակտ" },
    hero: {
      eyebrow: "Կրեատիվ ուղղություն / Թվային դիզայն",
      title: "Մինիմալիստական studio landing՝ կենտրոնացած 3D խորանարդի, շարժման և բացահայտման էֆեկտի վրա։",
      services: [
        {
          title: "Վեբ մշակում",
          text: "Արագ և ադապտիվ կայքեր ու landing pages բրենդների և բիզնեսի համար։",
        },
        {
          title: "Բրենդինգ և վիզուալ",
          text: "Ինտերֆեյսների դիզայն, wireframes, վիզուալ համակարգեր և բրենդային ներկայացում։",
        },
        {
          title: "UI/UX դիզայն",
          text: "Հստակ user flow, dashboards, կայքեր, mobile apps և ինտերֆեյսի տրամաբանական կառուցվածք։",
        },
        {
          title: "3D և motion",
          text: "Ապրանքային ռենդերներ, cinematic loops, վիզուալ փորձարկումներ և պրեմիում motion content։",
        },
      ],
    },
    projects: {
      eyebrow: "Ընտրված 3D նախագծեր",
      title: "Երբ խորանարդը լցնում է էկրանը, նախագծերն իրենք են դառնում ինտերֆեյսը։",
      text: "Այս բաժինը կառուցված է reveal էֆեկտի նման, ոչ թե որպես սովորական կոնտենտ բլոկ։ Scroll-ը դիտողին խորացնում է խորանարդի մեջ, ապա բացում է ընտրված 3D նախագծերը մութ cinematic միջավայրում։",
      cards: [
        {
          category: "3D Product",
          title: "Luxury Objects",
          text: "Պրեմիում արտադրանքի ռենդերներ՝ վերահսկվող լուսավորությամբ, մեղմ արտացոլումներով և ճշգրիտ կոմպոզիցիայով։",
        },
        {
          category: "Motion",
          title: "Animated Campaigns",
          text: "Կարճ motion հոլովակներ գովազդի, hero banner-ի և վիզուալ storytelling-ի համար՝ cinematic ռիթմով։",
        },
        {
          category: "Environment",
          title: "Spatial Concepts",
          text: "Մթնոլորտային տեսարաններ, ինստալացիաներ և աբստրակտ վիզուալ համակարգեր՝ ուժեղ առաջին տպավորության համար։",
        },
      ],
    },
    about: {
      eyebrow: "Մեր մասին",
      title: "Պրեմիում թվային ուղղություն՝ մաքուր կառուցվածքով և վերահսկվող շարժումով։",
      p1: "Կոմպոզիցիան միտումնավոր մնում է մինիմալիստական։ Ուժեղ բաց տարածությունը, զուսպ տիպոգրաֆիան և մեկ կենտրոնական օբյեկտը ստեղծում են ավելի հիշվող առաջին տպավորություն, քան ծանրաբեռնված layout-ները։",
      p2: "Հաջորդ փուլում սա կարելի է զարգացնել իրական նախագծերի gallery-ի, hover transitions-ի, custom typography scaling-ի և առանձին project pages-ի միջոցով։",
    },
    contact: {
      eyebrow: "Կոնտակտ",
      title: "Պատրաստ է վերածվելու լիարժեք պորտֆոլիոյի՝ իրական նախագծերով և հղկված ինտերակցիաներով։",
    },
  },
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollRange = window.innerHeight * 1.6;
      const next = clamp(window.scrollY / scrollRange, 0, 1);
      setProgress(next);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return progress;
}

function VoxelCube({ progress }) {
  const cells = useMemo(() => {
    const points = [];
    const seen = new Set();

    const add = (x, y, z, glow = false) => {
      const key = `${x}-${y}-${z}`;
      if (!seen.has(key)) {
        seen.add(key);
        points.push({ x, y, z, glow });
      }
    };

    for (let x = -2; x <= 2; x += 1) {
      for (let y = -2; y <= 2; y += 1) {
        for (let z = -2; z <= 2; z += 1) {
          const shell = Math.abs(x) === 2 || Math.abs(y) === 2 || Math.abs(z) === 2;
          const carved =
            (Math.abs(x) <= 1 && Math.abs(y) <= 1 && z === 2) ||
            (Math.abs(z) <= 1 && Math.abs(y) <= 1 && x === -2) ||
            (Math.abs(x) <= 1 && Math.abs(z) <= 1 && y === -2) ||
            (x === 2 && y === 2 && z >= -1 && z <= 1) ||
            (z === -2 && x >= -1 && x <= 1 && y === 2);

          if (shell && !carved) {
            const glow =
              (x === 1 && y <= 1 && z === 2) ||
              (x === -2 && y === 0 && z >= -1 && z <= 1) ||
              (y === -2 && x >= -1 && x <= 1 && z === 0) ||
              (x === 0 && y === 1 && z === -2) ||
              (x === 2 && y === -1 && z === 1);
            add(x, y, z, glow);
          }
        }
      }
    }

    return points.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
  }, []);

  const scale = lerp(1.02, 4.4, progress);
  const translateY = lerp(0, 195, progress);
  const translateX = lerp(0, -10, progress);
  const rotateZ = lerp(45, 39, progress);
  const rotateX = lerp(58, 63, progress);
  const rotateY = lerp(-18, -6, progress);
  const opacity = lerp(1, 0.12, clamp((progress - 0.73) / 0.27, 0, 1));

  return (
    <div
      className="relative transition-transform duration-200 will-change-transform"
      style={{
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
        opacity,
      }}
    >
      <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8c9aff]/28 blur-[95px] dark:bg-[#7b86ff]/26" />
      <div className="absolute left-1/2 top-1/2 h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9deff]/40 blur-[36px] dark:bg-[#b8c0ff]/20" />

      <div className="relative h-[360px] w-[360px]">
        {cells.map((cell, index) => {
          const unit = 28;
          const isoX = (cell.x - cell.z) * unit;
          const isoY = (cell.x + cell.z) * unit * 0.56 - cell.y * unit * 0.94;
          const depth = cell.x + cell.y + cell.z;

          return (
            <div
              key={`${cell.x}-${cell.y}-${cell.z}-${index}`}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(${isoX}px, ${isoY}px)`,
                zIndex: 200 + depth,
              }}
            >
              <div className="relative h-[33px] w-[33px]">
                <div
                  className="absolute inset-0 rounded-[7px] border border-black/5 dark:border-white/8"
                  style={{
                    background: cell.glow
                      ? "linear-gradient(180deg, rgba(176,187,255,1) 0%, rgba(132,147,255,1) 100%)"
                      : "linear-gradient(180deg, rgba(108,112,132,1) 0%, rgba(86,90,108,1) 100%)",
                    boxShadow: cell.glow
                      ? "0 0 20px rgba(144,160,255,0.95), 0 0 42px rgba(144,160,255,0.4)"
                      : "0 10px 18px rgba(0,0,0,0.08)",
                  }}
                />
                <div className="absolute inset-x-[3px] top-[3px] h-[11px] rounded-[5px] bg-white/16" />
                <div className="absolute bottom-[3px] right-[3px] h-[9px] w-[9px] rounded-full bg-black/12 blur-[2px] dark:bg-white/10" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NavBar({ progress, lang, setLang, dark, setDark }) {
  const dim = clamp(progress * 1.4, 0, 1);
  const t = translations[lang];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-6 md:px-10">
        <svg className="h-[26px] w-auto md:h-[30px]" viewBox="0 0 73 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M62.2739 0C59.6059 2.45275 56.9353 4.90308 54.2674 7.35583C53.9394 7.64553 52.3724 8.96365 49.9335 8.97813H49.9127C47.4738 8.96365 45.9068 7.64553 45.5788 7.35583C42.9108 4.90308 40.2403 2.45275 37.5723 0H41.6224C43.1737 1.504 45.1545 3.3677 47.4503 5.40763C48.0152 5.90977 48.8247 6.60504 49.9257 6.62676C51.0241 6.60504 51.831 5.90736 52.3959 5.40763C54.6942 3.3677 56.6725 1.504 58.2238 0H62.2739Z" fill={dark ? "#F5F5F7" : "#232323"}/>
          <path d="M72.9997 10.9297C70.3489 13.3824 67.6955 15.8328 65.0447 18.2855C64.7189 18.5752 63.162 19.8933 60.7388 19.9078H60.7181C58.6441 19.8958 57.2062 18.9301 56.6295 18.469C56.5312 18.3917 56.4588 18.3266 56.4122 18.2855C56.3476 18.2252 56.2803 18.1648 56.2157 18.102C55.2304 17.1702 54.1364 16.1539 52.9494 15.082C52.9313 15.0675 52.9132 15.0506 52.8951 15.0337C52.6985 14.8575 52.502 14.6788 52.3003 14.5002C51.7391 14.0005 50.9374 13.3028 49.846 13.281C48.7521 13.3028 47.9478 13.998 47.3866 14.5002C45.1056 16.5401 43.1376 18.4038 41.5963 19.9078H37.5723C40.223 17.4551 42.8764 15.0047 45.5272 12.552C45.853 12.2623 47.4099 10.9442 49.8331 10.9297H49.8538C52.277 10.9442 53.8338 12.2623 54.1597 12.552C55.3131 13.619 56.4665 14.6861 57.6199 15.7507C57.8346 15.9438 58.0518 16.1394 58.2716 16.3373C58.8328 16.8395 59.6371 17.5347 60.7311 17.5565C61.8224 17.5347 62.6241 16.837 63.1853 16.3373C65.4688 14.2974 67.4343 12.4337 68.9756 10.9297H72.9997Z" fill={dark ? "#F5F5F7" : "#232323"}/>
          <path d="M26.5635 15.4004H33.9424V19.6699H25.959C24.8105 19.6699 23.8082 19.3075 22.9482 18.5869C23.1293 18.4437 23.2916 18.3011 23.4346 18.1738L25.0879 16.6787C25.5676 16.2392 26.0286 15.8101 26.4717 15.3955C26.5021 15.397 26.5326 15.4004 26.5635 15.4004ZM20.0723 7.57812C20.6241 8.05556 21.4005 8.62902 22.4209 8.64941H22.4277C22.9745 8.6385 23.45 8.46594 23.8594 8.23633C23.81 8.67909 23.7832 9.14775 23.7832 9.64258C23.7833 11.1429 24.0189 12.5063 24.4922 13.5996C24.9064 14.5636 25.4334 15.1378 26.0713 15.3281C25.1899 16.1506 24.2377 17.026 23.2207 17.9346C23.0643 18.0738 22.8919 18.2234 22.7041 18.3691C22.2274 17.9167 21.7962 17.348 21.4141 16.6592C20.4166 14.8559 19.918 12.636 19.918 9.99512C19.918 9.15639 19.9697 8.34944 20.0723 7.57812ZM33.9424 1.70215H30.6035L30.5566 1.74707C29.8125 2.47317 28.9691 3.2829 28.0391 4.15625H26.5635C25.672 4.15633 24.9725 4.72398 24.4639 5.8623C24.2069 6.43877 24.0246 7.09395 23.9131 7.82617C23.4915 8.09972 23.0007 8.31603 22.4238 8.32812C21.5263 8.30893 20.8306 7.80775 20.293 7.34473L20.127 7.19824C20.3641 5.69182 20.8028 4.32837 21.4424 3.13867C22.5657 1.04647 24.0717 0 25.9609 0H33.9424V1.70215ZM33.9424 4.15625H28.5068C29.3216 3.38814 30.0676 2.67266 30.7344 2.02246H33.9424V4.15625Z" fill={dark ? "#D8DBE7" : "#252933"}/>
          <path d="M9.99512 12.8066C10.2471 12.8081 10.4893 12.8268 10.7217 12.8545C10.9783 13.9651 11.1847 14.7262 11.3418 15.1377C11.5015 15.5519 11.7431 15.7606 12.0703 15.7607C12.2475 15.7607 12.3998 15.6765 12.5283 15.5059C12.6569 15.3373 12.7217 15.1029 12.7217 14.8057V13.4307C13.5173 13.8064 14.027 14.2391 14.1953 14.3887C14.899 15.0396 15.6029 15.6904 16.3066 16.3408C16.2159 17.3774 15.7982 18.2516 15.0537 18.9609C14.2588 19.7146 13.3078 20.0908 12.2031 20.0908C11.2484 20.0908 10.3907 19.7889 9.62891 19.1826C8.77963 18.5039 8.17979 17.5303 7.8252 16.2666C7.76883 16.0616 7.54958 15.129 7.16699 13.4697C7.87612 13.1227 8.82614 12.8135 9.97656 12.8066H9.99512ZM3.58105 19.8223H0V19.7295C0.60018 19.1744 1.20046 18.6194 1.80078 18.0645C2.39431 17.5158 2.98748 16.9667 3.58105 16.418V19.8223ZM3.58105 15.9814L0 19.292V10.3799C1.11697 9.34651 2.23411 8.31324 3.35156 7.28027C3.42818 7.20945 3.50443 7.13821 3.58105 7.06738V15.9814ZM12.7217 2.13867C14.411 2.46268 15.486 3.37326 15.7461 3.60449C15.9399 3.78377 16.1343 3.96234 16.3281 4.1416V15.9053L16.3262 15.9014C16.3262 15.9079 16.3252 15.9144 16.3252 15.9209L14.4111 14.1514V14.1504L14.4092 14.1484L14.2246 13.9922C13.9436 13.7637 13.4325 13.3919 12.7217 13.0752V2.13867ZM8.16406 2.98828C8.78856 4.29003 9.38385 6.36317 9.94824 9.21094C10.2099 10.5192 10.4431 11.6233 10.6465 12.5234C10.4373 12.5021 10.2209 12.4877 9.99707 12.4863H9.97461C8.80344 12.4933 7.83057 12.7988 7.09375 13.1494C7.0205 12.8312 6.94042 12.4893 6.85645 12.123C6.33427 9.85013 5.87992 8.07123 5.49023 6.78613C5.35716 6.35385 5.2299 5.97669 5.10938 5.6543C5.8486 4.97095 6.58832 4.28813 7.32715 3.60449C7.44491 3.4998 7.72994 3.25473 8.16406 2.98828ZM4.29785 0C5.84613 0 7.08703 0.900005 8.02051 2.7002C7.5508 2.98569 7.24209 3.25063 7.11426 3.36426L7.11133 3.36719L4.98242 5.33496C4.66851 4.56817 4.40239 4.20169 4.17773 4.2373C3.95763 4.30049 3.80156 4.41004 3.71387 4.56445C3.62619 4.71895 3.58105 4.93472 3.58105 5.21094V6.63086L0 9.94238V4.20605C7.54271e-05 2.78302 0.446566 1.69939 1.34082 0.955078C2.11035 0.318535 3.09593 6.85478e-05 4.29785 0ZM16.3281 3.70508L15.9619 3.36719V3.36621L15.96 3.36426L15.7754 3.20801C15.3196 2.83747 14.258 2.09133 12.7217 1.81152V0.210938H16.3281V3.70508Z" fill={dark ? "#D8DBE7" : "#252933"}/>
        </svg>

        <nav className="hidden items-center gap-7 text-[11px] tracking-[0.16em] text-black/75 transition-colors duration-500 md:flex dark:text-white/70">
          <a href="#home" className="transition-opacity hover:opacity-55">{t.nav.home}</a>
          <a href="#projects" className="transition-opacity hover:opacity-55">{t.nav.project}</a>
          <a href="#about" className="transition-opacity hover:opacity-55">{t.nav.about}</a>
          <a href="#contact" className="transition-opacity hover:opacity-55">{t.nav.contact}</a>
        </nav>

        <div className="flex items-center gap-2 text-[13px] text-black transition-colors duration-500 dark:text-white">
          <button
            onClick={() => setLang(lang === "EN" ? "RU" : lang === "RU" ? "AM" : "EN")}
            className="flex h-8 items-center justify-center rounded-full border border-black/10 bg-white/60 px-3 text-[11px] font-medium tracking-[0.08em] transition-all duration-500 hover:bg-white dark:border-white/10 dark:bg-white/8 dark:hover:bg-white/12"
            aria-label="Language switch"
          >
            <span className="mr-1 inline-flex h-4 w-4 items-center justify-center text-[10px]">🌐</span>
            {lang}
          </button>

          <button
            onClick={() => setDark(!dark)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/60 transition-all duration-500 hover:scale-[1.04] hover:bg-white dark:border-white/10 dark:bg-white/8 dark:hover:bg-white/12"
            aria-label="Theme toggle"
          >
            <div className={`relative h-4 w-4 transition-transform duration-500 ${dark ? "rotate-180" : "rotate-0"}`}>
              <svg className={`absolute inset-0 transition-all duration-500 ${dark ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 2V4M12 20V22M4 12H2M22 12H20M5 5L4 4M20 20L19 19M5 19L4 20M20 4L19 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <svg className={`absolute inset-0 transition-all duration-500 ${dark ? "opacity-0 scale-50" : "opacity-100 scale-100"}`} width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M21 12.79A9 9 0 1111.21 3c0 .34.02.67.05 1A7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <div
        className="absolute inset-x-0 top-0 -z-10 h-full bg-[#efeff1]/75 backdrop-blur-xl transition-all duration-500 dark:bg-[#0d0d10]/70"
        style={{ opacity: dim * 0.95 }}
      />
    </header>
  );
}

function HeroCopy({ progress, lang }) {
  const opacity = clamp(1 - progress * 1.35, 0, 1);
  const translateY = lerp(0, -30, progress);
  const t = translations[lang].hero;

  return (
    <div
      className="absolute inset-x-0 bottom-[12vh] z-20 mx-auto flex max-w-[1280px] justify-center px-6 md:px-10"
      style={{ opacity, transform: `translateY(${translateY}px)` }}
    >
      <div className="grid w-full gap-4 md:grid-cols-4">
        {t.services.map((item) => (
          <article
            key={item.title}
            className="rounded-[18px] border border-black/5 bg-white/74 p-4 shadow-[0_6px_26px_rgba(0,0,0,0.035)] backdrop-blur-md transition-colors duration-500 dark:border-white/8 dark:bg-white/6 dark:shadow-none"
          >
            <h3 className="mb-3 text-[13px] font-medium tracking-[-0.02em] dark:text-white">{item.title}</h3>
            <p className="max-w-[210px] text-[10.5px] leading-[1.55] text-black/65 transition-colors duration-500 dark:text-white/62">{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProjectsSection({ progress, lang, dark }) {
  const reveal = clamp((progress - 0.42) / 0.4, 0, 1);
  const headerOpacity = clamp((progress - 0.5) / 0.22, 0, 1);
  const translateY = lerp(70, 0, reveal);
  const t = translations[lang].projects;

  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden bg-[#0d0d10] text-white"
      style={{ opacity: reveal }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(121,139,255,0.18),transparent_34%),linear-gradient(180deg,#0d0d10_0%,#111117_100%)]" />
      <div className="absolute left-1/2 top-[22%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#7e8cff]/12 blur-[120px]" />

      <div
        className="relative mx-auto flex min-h-screen max-w-[1280px] flex-col justify-center px-6 py-24 md:px-10"
        style={{ transform: `translateY(${translateY}px)` }}
      >
        <div className="mb-14 max-w-[760px]" style={{ opacity: headerOpacity }}>
          <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-white/42">{t.eyebrow}</p>
          <h2 className="max-w-[720px] text-4xl font-medium leading-[1.02] tracking-[-0.06em] md:text-7xl">{t.title}</h2>
          <p className="mt-6 max-w-[620px] text-sm leading-7 text-white/60 md:text-[15px]">{t.text}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {t.cards.map((card, index) => {
            const local = clamp((progress - (0.56 + index * 0.06)) / 0.18, 0, 1);
            const y = lerp(42, 0, local);
            const cardOpacity = local;

            return (
              <article
                key={card.title}
                className={`rounded-[26px] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm transition-all duration-700 will-change-transform ${dark ? "scale-[1.02] rotate-[0.3deg]" : "scale-[1] rotate-0"}`}
                
                style={{ transform: `translateY(${y}px)`, opacity: cardOpacity }}
              >
                <p className="mb-5 text-[11px] uppercase tracking-[0.2em] text-white/36">{card.category}</p>
                <h3 className="mb-4 text-2xl font-medium tracking-[-0.04em]">{card.title}</h3>
                <p className="mb-8 text-sm leading-7 text-white/58">{card.text}</p>
                <div className="overflow-hidden rounded-[20px] border border-white/8 bg-[linear-gradient(180deg,rgba(125,140,255,0.22),rgba(255,255,255,0.03))] p-4">
                  <div className="aspect-[4/5] rounded-[16px] bg-[radial-gradient(circle_at_50%_35%,rgba(150,164,255,0.65),rgba(84,90,120,0.55)_26%,rgba(14,14,18,0.45)_56%,rgba(8,8,12,0.95)_100%)]" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ lang }) {
  const t = translations[lang].about;

  return (
    <section id="about" className="bg-[#0d0d10] px-6 pb-24 text-white md:px-10">
      <div className="mx-auto max-w-[1280px] rounded-[30px] border border-white/8 bg-white/[0.03] p-8 md:p-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-white/38">{t.eyebrow}</p>
            <h3 className="max-w-[520px] text-3xl font-medium leading-tight tracking-[-0.05em] md:text-5xl">{t.title}</h3>
          </div>
          <div className="space-y-5 text-sm leading-7 text-white/58">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ lang }) {
  const t = translations[lang].contact;

  return (
    <section id="contact" className="bg-[#0d0d10] px-6 pb-24 text-white md:px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 rounded-[30px] border border-white/8 bg-white/[0.04] px-8 py-10 md:flex-row md:items-center md:px-12">
        <div>
          <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/38">{t.eyebrow}</p>
          <h3 className="max-w-[560px] text-3xl font-medium tracking-[-0.05em] md:text-5xl">{t.title}</h3>
        </div>
        <a
          href="mailto:hello@ncx.studio"
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
        >
          hello@ncx.studio
        </a>
      </div>
    </section>
  );
}

export default function Page() {
  const progress = useScrollProgress();
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("ncx-theme");
    const savedLang = window.localStorage.getItem("ncx-lang");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme) {
      setDark(savedTheme === "dark");
    } else {
      setDark(prefersDark);
    }

    if (savedLang && translations[savedLang]) {
      setLang(savedLang);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("ncx-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    window.localStorage.setItem("ncx-lang", lang);
  }, [lang]);

  const heroDim = clamp(progress * 1.1, 0, 1);
  const introOpacity = clamp(1 - progress * 1.25, 0, 1);
  const introScale = lerp(1, 0.94, progress);
  const heroText = translations[lang].hero;

  return (
    <div className="bg-[#efeff1] text-black transition-colors duration-500 dark:bg-[#09090c] dark:text-white">
      <NavBar progress={progress} lang={lang} setLang={setLang} dark={dark} setDark={setDark} />

      <section id="home" className="relative h-[260vh] bg-[#efeff1] transition-colors duration-500 dark:bg-[#09090c]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: dark
                ? `radial-gradient(circle at 50% 34%, rgba(108,124,255,${0.12 + progress * 0.14}), rgba(9,9,12,0) 38%), linear-gradient(180deg, #09090c 0%, #12131a 100%)`
                : `radial-gradient(circle at 50% 34%, rgba(131,145,255,${0.16 + progress * 0.16}), rgba(239,239,241,0) 36%), linear-gradient(180deg, #efeff1 0%, ${progress > 0.55 ? "#cfd3ea" : "#efeff1"} 100%)`,
            }}
          />

          <div
            className="absolute inset-0 bg-black transition-opacity duration-500"
            style={{ opacity: heroDim * 0.92 }}
          />

          <div className="relative flex h-full items-center justify-center">
            <div
              className="absolute left-1/2 top-[14%] z-10 w-full max-w-[900px] -translate-x-1/2 px-6 text-center md:px-10"
              style={{ opacity: introOpacity, transform: `translateX(-50%) scale(${introScale})` }}
            >
              <p className="mb-4 text-[11px] uppercase tracking-[0.25em] text-black/45 transition-colors duration-500 dark:text-white/45">
                {heroText.eyebrow}
              </p>
              <h1 className="mx-auto max-w-[760px] text-4xl font-medium leading-[0.98] tracking-[-0.08em] text-black transition-colors duration-500 md:text-7xl dark:text-white">
                {heroText.title}
              </h1>
            </div>

            <VoxelCube progress={progress} />
          </div>

          <HeroCopy progress={progress} lang={lang} />
        </div>
      </section>

      <ProjectsSection progress={progress} lang={lang} dark={dark} />
      <AboutSection lang={lang} />
      <ContactSection lang={lang} />
    </div>
  );
}
