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
      ru: "Для Steam-версии сначала выполните SADX Steam Conversion. В лаунчере выберите sonic.exe.
        РЕЖИМ ОТ 1 ЛИЦА ОБНОВЛЯЕТСЯ НЕСКОЛЬКО РАЗ В НЕДЕЛЮ ВМЕСТЕ С ЛАУНЧЕРОМ!",
      en: "For the Steam version, run SADX Steam Conversion first. Then select sonic.exe in the launcher.",
      installer: "https://sadocs.unreliable.network/wiki/SADX_Mod_Installer#Download"
    },
    {
      name: "Sonic Adventure 2",
      id: "SA2VR",
      ru: "Чтобы мод работал, Вы должны хотя бы раз запустить игру на мониторе.
        РЕЖИМ ОТ 1 ЛИЦА ОБНОВЛЯЕТСЯ НЕСКОЛЬКО РАЗ В НЕДЕЛЮ ВМЕСТЕ С ЛАУНЧЕРОМ!",
      en: "For the mod to work, launch the game on your monitor at least once."
    },
    {
      name: "Sonic Heroes",
      id: "SHVR",
      ru: "Чтобы мод работал, Вы должны хотя бы раз запустить игру на мониторе.
        РЕЖИМ ОТ 1 ЛИЦА ОБНОВЛЯЕТСЯ НЕСКОЛЬКО РАЗ В НЕДЕЛЮ ВМЕСТЕ С ЛАУНЧЕРОМ!",
      en: "For the mod to work, launch the game on your monitor at least once."
    }
  ],

  // src принимает путь к изображению, GIF, MP4, WebM или ссылку YouTube.
  clips: {
    SA1VR: [
      {
        src: "media/sa1-beach.jpg",
        ru: "На пляже",
        en: "On the beach"
      },
      {
        src: "media/sa1-coast.png",
        ru: "Побережье",
        en: "The coast"
      }
    ],

    SA2VR: [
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

    intro: "SVRL это автономный лаунчер для запуска игр серии Sonic the Hedgehog в VR. В режиме 6DOF можно оглядываться, наклоняться и выглядывать из-за препятствий движением головы.",

    start: "Установите на шлем Steam Link. Подключите шлем и запустите SteamVR. Выберите установленную игру, настройте разрешение и масштаб рендера, затем нажмите «Запустить игру». Чтобы переключить вид от 1 лица, нажмите ВПЕРЁД правым стиком контроллера",

    gallery: "В игре",
    zoom: "Увеличить",
    soon: "Скачать лаунчер",
    support: "Поддержать проект на Boosty",
    feedback: "Сообщить об ошибке или предложить идею",
    footer: "Project-S — некоммерческий проект. Разработку поддерживают добровольные взносы.",
    close: "Закрыть"
  },

  en: {
    choose: "Select a game",
    scroll: "Scroll with the wheel or arrow keys",
    key: "Press F11 in game to toggle VR",

    intro: "SVRL is a standalone launcher for playing Sonic the Hedgehog series games in VR. In 6DOF mode, you can look around, lean, and peek around obstacles by moving your head.",

    start: "Install Steam Link on your headset. Connect the headset and start SteamVR. Select an installed game, set the resolution and render scale, then click “Start game”. To switch to the first-person view, push the controller’s right stick forward.",

    gallery: "Gameplay",
    zoom: "Enlarge",
    soon: "Download launcher",
    support: "Support Project-S on Boosty",
    feedback: "Report a bug or share an idea",
    footer: "Project-S is a noncommercial project supported by voluntary contributions.",
    close: "Close"
  }
};
