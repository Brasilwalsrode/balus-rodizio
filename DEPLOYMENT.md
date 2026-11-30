# Live-Schaltung von Balus Rodizio (GitHub + Vercel + ALL-INKL.COM)

Diese Anleitung führt Schritt für Schritt von **null Vorkenntnissen** bis zur fertigen Live-Website unter **`https://www.balus-rodizio.de`** – ohne dass Ihre bestehenden E-Mail-Adressen (`info@balus-rodizio.de`) bei ALL-INKL.COM beeinträchtigt werden.

---

## Schritt 1: Kostenloses GitHub-Konto anlegen & Code hochladen

1. Öffnen Sie **https://github.com/signup** und erstellen Sie ein kostenloses Konto (z. B. mit `info@balus-rodizio.de`). Bestätigen Sie Ihre E-Mail-Adresse.
2. Klicken Sie oben rechts auf **`+`** → **„New repository“**:
   - **Repository name:** `balus-rodizio-website`
   - **Sichtbarkeit:** **Private** (privat – nur Sie sehen den Code)
   - Klicken Sie unten auf **„Create repository“**.
3. Laden Sie den Projektordner dieser Website auf Ihren Computer herunter (Export / Download als ZIP und entpacken):
   - Falls Sie alle Bilder lokal im Ordner `public/images/` ablegen möchten, entpacken Sie Ihr heruntergeladenes Bilder-ZIP direkt in den Projektordner oder führen Sie einmalig `node scripts/download-images.mjs` aus (auch ohne diesen Schritt lädt der eingebaute Bild-Fallback fehlende Fotos automatisch nach).
   - Laden Sie den kompletten Projektordner anschließend in das neue GitHub-Repository hoch (z. B. über **GitHub Desktop** unter https://desktop.github.com – *File → Add Local Repository → Publish repository*).
   - Durch die enthaltene `.gitignore`-Datei werden geheime `.env`-Dateien automatisch geschützt.

---

## Schritt 2: Kostenloses Vercel-Konto anlegen & mit GitHub verbinden

1. Öffnen Sie **https://vercel.com/signup**.
2. Wählen Sie **„Hobby“** (kostenlos zum Starten; für gewerblichen Betrieb empfiehlt sich später der Pro-Tarif) und klicken Sie auf **„Continue with GitHub“**.
3. Erlauben Sie Vercel den Zugriff auf Ihr Repository `balus-rodizio-website`.
4. Klicken Sie im Vercel-Dashboard auf **„Add New...“ → „Project“** und wählen Sie neben `balus-rodizio-website` **„Import“**.
5. Klicken Sie auf **„Deploy“**. Nach ca. 1 Minute ist Ihre Seite bereits unter einer Test-Adresse (`https://balus-rodizio-website.vercel.app`) erreichbar.

---

## Schritt 3: PostgreSQL-Datenbank auf Vercel verbinden (für Speisekarte & Buchungsanfragen)

Damit Buchungsanfragen dauerhaft gespeichert werden:

1. Öffnen Sie in Vercel Ihr Projekt `balus-rodizio-website` und klicken Sie oben auf den Reiter **„Storage“**.
2. Klicken Sie auf **„Create Database“** und wählen Sie **„Neon“ (Serverless Postgres)** aus (kostenloser Tarif verfügbar).
3. Folgen Sie dem kurzen Assistenten und klicken Sie auf **„Connect“** zu Ihrem Projekt `balus-rodizio-website`.
   - Vercel trägt `DATABASE_URL` / `POSTGRES_URL` automatisch in Ihre Umgebungsvariablen ein.
4. Gehen Sie auf den Reiter **„Deployments“**, klicken Sie beim obersten Eintrag rechts auf **`⋯` → „Redeploy“**.
   - **Fertig:** Beim ersten Seitenaufruf legt die Website alle Tabellen und alle 180 Menü-/Cocktail-Positionen vollautomatisch in der Datenbank an (`src/db/ensure.ts`).

---

## Schritt 3b: E-Mail-Versand an `buchungsanfragen@balus-rodizio.de` aktivieren (ALL-INKL.COM)

Jede eingehende Buchungsanfrage wird von der Website automatisch an **`buchungsanfragen@balus-rodizio.de`** gesendet (und wenn Sie im E-Mail-Programm auf *Antworten* klicken, geht Ihre Antwort direkt an den Kunden).

1. **Postfach bei ALL-INKL.COM anlegen (falls noch nicht vorhanden):**
   - Einloggen ins ALL-INKL KAS: **https://kas.all-inkl.com/**
   - Links auf **„E-Mail“** → **„Neue E-Mail-Adresse anlegen“**:
     - Adresse: **`buchungsanfragen` `@` `balus-rodizio.de`**
     - Ein sicheres **Passwort** vergeben und speichern.
   - Direkt in der E-Mail-Übersicht steht oben Ihr **Mailserver (Postausgangsserver / SMTP)** – bei ALL-INKL heißt dieser z. B. **`w0123456.kasserver.com`**.
2. **Zugangsdaten in Vercel eintragen:**
   - Öffnen Sie in Vercel Ihr Projekt → **„Settings“ → „Environment Variables“** und fügen Sie diese Variablen hinzu:
     - `BOOKING_NOTIFICATION_EMAIL` = `buchungsanfragen@balus-rodizio.de`
     - `SMTP_HOST` = `w0XXXXXX.kasserver.com` *(Ihren echten Servernamen aus dem ALL-INKL KAS eintragen)*
     - `SMTP_PORT` = `465`
     - `SMTP_SECURE` = `true`
     - `SMTP_USER` = `buchungsanfragen@balus-rodizio.de`
     - `SMTP_PASS` = *(das Passwort Ihres Postfachs `buchungsanfragen@balus-rodizio.de`)*
   - Einmal unter **„Deployments“ → `⋯` → „Redeploy“** neu starten – ab sofort landet jede Buchungsanfrage sofort in **`buchungsanfragen@balus-rodizio.de`** (und wird zusätzlich zur Sicherheit in Ihrer Datenbank gespeichert).

---

## Schritt 4: Domain `balus-rodizio.de` bei ALL-INKL.COM mit Vercel verbinden

> **Wichtig für Ihre E-Mails (`info@balus-rodizio.de`):**
> Wir ändern bei ALL-INKL **nicht** die Nameserver und fassen **keine MX-Einträge** an! Dadurch laufen alle E-Mails bei ALL-INKL ohne Unterbrechung genau so weiter wie bisher.

### 4a) Domain in Vercel eintragen
1. Öffnen Sie in Vercel Ihr Projekt → **„Settings“** → links **„Domains“**.
2. Geben Sie `www.balus-rodizio.de` ein und klicken Sie auf **„Add“**.
3. Wählen Sie die empfohlene Option, dass `balus-rodizio.de` automatisch auf `www.balus-rodizio.de` weiterleitet (oder umgekehrt), und klicken Sie auf **„Add“**.
4. Vercel zeigt Ihnen nun zwei DNS-Werte an (einen **A-Record** für `balus-rodizio.de`, meist `76.76.21.21` oder eine projektspezifische `216.198.79.x`-IP, und einen **CNAME-Record** für `www`, meist `cname.vercel-dns.com.` oder eine projektspezifische `*.vercel-dns-017.com.`). **Lassen Sie dieses Fenster offen.**

### 4b) DNS-Einträge im ALL-INKL KAS setzen
1. Loggen Sie sich bei **ALL-INKL.COM** in die **Technische Verwaltung (KAS)** ein: **https://kas.all-inkl.com/** (mit Ihrem `w0...`-Login).
2. Klicken Sie links im Menü auf **„Tools“** → **„DNS-Einstellungen“**.
3. Klicken Sie bei **`balus-rodizio.de`** rechts auf das **Bearbeiten-Symbol (Stift)**.
4. Passen Sie **nur diese beiden Einträge** an (alle **`MX`**, **`SPF`/`TXT` für Mail** und **`mail.`**-Einträge unbedingt unverändert lassen!):
   - **Hauptdomain (`balus-rodizio.de`):**
     - Suchen Sie den bestehenden Eintrag vom Typ **`A`**, bei dem das Feld **Name** leer ist (für `balus-rodizio.de`).
     - Ändern Sie die IP-Adresse (**Daten**) auf den **`A`-Wert, den Vercel Ihnen anzeigt** (z. B. `76.76.21.21`) und speichern Sie.
     - *(Falls für den leeren Namen auch ein `AAAA`-IPv6-Eintrag auf den alten ALL-INKL-Server zeigt, diesen `AAAA`-Eintrag löschen, damit Browser nicht weiter auf dem alten Server landen.)*
   - **Subdomain `www` (`www.balus-rodizio.de`):**
     - Falls bereits ein `A`- oder `AAAA`-Eintrag mit Name `www` existiert, diesen löschen.
     - Klicken Sie oben auf **„Neuen DNS-Eintrag erstellen“**:
       - **Name:** `www`
       - **Typ:** `CNAME`
       - **Daten / Ziel:** den **`CNAME`-Wert aus Ihrem Vercel-Fenster** eintragen (Wichtig bei ALL-INKL: falls kein Punkt am Ende steht, prüfen Sie den Hinweis im Formular – ALL-INKL ergänzt bzw. erwartet den Ziel-Hostnamen exakt wie von Vercel angegeben).
       - Speichern.

### 4c) SSL-Zertifikat abwarten (automatisch)
- Nach dem Speichern dauert es meist **5 bis 30 Minuten** (maximal einige Stunden), bis die DNS-Änderung weltweit aktiv ist.
- Vercel erkennt die Einträge automatisch, stellt kostenlose **HTTPS-/SSL-Zertifikate** für `balus-rodizio.de` und `www.balus-rodizio.de` aus und schaltet Ihre neue Homepage live!
