'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {LEVELS,AREAS,levelsFor}=require('../www/levels.js');
const expected={1:{oral:3,read:5,write:4,space:1,shape:2,pattern:2,number:5,operation:4,measure:2},2:{oral:4,read:6,write:5,space:1,shape:2,pattern:2,number:4,money:2,operation:7,measure:1},35:{read:5,write:5,shape:1,pattern:1,number:3,money:2,operation:15,measure:1}};
for(const [g,a] of Object.entries(LEVELS)){assert.deepEqual(Object.fromEntries(Object.entries(a).map(([k,l])=>[k,l.length])),expected[g]);for(const [k,l] of Object.entries(a)){assert.ok(AREAS[k]);for(const pair of l)assert.ok(pair.length===2&&pair.every(x=>typeof x==='string'&&x.length>8))}}
assert.equal(Object.values(LEVELS).flatMap(Object.values).flat().length,95);for(const g of [3,4,5])assert.equal(levelsFor(g),LEVELS[35]);
for(const f of ['www/new.js','www/ads.js','www/levels.js','scripts/prep.js'])new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});
const legacy=fs.readFileSync('www/legacy.html','utf8');new vm.Script(legacy.match(/<script>([\s\S]*?)<\/script>/)[1]);assert.ok(legacy.includes('localStorage.getItem("nip")'));assert.ok(fs.readFileSync('www/new.js','utf8').includes('maha.2026.v1'));assert.ok(!legacy.includes('जाहिरात पाहा +२'));assert.ok(!legacy.includes('जाहिरात पाहा → सरावपत्रक'));
const c=require('../admob.config.json'),cap=require('../capacitor.config.json');assert.equal(c.pkg,cap.appId);assert.match(c.appId,/^ca-app-pub-\d{16}~\d{10}$/);for(const k of ['banner','reward','inter'])assert.match(c[k],/^ca-app-pub-\d{16}\/\d{10}$/);assert.equal(typeof c.testing,"boolean");assert.equal(new Set([c.banner,c.reward,c.inter]).size,3);
for(let i=1;i<=8;i++)assert.ok(fs.statSync(`www/reference/page-${i}.png`).size>1000);assert.ok(fs.statSync('www/reference/letter.pdf').size>1000);console.log('PASS: 95 level definitions, 5 grades, JS syntax, separate storage, AdMob config, 8 reference pages');

const {QUESTION_BANK,questionsFor}=require('../www/question-bank.js');
let qcount=0;for(const [g,areas] of Object.entries(LEVELS)){assert.deepEqual(Object.keys(QUESTION_BANK[g]),Object.keys(areas));for(const [k,levels] of Object.entries(areas)){assert.equal(QUESTION_BANK[g][k].length,levels.length);for(let i=1;i<=levels.length;i++){const qs=questionsFor(+g===35?3:+g,k,i);assert.equal(qs.length,4);assert.equal(new Set(qs.map(x=>x.q)).size,4);assert.ok(qs.every(x=>x.q.trim()&&x.a.trim()));qcount+=qs.length;}}}
assert.equal(qcount,380);new vm.Script(fs.readFileSync('www/question-bank.js','utf8'));assert.ok(fs.readFileSync('www/new.html','utf8').includes('question-bank.js'));console.log('PASS: all 95 levels have four questions with answer/observation keys (380 total)');
