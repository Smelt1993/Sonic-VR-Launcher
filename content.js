const content = {
  title: "Sonic VR Launcher",
  logo: "media/logo.png",
  boosty: "https://boosty.to/project-s",
  issues: "https://github.com/Smelt1993/Sonic-VR-Launcher/issues/new",
  releases: "https://github.com/Smelt1993/Sonic-VR-Launcher/releases",
  download: "https://github.com/Smelt1993/Sonic-VR-Launcher/releases/latest/download/Sonic.VR.Launcher.exe",
  games: [
    {name:"Sonic Adventure DX", id:"SA1VR", ru:"Для Steam-версии сначала выполните SADX Steam Conversion. В лаунчере выберите sonic.exe.", en:"For the Steam edition, run SADX Steam Conversion first. Select sonic.exe in the launcher."},
    {name:"Sonic Adventure 2", id:"SA2VR", ru:"Сначала сохраните настройки через штатный Launcher.exe. Затем выберите sonic2app.exe.", en:"Save your settings in the original Launcher.exe first. Then select sonic2app.exe."},
    {name:"Sonic Heroes", id:"SHVR", ru:"Выберите Tsonic_win.exe. Нажмите F10 для центровки. Отклоните правый стик вверх, чтобы сменить вид.", en:"Select Tsonic_win.exe. Press F10 to recenter. Push the right stick up to switch perspectives."}
  ],
  // src принимает путь к изображению, GIF, MP4, WebM или ссылку YouTube.
  clips: {
   SA1VR: [
    {src:"media/sa1-beach.jpg",ru:"На пляже",en:"On the beach"},
    {src:"media/sa1-coast.png",ru:"Побережье",en:"The coast"}
   ],
   SA2VR: [
    {src:"media/Bridge-Run.gif",ru:"Бег по мосту",en:"Bridge run"},
    {src:"media/Space-Rail.gif",ru:"Космическая трасса",en:"Space rail"}
   ],
   SHVR: [
    {src:"media/shvr-sonic.png",ru:"Вид от первого лица",en:"First-person view"},
    {src:"media/shvr-team.png",ru:"Команда на трассе",en:"Team on the course"}
   ]
  },
  ru: {
    choose:"Выберите игру", scroll:"Прокрутите список колёсиком или стрелками", key:"F11 в игре включает и выключает VR",
    intro:"SVRL это Автономный лаунчер для запуска игр серии Sonic the Hedgehog в VR. В режиме 6DOF можно оглядываться, наклоняться и выглядывать из-за препятствий движением головы.",
    start:"Установите на шлем Stean Link. Подключите шлем и запустите SteamVR. Выберите установленную игру, настройте разрешение и масштаб рендера, затем нажмите «Запустить игру». Чтобы переключить вид от 1 лица, нажмите ВПЕРЁД правым стиком контроллера",
    gallery:"В игре", zoom:"Увеличить", soon:"Скачать лаунчер", support:"Поддержать проект на Boosty", feedback:"Сообщить об ошибке или предложить идею", footer:"Project-S — некоммерческий проект. Разработку поддерживают добровольные взносы.",close:"Закрыть"
  },
  en: {
    choose:"Select a game", scroll:"Scroll with the wheel or arrow keys",key:"Press F11 in game to toggle VR",
    intro:"A standalone launcher by Project-S for the Sonic the Hedgehog series. With 6DOF VR, you can turn your head, lean in and peek around corners.",
    start:"Connect your headset and start SteamVR. Select an installed game, choose your resolution and render scale, then click Start game.",
    gallery:"Gameplay",zoom:"Enlarge",soon:"Download launcher",support:"Support Project-S on Boosty",feedback:"Report a bug or share an idea",footer:"Project-S is a noncommercial project supported by voluntary contributions.",close:"Close"
  }
};
