const content = {
  title: "Sonic VR Launcher",
  logo: "media/logo.png",
  boosty: "https://boosty.to/project-s",
  issues: "https://github.com/Smelt1993/Sonic-VR-Launcher/issues/new",
  releases: "https://github.com/Smelt1993/Sonic-VR-Launcher/releases",
  download: "", // После публикации вставьте ссылку на EXE между кавычками
  games: [
    {name:"Sonic Adventure DX", id:"SA1VR", ru:"Для Steam-версии сначала выполните SADX Steam Conversion. В лаунчере выберите sonic.exe.", en:"For the Steam edition, run SADX Steam Conversion first. Select sonic.exe in the launcher."},
    {name:"Sonic Adventure 2", id:"SA2VR", ru:"Сначала сохраните настройки через штатный Launcher.exe. Затем выберите sonic2app.exe.", en:"Save your settings in the original Launcher.exe first. Then select sonic2app.exe."},
    {name:"Sonic Heroes", id:"SHVR", ru:"Выберите Tsonic_win.exe. Нажмите F10 для центровки. Отклоните правый стик вверх, чтобы сменить вид.", en:"Select Tsonic_win.exe. Press F10 to recenter. Push the right stick up to switch perspectives."}
  ],
  clips: [
    {src:"media/Bridge-Run.gif",ru:"Бег по мосту",en:"Bridge run"},
    {src:"media/Space-Rail.gif",ru:"Космическая трасса",en:"Space rail"}
  ],
  ru: {
    choose:"Выберите игру", scroll:"Прокрутите список колёсиком или стрелками", key:"F11 в игре включает и выключает VR",
    intro:"Автономный лаунчер от Project-S для игр серии Sonic the Hedgehog. В режиме 6DOF VR можно оглядываться, наклоняться и выглядывать из-за препятствий движением головы.",
    start:"Подключите шлем и запустите SteamVR. Выберите установленную игру, настройте разрешение и масштаб рендера, затем нажмите «Запустить игру».",
    gallery:"SA2VR в игре", zoom:"Увеличить", soon:"Скачать лаунчер", status:"Первый релиз готовится. Открыть GitHub Releases ↗", support:"Поддержать проект на Boosty", feedback:"Сообщить об ошибке или предложить идею", footer:"Project-S — некоммерческий проект. Разработку поддерживают добровольные взносы.",close:"Закрыть"
  },
  en: {
    choose:"Select a game", scroll:"Scroll with the wheel or arrow keys",key:"Press F11 in game to toggle VR",
    intro:"A standalone launcher by Project-S for the Sonic the Hedgehog series. With 6DOF VR, you can turn your head, lean in and peek around corners.",
    start:"Connect your headset and start SteamVR. Select an installed game, choose your resolution and render scale, then click Start game.",
    gallery:"SA2VR gameplay",zoom:"Enlarge",soon:"Download launcher",status:"First release coming soon. Visit GitHub Releases ↗",support:"Support Project-S on Boosty",feedback:"Report a bug or share an idea",footer:"Project-S is a noncommercial project supported by voluntary contributions.",close:"Close"
  }
};
