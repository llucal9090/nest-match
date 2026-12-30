// Run: node test.js (from source folder). Exercises matching, costs and generated views.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const els=new Map(), handlers={},storage=new Map();
function el(id){if(!els.has(id))els.set(id,{id,innerHTML:'',textContent:'',open:false,classList:{add(){},remove(){},toggle(){}},addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){}});return els.get(id)}
const ctx=vm.createContext({console,document:{getElementById:el,querySelectorAll:()=>[],addEventListener:(n,f)=>handlers[n]=f},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},window:{scrollTo(){}},navigator:{},URL,confirm:()=>true,setTimeout:()=>0,clearTimeout:()=>{}});
const run=s=>vm.runInContext(s,ctx);
run(fs.readFileSync(path.join(__dirname,'data.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'app.js'),'utf8'));
const tests=[];function test(n,f){f();tests.push(n);console.log('PASS',n)}
test('21 original room-rate categories preserved',()=>assert.equal(run('DATA.rooms.length'),21));
test('No fictional rentals in actual search',()=>assert.equal(run('allRooms().length'),21));
test('New residents require 12 meals when choosing 10',()=>assert.equal(run('mealFor(DATA.rooms[0],{...prefs,status:"first",meal:"10"}).plan.id'),'12'));
test('Transfer residents also require 12 meals',()=>assert.equal(run('mealFor(DATA.rooms[0],{...prefs,status:"transfer",meal:"none"}).plan.rate'),2389));
test('Returning residents can elect no meal plan',()=>assert.equal(run('mealFor(DATA.rooms[0],{...prefs,status:"returning",meal:"auto"}).plan.rate'),0));
test('Johnson double + mandatory meals + 9 months food = $15,994',()=>assert.equal(run('costs(DATA.rooms[0],{...defaults,status:"first",meal:"10"}).total'),15994));
test('Towers single = $17,404 with $300/month food',()=>assert.equal(run('costs(DATA.rooms[12],{...defaults,status:"returning"}).total'),17404));
test('Morgan returning eligibility is conditional',()=>assert.equal(run('eligibility(DATA.rooms[15],{...prefs,status:"returning"}).level'),'conditional'));
test('Returning first-year hall is not listed for returning students',()=>assert.equal(run('eligibility(DATA.rooms[0],{...prefs,status:"returning"}).level'),'ineligible'));
test('Off-campus first-year listing requires exemption',()=>assert.equal(run('eligibility({type:"custom"},{...prefs,status:"first",exemption:"unknown"}).level'),'conditional'));
test('Unknown 1300 single kitchen does not meet a must-have',()=>assert.equal(run('criteria(DATA.rooms[8],{...defaults,status:"returning",must:["kitchen"]}).includes("Kitchen")'),true));
test('12-month custom rent costs include full lease, deposit excluded',()=>assert.equal(run('costs({type:"custom",rent:900,util:90,net:20,lease:12,deposit:900},{...defaults,status:"returning"}).total'),14820));
test('Location unknown not zero minutes',()=>assert.equal(run('matchScore(DATA.rooms[12],defaults).known'),3));
test('Wishlist saves room and storage',()=>{run('toggleFavorite("d12")');assert.equal(run('favorites.includes("d12")'),true);assert.ok(storage.has('nest-v2-favorites'))});
test('Compare shows two actual options and costs',()=>{run('comparison=["d12","d7"];comparePage()');assert.match(el('modal-body').innerHTML,/Compare rooms/);assert.match(el('modal-body').innerHTML,/Temple Towers/);assert.match(el('modal-body').innerHTML,/1300/);run('closeModal()')});
test('All views render without exceptions',()=>{for(const v of ['home','browse','saved','quiz','budget','map','sources']){run('view='+JSON.stringify(v)+';render()');assert.ok(el('main').innerHTML.length>200)}});
test('All quiz pages render',()=>{for(let i=0;i<5;i++){run('view="quiz";quizStep='+i+';render()');assert.match(el('main').innerHTML,/Find my match/)}});
test('Every floorplan and photo asset exists',()=>{for(let k of JSON.parse(run('JSON.stringify([...DATA.rooms.flatMap(r=>r.plans),...Object.values(DATA.halls).flatMap(h=>h.photos.map(x=>x.asset))])')))assert.ok(fs.existsSync(path.join(__dirname,'assets',k+'.webp')),k)});
test('Every room detail renders',()=>{for(let i=0;i<21;i++){run('detail("d'+i+'")');assert.match(el('modal-body').innerHTML,/Estimated cost/)}});
test('All 21 room galleries include every floor plan and no hall photographs',()=>{for(let i=0;i<21;i++){const data=JSON.parse(run('JSON.stringify(DATA.rooms['+i+'])'));const gallery=run('gallery(DATA.rooms['+i+'])');const images=[...gallery.matchAll(/data-image="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(images,data.plans);assert.doesNotMatch(gallery,/Photo source|Photos show hall examples/);run('detail("d'+i+'")');assert.ok(el('modal-body').innerHTML.includes(gallery))}});
test('Home page still displays hall photos',()=>{const html=run('homePage()');assert.match(html,/morgan_kitchen/);for(const h of JSON.parse(run('JSON.stringify(Object.values(DATA.halls))'))){if(h.photos.length)assert.ok(html.includes(h.photos[0].asset))}});
test('URL validation disallows javascript scheme',()=>assert.equal(run('safeURL("javascript:alert(1)")'),''));
test('Escapes listing names and notes',()=>assert.equal(run('esc("<script>")'),'&lt;script&gt;'));
test('Search form applies entered room query',()=>{run('prefs.status="any";prefs.hall="any";prefs.where="any";prefs.search="Tower";view="browse"');handlers.submit({target:{id:'room-search'},preventDefault(){}});assert.match(el('main').innerHTML,/6 room types/);assert.doesNotMatch(el('main').innerHTML,/Johnson &amp; Hardwick<\/div><h3>/);run('prefs.search=""')});
test('Advanced filter section state survives render',()=>{handlers.toggle({target:{dataset:{filterSection:'budget'},open:true}});assert.match(run('filters()'),/data-filter-section="budget" open/);handlers.toggle({target:{dataset:{filterSection:'budget'},open:false}});assert.doesNotMatch(run('filters()'),/data-filter-section="budget" open/)});
test('Mobile filters close on Apply',()=>{run('filtersOpen=true;view="browse"');handlers.click({target:{closest:()=>({dataset:{apply:''}})}});assert.equal(run('filtersOpen'),false)});
test('All six homepage hall cards use exterior photographs',()=>{const html=run('homePage()');for(const key of ['jh_exterior','white_exterior','1940_exterior','1300_exterior','towers_exterior','morgan_skyline'])assert.ok(html.includes('assets/'+key+'.webp'),key);for(const key of ['1300_photo','towers_photo','white_photo'])assert.ok(!html.includes(key),key);assert.equal(run('Object.values(DATA.halls).every(h=>h.photos.length>0)'),true)});
console.log(tests.length+' checks passed. DOM rendering used a stub; actual browser and network routes not tested.');
