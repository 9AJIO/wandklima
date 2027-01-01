# Wandklima – Anleitung: App vom Windows-PC aufs iPhone

Die App liegt im Ordner **`wandklima-app`**. Sie ist eine kleine Web-App
(PWA), die wie eine echte App auf dem iPhone startet und **komplett kostenlos** ist.

Der Trick: Das iPhone kann nur aus dem Internet (HTTPS-Adresse) eine App „installieren".
Deshalb wird der Ordner zuerst kostenlos im Internet veröffentlicht (GitHub Pages),
dann holst du ihn mit dem iPhone ins Home-Bildschirm-Menu.

---

## Teil 1: App kostenlos veröffentlichen (einmalig, ca. 10 Minuten)

### 1. GitHub-Account anlegen
1. Am PC: https://github.com öffnen → **Sign up** (kostenlos, nur E-Mail + Passwort).

### 2. Neues Projekt anlegen
1. Oben rechts auf **+** → **New repository**.
2. Name z. B. `wandklima` → **Create repository**.

### 3. App-Dateien hochladen
1. Im neuen Repository auf **uploading an existing file** (blauer Link).
2. Alle Dateien aus dem Ordner `wandklima-app` hineinziehen:
   - `index.html`
   - `manifest.webmanifest`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
3. Unten **Commit changes** klicken.

### 4. Website einschalten (GitHub Pages)
1. Im Repository: **Settings** → links **Pages**.
2. Under „Build and deployment" → **Source: Deploy from a branch**.
3. Branch: **main** / Ordner: **/(root)** → **Save**.
4. Nach 1–2 Minuten erscheint dort deine Adresse, z. B.:
   **`https://DEINNAME.github.io/wandklima/`**
   (diese Adresse bleibt für immer gültig und ist kostenlos)

---

## Teil 2: Auf dem iPhone installieren (2 Minuten)

1. Safari auf dem iPhone öffnen (wichtig: **Safari**, nicht Chrome & Co.).
2. Deine App-Adresse eingeben, z. B. `https://DEINNAME.github.io/wandklima/`
3. Unten auf das **Teilen-Symbol** tippen (Quadrat mit Pfeil nach oben).
4. Runterscrollen und **„Zum Home-Bildschirm"** wählen.
   (Auf iOS 26 ggf. erst „Mehr" antippen.)
5. Oben rechts **Hinzufügen** tippen.

Fertig! Das „Wandklima"-Symbol erscheint wie eine normale App, startet ohne
Adressleiste und funktioniert auch offline (nur die automatischen Außentemperaturen
brauchen Internet).

---

## So funktioniert die App

| Eingabe | Bedeutung |
|---|---|
| Luftfeuchte im Raum | z. B. 50 % |
| Raumtemperatur | z. B. 21 °C |
| Temperatur Wand | Oberflächentemperatur der Außenwandinnenseite |
| Außentemperatur | kommt automatisch von Open-Meteo (Berlin-Buch) und ist frei überschreibbar |

**Rechnung:** Der Wasserdampfdruck im Raum wird mit der Magnus-Formel berechnet
und dem Sättigungsdampfdruck an der wandkalten Oberfläche gegenübergestellt:

> Relative Feuchte an der Wand = Luftfeuchte Raum × p_wasser(Sat, Raumtemp.) ÷ p_wasser(Sat, Wandtemp.)

Zusätzlich zeigt die App den **Taupunkt** an: Liegt die Wandtemperatur darunter,
bildet sich Kondenswasser (Schimmelgefahr!). Die App warnt dich automatisch farbig.

**Dämm-Check:** Aus Raum-, Wand- und Außentemperatur schätzt die App den U-Wert
(Wärmedurchgangskoeffizient) der Wand: `U ≈ (Raumtemp − Wandtemp) ÷ (0,13 × (Raumtemp − Außentemp))`.
Er wird farbig eingeordnet (gut gedämmt → Wärmebrücke wahrscheinlich) und beim Speichern
mit im Verlauf archiviert, damit du die Dämmqualität über Wochen beobachten kannst.
**Achtung:** Das ist eine vereinfachte Richtwert-Schätzung (stationär, ohne Sonnelement) –
kein Ersatz für Thermografie oder einen Sachverständigen.

Jede Berechnung kannst du mit **„💾 Im Verlauf speichern"** archivieren; der Verlauf
bleibt auf dem iPhone gespeichert (bis zu 50 Einträge, einzeln oder ganz löschbar).

---

## Hinweise
- **Kostenlos:** GitHub Pages und Open-Meteo sind beide kostenlos (Open-Meteo ohne Anmeldung, ohne API-Key).
- **Aktualisierung:** Willst du die App später ändern, lädst du die neue `index.html` einfach wieder in dasselbe GitHub-Repository hoch (Datei anklicken → Bleistift-Symbol → den Ordnerinhalt ersetzen). Nach ~1 Minute ist die Änderung live.
- **Fallback ohne Internet:** Bei fehlender Verbindung zeigt die App einen Hinweis; dann Außentemperatur manuell eintragen.