import test from "node:test";
import assert from "node:assert/strict";
import starter from "../lib/starter.json";
import {type Product,priceText,availability,filterProducts} from "../lib/types";
test("starter entries retain verification and show approved ETB prices",()=>{
 assert.equal(starter.length,10);
 assert.equal(new Set(starter.map(p=>p.slug)).size,10);
 assert.equal(new Set(starter.map(p=>p.images[0].path)).size,10);
 const prices:Record<string,number>={"thinkpad-t14":78000,"latitude-7490":47000,"elitebook-840":75000,"macbook-air":35000,"vivobook-15":55000,"lenovo-legion-y7000p":105000,"optiplex-990":22000,"prodesk-600":27000,"precision-3620":48000,"ideapad-320":40000};
 for(const p of starter){assert.equal(p.demo,true);assert.equal(p.price_confirmed,true);assert.equal(p.price,prices[p.slug]);assert.equal(p.stock,0);assert.equal(p.condition,"Unverified");assert.equal(priceText(p as Product),new Intl.NumberFormat("en-ET").format(prices[p.slug])+" ETB");assert.equal(availability(p as Product),"Sample catalogue")}
});
test("search and category filters work without assigning prices to samples",()=>{
 const items=starter as Product[];
 assert.equal(filterProducts(items,{q:"ThinkPad"}).length,1);
 assert.equal(filterProducts(items,{category:"Workstations"}).length,1);
 assert.equal(filterProducts(items,{min:"0",max:"100000"}).length,9);
 assert.equal(filterProducts(items,{sort:"name"})[0].brand,"Apple");
});
