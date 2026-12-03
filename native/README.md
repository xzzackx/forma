# Форма — приложение для телефона

Оболочка Capacitor вокруг веб-версии. Папки `android/` и `ios/` создаются при сборке на GitHub Actions
(`.github/workflows/build-app.yml`), готовые файлы появляются в разделе Releases репозитория:

- `Forma.apk` — устанавливается на Android;
- `Forma-unsigned.ipa` — для iPhone, ставится через Sideloadly с вашим Apple ID.

`www/index.html` собирается из прототипа и отличается от веб-версии только тем, что в ней нет
подключения Telegram, офлайн-воркера и файла установки веб-приложения.
