# Verbindliche Arbeits- und Sicherheitsregeln

- **Projekt:** `balus-rodizio`
- **Domain:** [www.kalsing.de](https://www.kalsing.de)
- **Hosting:** Vercel
- **Quellcode:** GitHub

Diese Regeln gelten dauerhaft für alle Aufgaben in diesem Projekt. Arbeite ausschließlich mit dem aktuellen Stand des bestehenden GitHub-Projekts.

## 1. Sicherheit und Passwortschutz

- Den bestehenden Passwortschutz niemals entfernen, verändern oder umgehen.
- Die Dateien `src/proxy.ts` und `src/lib/admin-auth.ts` unverändert lassen.
- Den Verwaltungsbereich `/buchungsanfragen/verwalten` weiterhin absichern.
- Das öffentliche Buchungsformular muss ohne Anmeldung erreichbar bleiben.
- Sämtliche geschützten API-Schnittstellen müssen geschützt bleiben.
- Keine Zugangsdaten oder Passwörter im Quellcode speichern.

## 2. Bestehende Funktionen schützen

Folgende Bereiche dürfen ohne ausdrückliche Zustimmung des Projektinhabers nicht verändert werden:

- Datenbank und Kundendaten
- Buchungssystem
- E-Mail-Versand
- Vercel-Einstellungen
- Umgebungsvariablen
- Sicherheitsfunktionen
- Anmelde- und Authentifizierungssystem
- Bestehende Schnittstellen

## 3. Änderungen an der Homepage

- Ausschließlich ausdrücklich beauftragte Bereiche bearbeiten, beispielsweise Menüpreise, Speisekarten, Texte, Bilder und Design.
- Alle anderen Dateien und Funktionen unverändert lassen.
- Die Homepage nicht vollständig neu erstellen.

## 4. GitHub und Veröffentlichung

- Änderungen auf einem separaten GitHub-Arbeitsbranch vornehmen.
- Den `main`-Branch niemals eigenständig überschreiben.
- Einen Pull Request zur persönlichen Prüfung und Freigabe durch den Projektinhaber erstellen.
- Ohne ausdrückliche Zustimmung weder nach `main` mergen noch Änderungen veröffentlichen.

## 5. Kontrolle nach jeder Änderung

- Den Quellcode auf Fehler überprüfen.
- Verfügbare Build- und Funktionstests ausführen.
- Prüfen, dass der Passwortschutz weiterhin funktioniert, und sicherstellen, dass keine Sicherheitsfunktionen entfernt wurden.
- Sämtliche geänderten Dateien auflisten.
- Über mögliche Sicherheitsrisiken, fehlgeschlagene Tests und nicht durchführbare Prüfungen informieren.

Wenn eine gewünschte Änderung mit diesen Regeln in Konflikt steht, die Bearbeitung stoppen und zuerst beim Projektinhaber nachfragen.
