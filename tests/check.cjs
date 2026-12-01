// Node smoke tests: pure business logic and normalized storage serialization.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const path=require('node:path');const base=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(base,'app.js'),'utf8');
const storage=fs.readFileSync(path.join(base,'storage.js'),'utf8');
const c=vm.createContext({console,crypto:webcrypto,Blob,atob,Uint8Array,document:{getElementById:()=>({}),addEventListener:()=>{}},localStorage:{getItem:()=>null}});
// Strip top-level startup and DOM bindings, leaving real function declarations.
const code=app.split('\n').filter(line=>!line.startsWith('document.addEventListener(')&&!line.startsWith('(async()=>')&&!line.startsWith('refreshButton.')&&!line.startsWith('  if(busy||modal.open)') ).join('\n');
// Startup/refresh code sits at the end; remove entirely before parsing.
const body=code.split('// V1.8.1: reload')[0];
vm.runInContext(storage+'\n'+body,c);
(async()=>{
 const result=await vm.runInContext(`(async()=>{
 const p={id:'p1',name:'สร้อย',category:'สร้อย',price:10000,stock:0,avg:null,low:2,image:'data:image/png;base64,iVBORw0KGgo='};
 let r=upgradeRoot({products:[p],entries:[]});
 r.shops.push({id:'two',state:{shopName:'ร้านสอง',products:[{...p}],entries:[],movements:[],categories:r.shops[0].state.categories.slice()}});
 r.wallet={initial:100000,cash:100000,initialAssets:100000,capitalDelta:0,started:today(),log:[]};
 let d=clone(shopView(r,'main'));receive(d,d.products[0],40,80000);d.entries.push({id:'purchase',type:'expense',name:'ซื้อสินค้า',qty:1,price:80000,date:today(),created:1,note:'',purchaseId:'buy',image:''});r=mergeShop(r,'main',d);
 const cashAfterPurchase=r.wallet.cash;d=clone(shopView(r,'main'));const sale=applySale(d,[{productId:'p1',qty:3}],10000);d.entries.push(sale);r=mergeShop(r,'main',d);
 const cashAfterSale=r.wallet.cash, stockMain=r.shops[0].state.products[0].stock, stockOther=r.shops[1].state.products[0].stock, assets=r.wallet.cash+inventoryValue(r).value;
 d=clone(shopView(r,'main'));d.products[0].name='สร้อยใหม่';r=mergeShop(r,'main',d);
 const rows=await flatten20(r);
 const photo='data:image/jpeg;base64,/9j/2Q==';
 const beforePhotoCash=r.wallet.cash, beforePhotoStock=r.shops[0].state.products[0].stock;
 let photoData=clone(shopView(r,'main'));photoData.entries.find(e=>e.id===sale.id).saleImage=photo;
 let photoRoot=mergeShop(r,'main',photoData), photoRows=await flatten20(photoRoot);
 const attached=photoRows.entries.get(JSON.stringify(['main',sale.id]));
 if(!attached.saleImageId||attached.saleImageId===attached.imageId||!photoRows.images.has(attached.saleImageId)||'saleImage' in attached.value)throw Error('sale attachment not independently normalized');
 if(photoRoot.wallet.cash!==beforePhotoCash||photoRoot.shops[0].state.products[0].stock!==beforePhotoStock||!validRoot(photoRoot))throw Error('attachment changed business data');
 if(!validRoot(JSON.parse(JSON.stringify(photoRoot))))throw Error('attachment backup invalid');
 if(!list(photoData.entries).includes('data-sale-photo=')||!salePhotoField(photoData.entries.find(e=>e.id===sale.id)).includes(photo))throw Error('photo UI markup');
 photoData.entries.find(e=>e.id===sale.id).saleImage='';
 const removed=await flatten20(mergeShop(photoRoot,'main',photoData));
 if(removed.images.has(attached.saleImageId)||removed.entries.get(JSON.stringify(['main',sale.id])).saleImageId)throw Error('removed attachment retained');
 const loose=makeUntrackedSale(null,{name:'แป้ง',qty:1,total:1000,cogs:null,date:today(),note:'',saleImage:photo});
 if(loose.saleImage!==photo||makeUntrackedSale(loose,{...loose,saleImage:''}).saleImage!=='')throw Error('untracked attachment');
 const cart=applySale(clone(shopView(r,'main')),[{productId:'p1',qty:1}],10000,{saleImage:photo});
 if(cart.saleImage!==photo||cart.image===photo)throw Error('sale attachment overwrote product image');
 const sharedName=rows.models.get('p1').name;const normalized=[rows.models.size,rows.inventory.size,rows.images.size,rows.entries.size,rows.ledger.size];
 d=clone(shopView(r,'main'));reverseSale(d,sale);d.entries=d.entries.filter(e=>e.id!==sale.id);r=mergeShop(r,'main',d);
 return {cashAfterPurchase,cashAfterSale,stockMain,stockOther,assets,sharedName,normalized,reversedCash:r.wallet.cash,reversedStock:r.shops[0].state.products[0].stock,valid:validRoot(r)};
 })()`,c);
 assert.equal(result.cashAfterPurchase,20000);assert.equal(result.cashAfterSale,30000);assert.equal(result.stockMain,37);assert.equal(result.stockOther,0);assert.equal(result.assets,104000);assert.equal(result.sharedName,'สร้อยใหม่');assert.deepEqual(Array.from(result.normalized),[1,2,1,2,2]);assert.equal(result.reversedCash,20000);assert.equal(result.reversedStock,40);assert.equal(result.valid,true);console.log('PASS: legacy migration, shared model, separate stock, purchase, sale, wallet, reversal, image deduplication normalized row structure, independent sale attachment, removal and backup validation');console.log(result);
})().catch(e=>{console.error(e);process.exitCode=1});
