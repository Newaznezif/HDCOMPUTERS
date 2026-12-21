import test from "node:test";
import assert from "node:assert/strict";
import starter from "../lib/starter.json";
import {type Product,priceText,availability,filterProducts} from "../lib/types";
test("starter entries are distinct, unverified and unpriced",()=>{
 assert.equal(starter.length,10);
 assert.equal(new Set(starter.map(p=>p.slug)).size,10);
 assert.equal(new Set(starter.map(p=>p.images[0].path)).size,10);
 for(const p of starter){assert.equal(p.demo,true);assert.equal(p.price_confirmed,false);assert.equal(p.stock,0);assert.equal(priceText(p as Product),"Contact for price");assert.equal(availability(p as Product),"Sample catalogue")}
});
test("search and category filters work without assigning prices to samples",()=>{
 const items=starter as Product[];
 assert.equal(filterProducts(items,{q:"ThinkPad"}).length,1);
 assert.equal(filterProducts(items,{category:"Workstations"}).length,1);
 assert.equal(filterProducts(items,{min:"0",max:"100000"}).length,0);
 assert.equal(filterProducts(items,{sort:"name"})[0].brand,"Apple");
});
