# महानिपुण 3.1.0 — जुने + नवीन अभियान

### 3.1.0 अपडेट — प्रत्यक्ष स्तरनिहाय परीक्षा
- जोडपत्र १ मधील ९५ स्वतंत्र अध्ययन स्तरांसाठी प्रत्येकी ४ शिक्षकनिर्मित नमुना प्रश्न/कृती व उत्तर/निरीक्षण निकष (३८०). इ. ३–५ साठी समान अधिकृत स्तर व प्रश्नसंच.
- शिक्षक प्रत्येक प्रश्नासाठी बरोबर/चूक नोंदवतात. चारही नोंदी आवश्यक. ३/४ (default) किंवा ४/४ हा शिक्षकाने निवडलेला सहाय्यक निकष; शासनाने निश्चित केलेला पास नियम नाही.
- निकाल तत्काळ जतन; साध्य झाल्यास पुढचा स्तर; असाध्य असल्यास पुनर्परीक्षा; पूर्वीची साध्य नोंद व इतिहास जतन. जुना storage key कायम.
- AdMob: मूळ IDs कायम, अधिक शिक्षक स्क्रीनवर banner, Settings मध्ये जाहिरात स्थिती तपासणी. Debug मध्ये test ads; signed release मध्ये variable opt-in असल्यास live requests. जाहिरातींची उपलब्धता SDK consent, नेटवर्क व AdMob खात्यावर अवलंबून.
- GitHub वर आधीपासून automatic ZIP workflow असल्यास फक्त Mahanipun-update.zip root मध्ये replace करून commit करा. प्रत्यक्ष Android compile आणि Native AdMob delivery अद्याप सत्यापित नाही.

शिक्षकांसाठी स्वतंत्र offline सहाय्यक ॲप. SCERTM चे अधिकृत ॲप नाही. २०२६–२७ पत्राच्या जोडपत्र १ मधील ९५ स्तर-नोंदी आणि जुन्या प्रश्नसंचांसाठी स्वतंत्र विभाग. इयत्ता ३/४/५ साठी समान स्तर असून विद्यार्थी याद्या स्वतंत्र.

## १. GitHub वर अपडेट आणि build

1. जुन्या repository चा backup/branch तयार करा. या ZIP मधील **सर्व फाईल्स (hidden `.github` सहित)** repository च्या root मध्ये ठेवा; बाहेरील folder च्या आत folder ठेवू नका. जुनी `www/index.html` आता `www/legacy.html` मध्ये आहे. Root `index.html` browser preview redirect आहे. `www/` ही Android web assets ची canonical directory आहे.
2. `capacitor.config.json` मधील `appId` आणि `admob.config.json` मधील `pkg` समान असणे आवश्यक. जुने package `com.yourname.mahanipun` तसेच ठेवले आहे. **Play Store वर आधीपासून app असल्यास वास्तविक published package ID आणि त्याच signing/upload key ची खात्री करा. Package बदलल्यास update ऐवजी नवीन app होतो.**
3. GitHub → Settings → Actions → General मध्ये Actions सक्षम करा. Actions → Android Build → Run workflow (main), किंवा main वर push करा. `debug-apk` artifact मध्ये test APK मिळेल. Android SDK 36, Node 22, Java 21; Capacitor 8 व compatible AdMob 8.5.x. Generated `android/` commit करण्याची आवश्यकता नाही.
4. Play Console मध्ये आधी upload केलेला सर्वात मोठा versionCode तपासा. `VERSION_CODE_BASE` हा repository variable त्यापेक्षा मोठा ठेवा. default 10000; build code = base + GitHub run number. Existing app update असल्यास बदल आवश्यक असल्याची खात्री करा.
5. `npm install` पहिल्यांदा चालवून तयार झालेला `package-lock.json` commit करा; नंतर CI `npm ci` वापरेल. या वितरणात network/DNS नसल्याने खरा lockfile उपलब्ध नाही; तो बनावट तयार केलेला नाही.

## २. Signed release

Settings → Secrets and variables → Actions → Secrets:
- `KEYSTORE_BASE64` (सध्याच्या upload keystore ची base64)
- `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`

आधीपासून Play वर app असल्यास नव्या keystore ऐवजी तोच upload key वापरा. Release workflow APK आणि AAB sign व verify करून `release-signed` artifact देतो. APK 16 KB zipalign तपासतो; हे एकटेच native library/ELF 16 KB compatibility सिद्ध करत नाही. Play Console च्या App Bundle Explorer / device चाचणीत तपासा. Signing secrets repository मध्ये टाकू नका.

## ३. AdMob — test आणि live

मूळ app ID, banner, interstitial, rewarded unit ID जसेच्या तसे `admob.config.json` मध्ये आहेत. सर्वांची format/publisher prefix तपासली; AdMob console मधील खरा ad type, association, approval तपासलेला नाही. 3.1 मध्ये `testing:false` सेट केले आहे. Debug APK साठी नेहमी Google demo IDs. Signed release मध्ये Live जाहिरातींसाठी GitHub repository variable `ENABLE_LIVE_ADS=true` आवश्यक. खऱ्या जाहिरातींवर स्वतः क्लिक करू नका.

- Banner: नवीन पत्र व स्तर, अहवाल व सेटिंग्ज; जुने अहवाल व About. पडताळणी, विद्यार्थी नोंद, निकाल आणि सुरुवात निवड स्क्रीनवर नाही.
- Interstitial: जतन केलेल्या निकालातून बाहेर पडल्यावरच; तीन नैसर्गिक breaks आणि किमान ३ मिनिटांचे अंतर. Ad उपलब्ध नसल्यास मूळ काम सुरूच राहते.
- Rewarded: नवीन विभागात शिक्षकांसाठी ऐच्छिक अतिरिक्त कल्पना. नियमित सराव, प्रश्न, विद्यार्थी निकाल किंवा स्तरासाठी जाहिरात आवश्यक नाही. जुन्या +२ गुण आणि gated worksheet काढले. जुने जतन गुण बदलले नाहीत.
- UMP: `canRequestAds` सत्य नसल्यास ads load नाही. Privacy पर्याय SDK ने आवश्यक दर्शवल्यास सेटिंग्जमध्ये. Consent errors fail closed. Native callbacks/AdMob fill प्रत्यक्ष Android वर तपासणे आवश्यक.
- AdMob account मध्ये app package association, 3 unit formats, ad content rating G, audience/child-directed status, privacy messages, app-ads.txt आणि store approval तपासा. शिक्षक/प्रौढांसाठीच वितरण; लहान मुलांना थेट ads दाखवू नयेत. मुलांचा intended audience असल्यास Families policy व ad configuration स्वतंत्र पुनरावलोकन आवश्यक.

## ४. डेटा आणि शैक्षणिक वापर

`nip` हा जुना storage key ठेवला आहे. Same package + same WebView origin + in-place signed update असल्यास जुने स्थानिक data राहू शकतात; uninstall/clear storage करू नका. आधी backup. `maha.2026.v1` नवीन विभाग. जुना निकाल नव्या स्तरांमध्ये आपोआप रूपांतरित केला जात नाही. ३–५ ची जुनी combined grade grouping जशीच्या तशी ठेवली आहे.

नवीन विभाग: विद्यार्थी यादी, प्रत्येक स्तर साध्य/असाध्य/बाकी, शिक्षक शेरा, पुनर्पडताळणी इतिहास, CSV (प्रत्येक स्तर), HTML अहवाल, गट आराखडा, वैयक्तिक आराखडा, पालक शेअर, कृती checklist, मूळ PDF व ८ offline पानांचे प्रतिरूप, JSON backup. PDF मध्ये नमुना प्रश्न/पास टक्केवारी नाही; ॲपमधील नमुना कृती स्वतंत्र आहेत. अधिकृत नोंद NIPUN Maharashtra (SCERTM) मध्येच करा. UDISE+ किंवा SCERT API जोडलेली नाही; फोन नंबर घेतले जात नाहीत.

## ५. Privacy आणि प्रकाशन

`docs/privacy.html` आणि `www/privacy.html` मध्ये प्रत्यक्ष developer संपर्क नाव/ईमेल भरा. `admob.config.json` मधील `dev`, `mail` देखील अपडेट करा. GitHub Pages → main /docs प्रकाशित करा; privacy URL Play Console मध्ये द्या. Data Safety SDK disclosures प्रत्यक्ष SDK आवृत्ती व configuration अनुसार भरा; Ads: Yes (enabled असल्यास). User data export/cache/backup सुरक्षित ठेवा. Play Console target audience, content rating, policy व app icon प्रत्यक्ष तपासा. सध्या custom launcher icon दिलेला नाही; Capacitor generated icon बदलणे प्रकाशनापूर्वी आवश्यक आहे.

## ६. चाचणी

`npm test` — ९५ स्तर, JS syntax, storage keys, AdMob config format, reference files. Browser preview: `www/index.html` local server वर. Android SDK/Gradle/npm network नसल्यामुळे वितरणाच्या वेळी APK/AAB compile किंवा native ads चाचणी शक्य नव्हती. GitHub build चालवून आणि फोनवर install करून smoke checklist (`AUDIT-MR.md`) पूर्ण करा. `npm run prepare:android` Android directory तयार/सिंक करते. Android native build ची हमी नाही; build logs वापरून उर्वरित dependency issues तपासा.

Official references: https://capacitorjs.com/docs/v8/android/setting-target-sdk ; https://github.com/capacitor-community/admob ; https://github.com/capacitor-community/admob/blob/main/docs/consent.md ; https://support.google.com/admob/answer/6201362
