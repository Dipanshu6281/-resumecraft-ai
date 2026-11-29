import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sanitize,matchKeywords,summaryDraft} from '../resume.js';
test('whitelisted resume fields',()=>{const r=sanitize({title:' Demo ',name:'Sample',owner:'bad'});assert.equal(r.title,'Demo');assert.equal(r.owner,undefined);assert.throws(()=>sanitize({template:'unknown'}));assert.throws(()=>sanitize({name:'a'.repeat(101)}))});
test('keyword matching is case insensitive',()=>{const r=matchKeywords({skills:'React, Node.js'},'React and Node.js and Python');assert.equal(r.score,67);assert.deepEqual(r.missing,['python']);assert.equal(matchKeywords({},'').score,null)});
test('summary uses supplied facts only',()=>{assert.equal(summaryDraft({role:'Developer',skills:'Java, React'}),'Developer candidate. Skills include Java, React.');assert.equal(summaryDraft({role:'',skills:''}),'')});
