# 📱 Language Learning App - PWA Version

## Installation auf dem Tablet

### iPad / iPhone (Safari)
1. Kopiere den gesamten `publish` Ordner auf dein Gerät (via iCloud, Dropbox, AirDrop, etc.)
2. Öffne `index.html` in Safari
3. Tippe auf das **Teilen-Symbol** (□ mit Pfeil nach oben)
4. Scrolle runter und wähle **"Zum Home-Bildschirm"**
5. Bestätige mit **"Hinzufügen"**
6. Die App erscheint nun als Icon auf deinem Homescreen! 🎉

### Fire Tablet (Silk Browser)
1. Kopiere den `publish` Ordner auf dein Fire Tablet:
   - Via USB-Kabel auf internen Speicher oder SD-Karte
   - Oder via Cloud-Dienst (Dropbox, Google Drive)
2. Öffne den **Silk Browser**
3. Tippe auf die drei Punkte (Menü) → **Downloads** oder navigiere zum Speicherort
4. Öffne `index.html`
5. Tippe auf die drei Punkte → **"Zur Startseite hinzufügen"** oder **"Lesezeichen"**
6. Alternativ: Speichere die URL als Lesezeichen

### Alternative: Als lokale Datei
Du kannst die App auch direkt über den Datei-Manager öffnen:
- Navigiere zum `publish` Ordner
- Tippe auf `index.html`
- Wähle **Browser** als Standard-App

## Features der PWA-Version

✅ **Offline-Funktionalität** - Die App funktioniert ohne Internetverbindung
✅ **App-ähnliches Erlebnis** - Vollbild-Modus ohne Browser-Chrome
✅ **Schneller Start** - Gecachte Inhalte laden sofort
✅ **App-Icon** - Schönes Icon auf dem Homescreen
✅ **Optimiert für Tablets** - Touch-freundliche Bedienung

## Enthaltene Dateien

- `index.html` - Haupt-App-Datei (optimiert für PWA)
- `manifest.json` - App-Metadaten (Name, Icons, Farben)
- `service-worker.js` - Offline-Cache-Funktionalität
- `lernapp-data.js` - Grammatik- und Lektionsdaten
- `vocab-data-en.js` - 3.000 Englisch-Vokabeln
- `phrases-data-en.js` - 800 Sätze und Phrasen
- `lernapp-logic.js` - App-Logik
- `icon-512.svg` - App-Icon (512x512)

## Tipp: Icon erstellen

Falls du ein PNG-Icon brauchst:
1. Öffne `icon-512.svg` in einem Browser
2. Mache einen Screenshot
3. Benenne um zu `icon-512.png` und `icon-192.png`

Oder verwende einen Online-Converter: https://cloudconvert.com/svg-to-png

## Fortschritt wird gespeichert

Alle deine Lernfortschritte, Profile und Sterne werden im LocalStorage des Browsers gespeichert und bleiben erhalten!

Viel Erfolg beim Lernen! 🚀📚
