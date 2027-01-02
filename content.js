const content = {
  title: "Sonic VR Launcher",
  logo: "media/logo.png",
  boosty: "https://boosty.to/project-s",
  issues: "https://github.com/Smelt1993/Sonic-VR-Launcher/issues/new",
  releases: "https://github.com/Smelt1993/Sonic-VR-Launcher/releases",
  download: "https://github.com/Smelt1993/Sonic-VR-Launcher/releases/latest/download/Sonic.VR.Launcher.exe",

  games: [
    {
      name: "Sonic Adventure DX",
      id: "SA1VR",
      ru: "Для Steam-версии сначала выполните SADX Steam Conversion. В лаунчере выберите sonic.exe. РЕЖИМ ОТ 1 ЛИЦА ОБНОВЛЯЕТСЯ НЕСКОЛЬКО РАЗ В НЕДЕЛЮ ВМЕСТЕ С ЛАУНЧЕРОМ!",
      en: "For the Steam version, run SADX Steam Conversion first. Then select sonic.exe in the launcher. FIRST-PERSON MODE IS UPDATED SEVERAL TIMES A WEEK ALONG WITH THE LAUNCHER!",
      installer: "https://sadocs.unreliable.network/wiki/SADX_Mod_Installer#Download"
    },
    {
      name: "Sonic Adventure 2",
      id: "SA2VR",
      ru: "Чтобы мод работал, Вы должны хотя бы раз запустить игру на мониторе. РЕЖИМ ОТ 1 ЛИЦА ОБНОВЛЯЕТСЯ НЕСКОЛЬКО РАЗ В НЕДЕЛЮ ВМЕСТЕ С ЛАУНЧЕРОМ!",
      en: "For the mod to work, launch the game on your monitor at least once. FIRST-PERSON MODE IS UPDATED SEVERAL TIMES A WEEK ALONG WITH THE LAUNCHER!"
    },
    {
      name: "Sonic Heroes",
      id: "SHVR",
      ru: "Чтобы мод работал, Вы должны хотя бы раз запустить игру на мониторе.  РЕЖИМ ОТ 1 ЛИЦА ОБНОВЛЯЕТСЯ НЕСКОЛЬКО РАЗ В НЕДЕЛЮ ВМЕСТЕ С ЛАУНЧЕРОМ!",
      en: "For the mod to work, launch the game on your monitor at least once. FIRST-PERSON MODE IS UPDATED SEVERAL TIMES A WEEK ALONG WITH THE LAUNCHER!"
    },
    {name:"Sonic Generations (2024)",id:"SXG24VR",
     ru:"В папке SONIC X SHADOW GENERATIONS выберите SONIC_GENERATIONS.exe. Установите 2K, 4K или 8K и масштаб рендера на глаз 100, 125 или 150 %. Начните с 2K и 100 %.",
     en:"Select SONIC_GENERATIONS.exe in SONIC X SHADOW GENERATIONS. Choose 2K, 4K or 8K and a per-eye render scale of 100, 125 or 150%. Start with 2K at 100%."},
    {name:"Shadow Generations",id:"SXSGVR",
     ru:"В папке SONIC X SHADOW GENERATIONS выберите SONIC_X_SHADOW_GENERATIONS.exe. Подключите шлем и контроллеры до запуска игры.",
     en:"Select SONIC_X_SHADOW_GENERATIONS.exe in SONIC X SHADOW GENERATIONS. Connect your headset and controllers before launching the game."}
  ],

  // src принимает путь к изображению, GIF, MP4, WebM или ссылку YouTube.
  clips: {
    SXG24VR: [
      {src:"media/SXG24VR_LOGO.png",ru:"Логотип Sonic Generations",en:"Sonic Generations logo"},

      {src:"media/SXG24VR_GAME1.jpg",ru:"Sonic от третьего лица",en:"Sonic third-person view"},
      {src:"media/SXG24VR_GAME2.jpg",ru:"Sonic от первого лица",en:"Sonic first-person view"},
    ],
    SXSGVR: [
      {src:"media/SXSGVR_LOGO.png",ru:"Логотип Shadow Generations",en:"Shadow Generations logo"},

      {src:"https://youtu.be/MPHVZ89VVms",ru:"Shadow Generations — видео",en:"Shadow Generations — video"},
      {src:"media/SXSGVR_Game1.jpg",ru:"Shadow от третьего лица",en:"Shadow third-person view"},
      {src:"media/SXSGVR_Game2.jpg",ru:"Shadow от первого лица",en:"Shadow first-person view"}
    ],
    SA1VR: [
      {
        src: "media/SA1VR_LOGO.png",
        ru: "Логотип Sonic Adventure DX",
        en: "Sonic Adventure DX logo"
      },

      {
        src: "media/SA1VR_GAME1.jpg",
        ru: "Sonic вид от третьего лица",
        en: "Sonic third-person view"
      },
      {
        src: "media/SA1VR_GAME2.jpg",
        ru: "Sonic вид от первого лица",
        en: "Sonic first-person view"
      }
    ],

    SA2VR: [
      {
        src: "media/SA2VR_LOGO.png",
        ru: "Логотип Sonic Adventure 2",
        en: "Sonic Adventure 2 logo"
      },

      {
  src: "https://www.youtube.com/watch?v=NF3YHRIFoNg",
  ru: "Трейлер",
  en: "Trailer"
},
      {
        src: "media/Bridge-Run.gif",
        ru: "Бег по мосту",
        en: "Bridge run"
      },
      {
        src: "media/Space-Rail.gif",
        ru: "Космическая трасса",
        en: "Space rail"
      },
    ],

    SHVR: [
      {
        src: "media/SHVR_LOGO.png",
        ru: "Логотип Sonic Heroes",
        en: "Sonic Heroes logo"
      },

      {
        src: "https://youtu.be/JsEYd5o73Nc",
        ru: "Sonic Heroes — видео",
        en: "Sonic Heroes — video"
      },
      {
        src: "media/shvr-sonic.png",
        ru: "Вид от первого лица",
        en: "First-person view"
      },
      {
        src: "media/shvr-team.png",
        ru: "Команда на трассе",
        en: "Team on the course"
      },
      {
        src: "media/SH_Tails_Knuck.jpg",
        ru: "Соник смотрит на друзей",
        en: "Sonic looks at his friends"
      }
    ]
  },

  ru: {
    choose: "Выберите игру",
    scroll: "Прокрутите список колёсиком или стрелками",
    key: "F11 в игре включает и выключает VR",

    intro: "SVRL это автономный лаунчер для запуска ВСЕХ 3д игр серии Sonic the Hedgehog в VR. В режиме 6DOF можно оглядываться, наклоняться и выглядывать из-за препятствий движением головы. Все моды проверены на RTX4070",

    start: "Установите на шлем Steam Link. Подключите шлем к пк. Запустите лаунчер и выберите установленную игру. Настройте разрешение и масштаб рендера, затем нажмите «Запустить игру». Чтобы переключить вид от 1 лица, нажмите ВПЕРЁД правым стиком контроллера",

    gallery: "В игре",
    zoom: "Увеличить",
    soon: "Скачать лаунчер",
    updates: "Новости обновлений",
    support: "Поддержать проект на Boosty",
    feedback: "Сообщить об ошибке или предложить идею",
    footer: "Project-S — некоммерческий проект. Разработку поддерживают добровольные взносы.",
    close: "Закрыть"
  },

  en: {
    choose: "Select a game",
    scroll: "Scroll with the wheel or arrow keys",
    key: "Press F11 in game to toggle VR",

    intro: "SVRL is a standalone launcher for playing Sonic the Hedgehog series games in VR. In 6DOF mode, you can look around, lean, and peek around obstacles by moving your head. All mods have been tested on an RTX 4070.",

    start: "Install Steam Link on your headset. Connect the headset to your PC. Launch the launcher and select an installed game. Set the resolution and render scale, then click “Start game”. To switch to the first-person view, push the controller’s right stick forward.",

    gallery: "Gameplay",
    zoom: "Enlarge",
    soon: "Download launcher",
    updates: "Update news",
    support: "Support Project-S on Boosty",
    feedback: "Report a bug or share an idea",
    footer: "Project-S is a noncommercial project supported by voluntary contributions.",
    close: "Close"
  }
};
