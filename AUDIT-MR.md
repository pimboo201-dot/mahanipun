# महानिपुण 3.0 — मूळ प्रोजेक्ट व पत्राचे परीक्षण

## मूळ ZIP (commit 1d1b59152e2968f4dd8836254f9719350abf6c89)

| मूळ फाईल | निरीक्षण / सुधारणा |
|---|---|
| `.github/workflows/android.yml` | Capacitor Android generated build, debug APK, optional signed AAB. SDK explicit install नव्हता; npm legacy peer deps विसंगती लपवू शकत होता; zipalign 16KB flag नाही; secrets shell मध्ये inline. सुधारित workflow मध्ये SDK 36, test, explicit test-mode, signed verification, optional live release, env-based signing. |
| `.gitignore` | node_modules, android, keystore ignored; योग्य. आता generated binaries/temporary outputs सुद्धा ignore. |
| `README.md` | App ID/banner वास्तविक, इतर test IDs असा दावा चुकीचा: प्रत्यक्ष config मध्ये समान publisher prefix चे सर्व units. सत्यता console शिवाय निश्चित नाही. Build/readme समक्रमित. |
| `admob.config.json` | चार IDs format योग्य व prefix जुळतो. `testing:true`; dev/mail placeholders; package ID placeholder स्वरूप. IDs न बदलता test/live gating जोडले. |
| `capacitor.config.json` | Android id `com.yourname.mahanipun`, webDir `www`; appName बदलून महानिपुण; package जतन. |
| `docs/privacy.html` | डेटा/कॅशे हटवल्यावर सर्व डेटा हटतो हा दावा चुकीचा; संपर्क placeholder, नवीन डेटा व ad consent अपडेट केले. |
| `index.html` (root) | 64KB जुना web prototype, आवृत्ती 2.0. `www/index.html` पेक्षा मागे; Android हा root वापरत नाही. आता preview redirect. |
| `package.json` | Capacitor 8 आणि AdMob 8 ची dependency range, lockfile नाही; आधीची version 2.0.0; 3.0.0 व AdMob ~8.5.1; node engine व test. npm registry DNS उपलब्ध नाही. |
| `scripts/prep.js` | Ads config generation, `cap add`, manifest metadata, version. जुने App ID tag अस्तित्वात असल्यास बदलत नव्हता; versionCode run number वर अवलंबून. नवीन validation, manifest replace, backup disable, base versionCode, test vs live. |
| `www/ads-config.js` | फक्त placeholder; build मध्ये config inject होत होता. आता test default config. |
| `www/index.html` | 72KB canonical legacy source: चार क्षेत्र, इ.२ व संयुक्त इ.३/४/५, seeded प्रश्नसंच, स्तर निवड, विद्यार्थी प्रोफाइल, इतिहास, JSON backup, CSV/HTML export, गट/वैयक्तिक योजना, theme, rating, ad code. नवीन `legacy.html` मध्ये संरक्षित; जाहिरात पाहून गुण, gated worksheet व consent bypass दुरुस्त. शिक्षकाची पुष्टी जोडली; जुना स्तर coding जतन. |

मूळ D/LV मध्ये ८ वर्ग-क्षेत्र संयोजने, प्रारंभिक “साध्य नाही” स्थिती धरून LV एकूण 136 entries (अधिकृत नवीन 95 शी तुलना थेट करू नये). जुनी pass logic एका उत्तरावर चालत होती. आता शिक्षकाने पूर्ण अपेक्षित कौशल्य तपासल्याची पुष्टी आवश्यक; जुन्या प्रश्नसंचांची शैक्षणिक अचूकता जुन्या अधिकृत परिशिष्टाशिवाय स्वतंत्रपणे प्रमाणित नाही. जुन्या जाहिरातींमधून मिळालेले गुण ओळखून वजा करणे शक्य नसल्याने जतन केलेले गुण तस्सेच ठेवले आहेत.

## नवीन PDF (८ पाने)

फाईल नावात २१ ऑक्टोबर २०२६. पहिल्या पानावरील दिनांक व जावक क्रमांक रिक्त, तिसऱ्या पानावर दृश्य डिजिटल स्वाक्षरी दिनांक ०३-११-२०२६, 17:25:13; स्वाक्षरीचे cryptographic validation केलेले नाही. दस्तऐवजातील भाषेनुसार टप्पा २, शैक्षणिक वर्ष २०२६–२७. पृ.१ वर पार्श्वभूमी आणि संदर्भ; पृ.२–३ वर ५ मुख्य निर्देश; पृ.४–८ जोडपत्र १. मूळ ८ पाने offline उपलब्ध, त्यामुळे पत्रातील संदर्भ, केंद्राची लक्ष्ये आणि स्तर दोन्ही वाचता येतात.

| अध्ययन क्षेत्र | इ.१ | इ.२ | इ.३–५ समान निकष |
|---|---:|---:|---:|
| मौखिक भाषा | 3 | 4 | — |
| वाचन | 5 | 6 | 5 |
| लेखन | 4 | 5 | 5 |
| अवकाशीय संबोध | 1 | 1 | — |
| आकार | 2 | 2 | 1 |
| आकृतिबंध | 2 | 2 | 1 |
| संख्याज्ञान | 5 | 4 | 3 |
| चलनी व्यवहार | संख्याज्ञान स्तर ५ | 2 | 2 |
| संख्यांवरील क्रिया | 4 | 7 | 15 |
| मापन | 2 | 1 | 1 |
| **एकूण** | **28** | **34** | **33** |

९५ वेगळ्या स्तर-नोंदी = २८+३४+३३. इ.३,४,५ प्रत्येकासाठी हेच ३३ निकष स्वतंत्र विद्यार्थी नोंदींसाठी वापरले जातात. २ री मौखिक भाषा व लेखन क्रमांक PDF मध्ये टेबलात वेगळ्या क्रमाने छापलेले आहेत; ॲपमध्ये स्तर क्रमांकानुसार १,२,... मांडले. पहिली चलन निकष PDF च्या संख्याज्ञानाच्या सलग स्तर ५ मध्ये आहे, स्वतंत्र चलनी व्यवहार क्षेत्र नाही. पृ.८ संख्यांवरील क्रिया: ९९ हातच्याची (१–४), ९९९ बिनहातच्याची (५–८), ९९९ हातच्याची (९–१२), गुणाकार/भागाकार संबंध व पाढे (१३–१५). मुद्रित निकषांचे शुद्धलेखन/space सामान्य केले; आशय व क्रम राखला.

| पत्र निर्देश | नवीन ॲपमधील अंमलबजावणी |
|---|---|
| १ अध्ययन क्षेत्र/स्तर | ९५ निकष व प्रति-स्तर निर्णय, स्वतंत्र ५ इयत्ता |
| २ उद्बोधन | अभियान कृती checklist, सर्व ८ पत्रपाने, नमुना कृती |
| ३ पालक व UDISE+ | संपर्क अद्ययावत असल्याची checklist, पालक सभा, घरी सराव संदेश, अधिकृत ॲप सूचना. API नाही. |
| ४ गट अध्ययन व पूरक सहाय्य | साध्य/असाध्य/बाकी आधारित गट व वैयक्तिक नमुना साप्ताहिक आराखडा |
| ५ नियमित आढावा/पर्यवेक्षण | दिनांकासह कृती checklist, विद्यार्थी इतिहास, इयत्तानिहाय reports. जिल्हा/तालुका अधिकृत dashboard किंवा server sync नाही. |

## नवीन फाईल्स
- `www/index.html` अभियान निवड, `www/legacy.html` जुना विभाग, `www/new.html` नवीन shell, `www/new.js` नोंद व UI, `www/ui.css` mobile/dark CSS.
- `www/levels.js` ९५ निकष आणि स्वतंत्र नमुना प्रश्न; `www/reference/` मूळ PDF व ८ PNG. उदाहरणे शिक्षकासाठी मार्गदर्शक असून अधिकृत प्रश्नपत्रिका नाहीत.
- `www/ads.js` consent-first common ad controller, test IDs, banner serialization, cooldown, optional rewards; `www/privacy.html` policy.
- `tests/check.js` structural regression tests.

## परीक्षण स्थिती
- PASS: npm test (Node built-in; ९५ स्तर व JS syntax, ID format, PDF ८ पानांच्या files, storage key तपासणी).
- PASS: Chromium inline DOM test, mocked local/session storage — नवीन विद्यार्थी, साध्य/असाध्य, निकाल, CSV download, गट आराखडा, checklist, ८ reference nodes, जुना विद्यार्थी. JavaScript errors नाहीत. प्रत्यक्ष localhost/file URL navigation sandbox policy ने रोखले; native WebView storage persistence, mode navigation व sharing तपासलेले नाहीत.
- NOT RUN: npm dependency install, Gradle, APK/AAB signing, Android device, real ad requests/consent, Play Console. Registry DNS failure आणि Android SDK उपलब्ध नसल्यामुळे. खरे `package-lock.json` नाही. GitHub वर push किंवा build केलेला नाही.

## फोनवर/CI वर तपासायचे
1. APK नवीन व जुना पर्याय; back व अभियान बदला; offline start; same-package in-place upgrade पूर्वी backup.
2. प्रत्येक इयत्ता व सर्व क्षेत्रांत नमुना विद्यार्थी/assessment/पुनर्पडताळणी; जुना backup import; नवीन backup restore; दोन्ही data independent.
3. CSV/HTML/PDF native share, device storage, स्क्रीन rotation, small display, dark mode, Android 8 व 16, 16KB compatibility.
4. UMP consent denied/required/not required; demo banner size/remove, back/switch navigation; interstitial breaks; rewarded पूर्ण/रद्द/no fill; विद्यार्थी निकाल बदलू नयेत. Network off/airplane mode.
5. Release package आणि versionCode, keystore, App Bundle Explorer, Play policy, privacy URL, SDK Data Safety, AdMob association व app approval. वास्तविक developer संपर्क/launcher icon पूर्ण करा.
