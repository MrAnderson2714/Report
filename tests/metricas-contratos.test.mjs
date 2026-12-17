import test from 'node:test';
import assert from 'node:assert/strict';
import {metrics} from '../js/painel/metricas.js';
const row=(os,derivedStatus,isBreak=false)=>({contract:'6039369',os:String(os),derivedStatus,status:'',isBreak,breakCount:isBreak?1:0,immediateFinalized:0});
test('contrato com duas OS finalizadas conta uma finalizada e duas OS no denominador',()=>{const m=metrics([row(2671282365,'FINALIZADA'),row(2671282387,'FINALIZADA')]);assert.equal(m.rota,1);assert.equal(m.finalizada,1);assert.equal(m.finalizadaOS,2);assert.equal(m.previsao,1);});
test('quebra conta OS, indicadores de volume contam contratos',()=>{const m=metrics([row(1,'LIBERADA',true),row(2,'LIBERADA',true)]);assert.equal(m.rota,1);assert.equal(m.liberadaDesatrelada,1);assert.equal(m.breaks,2);assert.equal(m.qb,100);});
test('percentual usa OS finalizadas, nao contratos finalizados',()=>{const m=metrics([row(1,'FINALIZADA'),row(2,'FINALIZADA'),row(3,'LIBERADA',true)]);assert.equal(m.finalizada,1);assert.equal(m.breaks,1);assert.equal(m.qb,100/3);});
test('previsao une contratos entre status',()=>{const m=metrics([row(1,'FINALIZADA'),row(2,'PENDENTE')]);assert.equal(m.previsao,1);});
