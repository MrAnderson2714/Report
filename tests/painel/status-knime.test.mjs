import assert from'node:assert/strict';import{knimeStatus}from'../../js/painel/status-knime.js';
let r=knimeStatus({'Status da Atividade':'não concluído',id_status:'',id_baixa:''});assert.equal(r.status,'LIBERADA');assert.equal(r.baixa,'DES');assert.equal(r.quebra,true);
r=knimeStatus({'Status da Atividade':'concluído',id_status:'Não Executada',id_baixa:'106'});assert.equal(r.status,'LIBERADA');assert.equal(r.quebra,true);
r=knimeStatus({'Status da Atividade':'concluído',id_status:'Executada',id_baixa:'409'});assert.equal(r.status,'FINALIZADA');assert.equal(r.quebra,false);console.log('status KNIME OK');
