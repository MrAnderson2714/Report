import assert from 'node:assert/strict';import{breakChannels,channelMatches}from '../js/tecnico/canais.js';
const rows=[{isBreak:true,channel:'Lojas Próprias'},{isBreak:true,channel:'Lojas Próprias'},{isBreak:true,channel:'Varejo'},{isBreak:false,channel:'Outros'},{isBreak:true,channel:''}];
assert.deepEqual(breakChannels(rows),['Lojas Próprias','Não Informado','Varejo']);
assert.equal(channelMatches(rows[0],'Lojas Próprias'),true);assert.equal(channelMatches(rows[0],'Varejo'),false);assert.equal(channelMatches(rows[4],'Não Informado'),true);
console.log('tecnico canais OK');
