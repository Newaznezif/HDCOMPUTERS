import test from "node:test";
import assert from "node:assert/strict";
import {settingsSchema} from "../lib/validation";
import {createRateLimiter} from "../lib/rate-limit";

const settings={name:"Shop",address:"Address",phone:null,whatsapp:null,email:null,hours:null,about:null,logo:null,photos:[],socials:{},latitude:null,longitude:null};
test("settings reject unsafe links, invalid coordinates and paths",()=>{
  assert.equal(settingsSchema.safeParse(settings).success,true);
  for(const change of [{socials:{site:"javascript:alert(1)"}},{socials:{site:"https://user:pass@example.com"}},{logo:"../secret"},{latitude:9},{latitude:91,longitude:0},{email:"invalid"},{whatsapp:"+251123"}]){
    assert.equal(settingsSchema.safeParse({...settings,...change}).success,false,JSON.stringify(change));
  }
  assert.equal(settingsSchema.safeParse({...settings,latitude:9,longitude:38,socials:{website:"https://example.com"}}).success,true);
});
test("review throttle expires and bounds stored keys",()=>{
  const allow=createRateLimiter(2,100,2);
  assert.equal(allow("a",0),true);assert.equal(allow("a",1),true);assert.equal(allow("a",2),false);
  assert.equal(allow("b",2),true);assert.equal(allow("c",3),false);
  assert.equal(allow("c",101),true);assert.equal(allow("a",101),false);assert.equal(allow("a",102),true);
});
