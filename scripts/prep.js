'use strict';
const fs=require('fs'), cp=require('child_process'), path=require('path');
const run=(...args)=>cp.execFileSync(process.platform==='win32'?'npx.cmd':'npx',args,{stdio:'inherit',shell:process.platform==='win32'});
const cfg=require('../admob.config.json'), cap=require('../capacitor.config.json'), pkg=require('../package.json');
if(cap.appId!==cfg.pkg||!/^([a-zA-Z][a-zA-Z0-9_]*\.)+[a-zA-Z][a-zA-Z0-9_]*$/.test(cap.appId))throw Error('Package IDs must match');
if(!/^ca-app-pub-\d{16}~\d{10}$/.test(cfg.appId))throw Error('Invalid AdMob app ID');
for(const k of ['banner','reward','inter'])if(!/^ca-app-pub-\d{16}\/\d{10}$/.test(cfg[k])||cfg[k].split('/')[0]!==cfg.appId.split('~')[0])throw Error('Invalid ad unit: '+k);
if(new Set([cfg.banner,cfg.reward,cfg.inter]).size!==3)throw Error('Duplicate ad units');
// Live ads require both configuration change and explicit release environment opt-in.
const live=cfg.testing===false&&process.env.ENABLE_LIVE_ADS==='true';
const effective={...cfg,testing:!live};
fs.writeFileSync('www/ads-config.js','window.ADCFG='+JSON.stringify(effective)+';\n');
if(!fs.existsSync('android'))run('cap','add','android');
run('cap','sync','android');
const mf='android/app/src/main/AndroidManifest.xml';let m=fs.readFileSync(mf,'utf8');
const tag=`<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${cfg.appId}" />`;
m=m.replace(/<meta-data\b[^>]*android:name\s*=\s*["']com\.google\.android\.gms\.ads\.APPLICATION_ID["'][^>]*\/\s*>/g,'');
m=m.replace('</application>',`  ${tag}\n    </application>`);
if(!m.includes('com.google.android.gms.permission.AD_ID'))m=m.replace('<application','<uses-permission android:name="com.google.android.gms.permission.AD_ID" />\n    <application');
// Disable automatic Android cloud backup of local student records.
if(/android:allowBackup="[^"]*"/.test(m))m=m.replace(/android:allowBackup="[^"]*"/,'android:allowBackup="false"');else m=m.replace('<application','<application android:allowBackup="false"');
fs.writeFileSync(mf,m);
const gf='android/app/build.gradle';let g=fs.readFileSync(gf,'utf8');
const base=Number(process.env.VERSION_CODE_BASE||10000),runNo=Number(process.env.GITHUB_RUN_NUMBER||1),vc=base+runNo;
if(!Number.isSafeInteger(vc)||vc<1||vc>2100000000)throw Error('Invalid versionCode');
if(!/versionCode\s+\d+/.test(g)||!/versionName\s+"[^"]*"/.test(g))throw Error('Unexpected Gradle version format');
g=g.replace(/versionCode\s+\d+/,`versionCode ${vc}`).replace(/versionName\s+"[^"]*"/,`versionName "${pkg.version}"`);fs.writeFileSync(gf,g);
console.log(`Prepared: versionCode=${vc}, testing=${effective.testing}`);
