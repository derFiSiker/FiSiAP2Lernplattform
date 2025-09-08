# IHK Lernplattform - Lokale Entwicklung

Diese Anleitung beschreibt, wie Sie die IHK Lernplattform lokal auf Ihrem System einrichten und entwickeln können, ideal für die Verwendung mit JetBrains WebStorm und einem XAMPP-Server.

## 1. Voraussetzungen

Stellen Sie sicher, dass die folgenden Tools auf Ihrem System installiert sind:

- **Node.js** (Version 18 oder höher) und **pnpm** (als Paketmanager)
  - Installation von Node.js: [https://nodejs.org/](https://nodejs.org/)
  - Installation von pnpm: `npm install -g pnpm`
- **JetBrains WebStorm** (oder eine andere bevorzugte IDE)
- **XAMPP** (oder ein anderer Apache/PHP/MySQL-Stack, falls Sie PHP-basierte Backend-Funktionen hinzufügen möchten. Für die aktuelle Frontend-Anwendung ist nur Apache relevant.)
  - Installation von XAMPP: [https://www.apachefriends.org/de/index.html](https://www.apachefriends.org/de/index.html)

## 2. Projekt einrichten

1.  **Projekt klonen oder entpacken:**
    Entpacken Sie das bereitgestellte Projektarchiv in ein Verzeichnis Ihrer Wahl. Wenn Sie das Projekt aus einem Git-Repository klonen, verwenden Sie:
    ```bash
    git clone <URL_IHRES_REPOSITORIES>
    cd ihk-lernplattform
    ```

2.  **Abhängigkeiten installieren:**
    Navigieren Sie im Terminal in das Projektverzeichnis (`ihk-lernplattform`) und installieren Sie die erforderlichen Abhängigkeiten:
    ```bash
    pnpm install
    ```

## 3. Lokale Entwicklung

### 3.1 Entwicklungsserver starten

Um die Anwendung im Entwicklungsmodus zu starten (mit Hot-Reloading und Debugging-Unterstützung):

```bash
pnpm run dev
```

Die Anwendung ist dann unter `http://localhost:5173/` (oder einem ähnlichen Port) verfügbar.

### 3.2 WebStorm Konfiguration

1.  **Projekt öffnen:** Öffnen Sie den `ihk-lernplattform`-Ordner in WebStorm als neues Projekt.
2.  **Node.js Interpreter:** Stellen Sie sicher, dass der korrekte Node.js Interpreter in den WebStorm-Einstellungen konfiguriert ist (`File > Settings/Preferences > Languages & Frameworks > Node.js`).
3.  **npm/pnpm:** WebStorm sollte `pnpm` automatisch erkennen. Falls nicht, können Sie den Pfad zum `pnpm`-Executable manuell unter `File > Settings/Preferences > Languages & Frameworks > Node.js > Package Manager` einstellen.
4.  **Run/Debug Konfigurationen:** WebStorm erkennt `package.json`-Skripte automatisch. Sie können die `dev`-, `build`- und andere Skripte direkt aus der IDE starten und debuggen.

## 4. Bereitstellung für XAMPP (Produktions-Build)

Wenn Sie die Anwendung über einen Webserver (wie Apache in XAMPP) bereitstellen möchten, müssen Sie einen Produktions-Build erstellen:

1.  **Produktions-Build erstellen:**
    Navigieren Sie im Terminal in das Projektverzeichnis (`ihk-lernplattform`) und führen Sie den Build-Befehl aus:
    ```bash
    pnpm run build
    ```
    Dies erstellt einen `dist`-Ordner im Projektverzeichnis, der die optimierten statischen Dateien für die Bereitstellung enthält.

2.  **XAMPP Konfiguration:**
    a.  **`htdocs` Verzeichnis:** Kopieren Sie den *Inhalt* des neu erstellten `dist`-Ordners (nicht den `dist`-Ordner selbst) in das `htdocs`-Verzeichnis Ihrer XAMPP-Installation (z.B. `C:\xampp\htdocs\ihk-lernplattform`). Erstellen Sie dort einen neuen Ordner, z.B. `ihk-lernplattform`.
    b.  **Apache starten:** Starten Sie den Apache Webserver über das XAMPP Control Panel.
    c.  **Zugriff:** Sie können die Anwendung nun über Ihren Webbrowser unter `http://localhost/ihk-lernplattform/` aufrufen.

## 5. Inhaltserweiterung (Wichtig!)

Die Inhalte (Lernkarten und Abkürzungen) werden in den folgenden Dateien verwaltet:

-   `src/data/flashcards.js`
-   `src/utils/abbreviations.js`

Sie können diese Dateien direkt bearbeiten, um neue Lernkarten hinzuzufügen oder bestehende zu ändern. Nach jeder Änderung müssen Sie die Anwendung neu bauen (`pnpm run build`) und die aktualisierten Dateien in Ihr XAMPP `htdocs`-Verzeichnis kopieren, damit die Änderungen auf dem Server sichtbar werden.

## 6. Lokale Daten (localStorage)

Die Anwendung speichert Benutzerdaten (Lernfortschritt, markierte Karten, benutzerdefinierte Abkürzungen) im `localStorage` Ihres Browsers. Diese Daten bleiben auch nach dem Schließen des Browsers erhalten. Wenn Sie den `localStorage` leeren möchten (z.B. für Tests), können Sie dies über die Entwicklertools Ihres Browsers tun (Anwendung -> Lokaler Speicher).

---

Viel Erfolg beim Lernen und Entwickeln!

