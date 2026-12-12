# Konfigurimi i menusë në TV (një herë, rreth 15 minuta)

Ju duhen: një llogari Google, Google Sheet-i dhe televizori.
Më e lehtë bëhet një herë nga kompjuteri. Pas kësaj, gjithçka bëhet nga iPhone.
(Emrat e menuve të Google janë në anglisht, siç i shihni zakonisht.)

## 1. Google Sheet (ku ruhet menuja)
1. Hapni sheets.google.com dhe krijoni një fletë të re bosh. Emërtojeni "Menu".
2. Klikoni **Share** > General access: **Anyone with the link** > **Viewer** > Done.
   (Vetëm ju mund ta ndryshoni. Televizori vetëm e lexon.)
3. Kopjoni linkun e fletës nga shiriti i adresës. Do t'ju duhet në hapin 3.

## 2. Aplikacioni në telefon (falas, punon te Google)
1. Në fletë: **Extensions > Apps Script**.
2. Fshini gjithçka te `Code.gs` dhe ngjisni përmbajtjen e skedarit **Code.gs**.
3. Klikoni **+** pranë Files > **HTML**, emërtojeni saktësisht `Dashboard` dhe ngjisni **Dashboard.html**.
4. Klikoni **Deploy > New deployment** > lloji **Web app**.
   - Execute as: **Me**
   - Who has access: **Only myself**
   Klikoni Deploy, lejoni autorizimet që kërkon dhe kopjoni **Web app URL**.
5. Në iPhone, hapeni atë link në **Safari**, hyni me të njëjtën llogari Google,
   pastaj prekni **Share > Add to Home Screen**. Ky është aplikacioni juaj i menusë.
6. Shtoni pjatat te **Të gjitha pjatat**. Skeda "Menu" në fletë krijohet vetë.

## 3. Televizori (Android TV)
1. Instaloni një shfletues kiosk nga Play Store (p.sh. Fully Kiosk Browser).
2. Vendosni si faqe fillestare:
   `<linku juaj i GitHub Pages>/menu.html?sheet=<linku i fletës suaj>`
3. Aktivizoni "Start on boot" (dhe mbajeni ekranin ndezur) te cilësimet e tij.
Televizori e hap menunë vetë sa herë që ndizet.

## Çdo ditë, nga iPhone
- Skeda **Sot**: aktivizoni ose çaktivizoni pjatat. Televizori përditësohet brenda rreth 15 sekondave.
- Prekni **Mbaroi** kur një pjatë mbaron. Në TV del e vizatuar me "MBAROI". **Riktheje** e kthen.
- **Ditë e re: të gjitha gati** heq çdo "Mbaroi", por mban pjatat e zgjedhura për sot.
- **Pastro menunë** heq gjithçka nga televizori.
- Çmimet shkruhen siç doni t'i shfaqni, p.sh. `450 L`.
