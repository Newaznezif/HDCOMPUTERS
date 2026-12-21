import test from "node:test";
import assert from "node:assert/strict";
import {filterProducts,availability,type Product} from "../lib/types";
import {productSchema,reviewSchema,slugify} from "../lib/validation";
const base:Product={id:"1",slug:"test",name:"Test",brand:"Test",model:"M",category:"Computers",kind:"Laptop",condition:"New",price:100,stock:3,reserved:1,published:true,featured:false,warranty:null,description:"",specs:{ram:"16 GB"},images:[],created_at:"2025-01-01"};
test("published filtering and price, spec, availability",()=>{assert.equal(filterProducts([base,{...base,published:false}],{ram:"16 GB",min:"90",availability:"Available"}).length,1);assert.equal(filterProducts([base],{max:"50"}).length,0);assert.equal(availability({...base,stock:1}),"Reserved");assert.equal(availability({...base,stock:0,reserved:0}),"Out of stock")});
test("inventory validation rejects invalid quantities",()=>{assert.equal(productSchema.safeParse({...base,warranty:"",stock:0,reserved:1}).success,false);assert.equal(productSchema.safeParse({...base,warranty:"",price:-1}).success,false)});
test("review requires a high entropy token and valid content",()=>{assert.equal(reviewSchema.safeParse({token:"bad",rating:5,body:"A valid review"}).success,false);assert.equal(reviewSchema.safeParse({token:"a".repeat(64),rating:5,body:"A valid review"}).success,true);assert.equal(reviewSchema.safeParse({token:"a".repeat(64),rating:6,body:"A valid review"}).success,false)});
test("slug normalization",()=>assert.equal(slugify("Dell Latitude / 14"),"dell-latitude-14"));
