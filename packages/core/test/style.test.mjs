import test from 'node:test';
import assert from 'node:assert/strict';
import {checkStyle,BUILTIN} from '../src/style.js';
import {sourceBlocks,textBlocks,mergeIssues} from '../src/markdown.js';
import {RULES,CATEGORIES} from '../src/rules.js';

// One sentence per rule where that rule must fire.
const SAMPLES={
 'time-parasite-start':'В настоящее время мы делаем только офисные перегородки.',
 'time-parasite-anywhere':'Мы сдали три объекта на сегодняшний день.',
 'modality-need':'Нужно заранее согласовать размеры.',
 'modality-must':'Подрядчик должен был предупредить нас.',
 'modality-you-can':'Вы можете заказать замер на сайте.',
 'modality-intent':'Мы планируем открыть второй цех.',
 'modality-subjunctive':'Я бы хотел обсудить сроки.',
 'intro-transition':'Во-первых, мы замерили проём.',
 'intro-structure':'Рассмотрим цены на стекло.',
 'intro-example':'К примеру, возьмём стеклянную дверь.',
 'intro-oral':'Короче, мы всё переделали.',
 'intro-self-correction':'Стекло закалили, то есть нагрели и быстро охладили.',
 'intro-attention':'Обратите внимание на толщину стекла.',
 'intro-obviousness':'Безусловно, стекло бьётся.',
 'filler-simply':'Мы просто устали ждать поставщика.',
 'intensifiers':'Это был очень долгий проект.',
 'sincerity':'Мы действительно успели в срок.',
 'adjective-marketing':'Мы сделали безупречный монтаж.',
 'evaluation-superlatives':'Это лучший подрядчик в городе.',
 'success-word':'Монтаж завершили успешно.',
 'active-word':'Мы активно искали подрядчика.',
 'proof-claims':'Метод проверенный и дешёвый.',
 'vague-indefinite':'Что-то пошло не так с поставкой.',
 'vague-approximate':'Работа заняла примерно две недели.',
 'vague-hedge':'Вообще проект был сложный.',
 'pronoun-dannyy':'В данном случае заказчик отказался.',
 'bureaucratese-verbs':'Монтаж осуществляется силами подрядчика.',
 'bureaucratese-latinisms':'Нужна коммуникация с поставщиком.',
 'bureaucratese-turns':'В случае если нужно, позвоните.',
 'paronyms':'Он одел пальто и вышел.',
 'nominalization-support-verbs':'Мы произвели монтаж за два дня.',
 'stamp-cliche':'Опыт играет важную роль в таких проектах.',
 'stamp-newspaper-idioms':'Мы бежали сломя голову.',
 'stamp-sales':'У нас индивидуальный подход к каждому клиенту.',
 'pleonasm-pairs':'Пришлось повторить снова замеры.',
 'pleonasm-dependent':'Мы отправили счёт на оплату.',
 'date-range-period':'В период с мая по июнь мы строили цех.',
 'ui-reference':'Подробности ниже по тексту.',
 'greeting-start':'Всем привет! Сегодня расскажу про стекло.',
 'adjective-metaphor':'У него железная воля.',
 'passive-reflexive-impersonal':'Завтра будут проводиться замеры.',
 'syntax-fragment-start':'Курс стоит дорого. Плюс доставка.',
 'connective-start':'Цена выросла. Поэтому мы сменили поставщика. Однако сроки всё равно сдвинулись.',
 'generic-start':'Обычно заказчики спрашивают про сроки.',
 'banal-intro':'Все мы знаем, что стекло бьётся.',
 'back-reference':'Как я писал, сроки сорвались.',
 'self-announce':'Рады сообщить, что цех открыт.',
 'preachy-tone':'Запомните это правило.',
 'razobralsya':'Я разобрался с фурнитурой.',
 'sign-off':'Подписывайтесь на канал.',
 'better-than-others':'Наш монтаж лучше конкурентов.',
 'advantage-word':'Главное преимущество закалённого стекла в прочности.',
 'stamp-sales-phrases':'Успейте заказать до зимы.',
 'scientific-terms':'У команды случилась апатия.',
 'definition-patterns':'Под этим понимается срок поставки.',
 'borrowing-business':'Соберём фидбек по каждому кейсу.',
 'slang-register':'Это было тупо и дорого.',
 'stamp-clickbait':'Вы удивитесь, сколько стоит замер.',
 'stamp-call-to-action':'Оставьте заявку на сайте.',
 'stamp-idioms-more':'Рано или поздно стекло придётся менять.',
 'stamp-business-claims':'Мы работаем в кратчайшие сроки.',
 'stamp-formal-letter':'Приносим глубочайшие извинения за задержку.',
 'bureaucratese-phrases':'Денежные средства поступили на счёт.',
 'pleonasm-more':'Покажем наглядные примеры.',
 'generalization-any':'Подберём решение для любой ситуации.',
 'vague-science-appeal':'Исследования показали, что стекло прочнее.',
 'vague-quantity':'Мы сделали большое количество проектов.',
 'vague-soon':'Пришлём смету в ближайшее время.',
 'adjective-hype':'Получился впечатляющий результат.',
 'modality-softener':'Стало немножко теплее.',
 'modality-promise':'Вы научитесь выбирать стекло.',
 'filler-start':'Кстати, перегородка уже стоит.',
 'filler-phrases':'Дальше пятое-десятое.',
 'pronoun-ours':'Наши клиенты довольны.',
 'euphemism-soft':'Сроки сорвались из-за форс-мажорных обстоятельств.',
 'preachy-refusal':'Я не работаю с теми, кто торгуется.',
 'self-praise':'Мы не новички в этом деле.',
 'mistake-spelling':'Вообщем, мы опоздали из за дождя.',
 'mistake-po-case':'Позвоните по приезду на объект.',
 'mistake-soglasno':'Работы идут согласно графика.',
 'mistake-oplata':'Заказчик оплатил за монтаж вперёд.',
 'mistake-oboih':'Договор подписали представители обоих сторон.',
 'mistake-context':'Монтаж займёт два дня в течении недели.',
 'mistake-chtoby':'Но что бы рассказать о себе, нужен сайт.',
 'mistake-takzhe':'Безопасность, а так же стабильность.',
 'mistake-po-hyphen':'Появились по настоящему ценные инструменты.',
 'colloquial-forms':'Мастер ложит плитку в ихней ванной.',
 'ui-are-you-sure':'Вы уверены, что хотите удалить письмо?',
 'ui-ok':'ОК',
 'ui-error-vague':'Что-то пошло не так. Попробуйте позже.',
 'ui-field-command':'Введите номер телефона',
 'ui-link-words':'Чтобы скачать прайс, кликните сюда.',
 'ui-more-link':'Подробнее →',
};
const NEUTRAL='Мы поставили перегородки в офисе на третьем этаже. Заказчик принял работу в пятницу.';
const ids=new Set(RULES.map(r=>r.id));
const run=text=>checkStyle([{text,kind:'p'}]);

test('rule count is within limits',()=>{assert.ok(RULES.length>=30&&RULES.length<=100,String(RULES.length));});
test('rule ids are unique kebab-case',()=>{
 assert.equal(ids.size,RULES.length);
 for(const r of RULES)assert.match(r.id,/^[a-z]+(-[a-z]+)*$/,r.id);
});
test('rules have known category, short message and fix, no straight quotes',()=>{
 for(const r of RULES){
  assert.ok(CATEGORIES[r.category],r.id+' category');
  for(const k of ['message','fix']){assert.equal(typeof r[k],'string',r.id+' '+k);assert.ok(r[k].length>5&&r[k].length<200,r.id+' '+k+' length');assert.ok(!/"/.test(r[k]),r.id+' '+k+' quotes');}
  assert.ok(Array.isArray(r.words)&&r.words.length>0||Array.isArray(r.pairs)&&r.pairs.length>0||typeof r.pattern==='string',r.id+' words');
  // A swap is put into the text, a hint is only shown.
  for(const v of Object.values(r.swap||{}))assert.ok(!/[«»"]/.test(v),r.id+' quotes in '+v);
  for(const v of Object.values(r.hints||{}))assert.ok(!/"/.test(v),r.id+' quotes in '+v);
  for(const w of r.words||[]){assert.equal(w,w.trim(),r.id+' '+w);assert.ok(!/\*./.test(w.replace(/\*(?=\s|$)/g,'')),r.id+' star not at word end: '+w);}
 }
});
test('every rule has a sample and no sample is orphaned',()=>{
 for(const r of RULES)assert.ok(SAMPLES[r.id],'no sample for '+r.id);
 for(const id of Object.keys(SAMPLES))assert.ok(ids.has(id),'unknown rule '+id);
});
for(const [id,text] of Object.entries(SAMPLES)){
 test('rule '+id+' fires',()=>{
  const hit=run(text).filter(i=>i.id===id);
  assert.ok(hit.length>0,'did not fire on: '+text);
 });
}
test('start-only rules do not fire in the middle of a sentence',()=>{
 for(const r of RULES.filter(r=>r.start)){
  const w=r.words[0];
  const mid=run('Мы сказали, что '+w+' ничего не значит.').filter(i=>i.id===r.id);
  assert.equal(mid.length,0,r.id+' fired mid-sentence on '+w);
 }
});
test('neutral paragraph gets no hints from RULES',()=>{
 const hits=run(NEUTRAL).filter(i=>ids.has(i.id));
 assert.deepEqual(hits.map(i=>i.id),[]);
});
test('wide stems do not hit unrelated words',()=>{
 const text='Можжевельник растёт у стены. Мастерская на втором этаже. Данные таблицы проверены. Он поставил стекло в раму.';
 assert.deepEqual(run(text).filter(i=>ids.has(i.id)).map(i=>i.id),[]);
});
// Typography and doubled words: [id, text with a hit, text without one].
const TYPO={
 'typo-double-space':['Стекло  в раме.','Стекло в раме.'],
 'typo-space-before':['Двери , окна (стекло ) и « рамы ».','Двери, окна (стекло) и «рамы». Счёт 3 : 1. Ну и :) ;-) ;P Читать далее »'],
 'typo-space-after':['Двери,окна;стены.','Цена 3,5 тысячи; двери, окна. Ну ладно ;D а потом. Адрес https://x.ru/a,b и &nbsp;слово.'],
 'typo-quotes':['Модель "Стандарт" готова.','Модель «Стандарт» и "OK".'],
 'typo-unpaired':['Двери (окна и «стены.','Пункты: а) двери, 1) окна, п. 2) рамы, 1.2) стекло (кромка) и «рамы» :) Ура :)) Грустно :( и :-( « Назад'],
 'typo-dash':['Москва - столица.','Москва — столица, слово-слово, 5–10 дней.'],
 'typo-repeat-punct':['Звоните!!! Что?? Да,, нет..','Что?! Ну?.. Ох!.. И так далее...'],
 'typo-initials':['И.И. Иванов, Петров П.П. и А.Пушкин пришли.','И. И. Иванов, США, т.е., Ф.И.О., до Н.Э.'],
 'typo-mixed-script':['Стеклo и cтекло.','Стекло, iPhone-ом, Wi-Fi.'],
 'word-double':['Мы в в офисе.','Да да, нет нет, вот вот, еле-еле. Я думаю, что что-то не так, и как как-то.'],
};
for(const [id,[bad,good]] of Object.entries(TYPO)){
 test(id+' fires and stays quiet on correct text',()=>{
  assert.ok(BUILTIN[id],'no BUILTIN '+id);
  assert.ok(run(bad).some(i=>i.id===id),'did not fire on: '+bad);
  assert.deepEqual(run(good).filter(i=>i.id===id).map(i=>good.slice(i.start,i.end)),[]);
 });
}
test('typography ignores spaces left by Markdown markup and joined lines',()=>{
 const md='Строка с переносом  \nи код `x` здесь,\n   и отступ.\n\nА тут  два пробела.';
 const blocks=sourceBlocks(md),hits=mergeIssues(blocks,{local:checkStyle(blocks)}).filter(i=>i.id.startsWith('typo-'));
 assert.deepEqual(hits.map(i=>md.slice(i.start,i.end)),['  ']);
 assert.equal(hits[0].start,md.indexOf('тут')+3);
 assert.deepEqual(checkStyle(textBlocks('первая строка\n- вторая строка')).filter(i=>i.id.startsWith('typo-')),[]);
});
test('links with brackets in the address leave no stray bracket',()=>{
 const md='Смотрите [статью](https://ru.wikipedia.org/wiki/A_(b)) и ![схему](a_(1).png) ниже.';
 const blocks=sourceBlocks(md);
 assert.deepEqual(checkStyle(blocks).filter(i=>i.id==='typo-unpaired'),[]);
});
test('a word left between removed HTML tags is not a doubled word',()=>{
 const blocks=sourceBlocks('Слово <br> слово.');
 assert.deepEqual(checkStyle(blocks).filter(i=>i.id==='word-double'),[]);
});

test('long words and many hints stay fast',()=>{
 for(const bad of ['а'.repeat(20000),'й'.repeat(20000),'а,'.repeat(50000),'во-первых '.repeat(10000),'- а\n'.repeat(20000)]){
  const t=performance.now();checkStyle(textBlocks(bad));assert.ok(performance.now()-t<3000,JSON.stringify(bad.slice(0,6))+' took too long');
 }
 const mixed=checkStyle(textBlocks('Слово тeкст и site/тeкст.')).filter(it=>it.id==='typo-mixed-script');
 assert.deepEqual(mixed.map(it=>[it.start,it.end]),[[6,11]]);
});

test('a foreign word gets its own replacement',()=>{
 const fix=w=>checkStyle(textBlocks(w)).find(it=>it.id==='bureaucratese-latinisms')?.fix;
 assert.equal(fix('Релевантные ответы.'),'Заменить обычным словом: подходящий, нужный, уместный.');
 assert.equal(fix('Нерелевантные ответы.'),'Заменить обычным словом: неподходящий, лишний.');
});

test('a style hint offers replacements a click can insert, or only advice',()=>{
 const hit=(w,id)=>checkStyle(textBlocks(w)).find(it=>it.id===id);
 assert.deepEqual(hit('Релевантный ответ.','bureaucratese-latinisms').replace,['подходящий','нужный','уместный']);
 // Without a server a dictionary form is no drop-in for «релевантные»: only the server's form makes a button.
 assert.equal(hit('Релевантные ответы.','bureaucratese-latinisms').replace,undefined);
 assert.deepEqual(hit('Релевантные ответы.','bureaucratese-latinisms').variants,['подходящий','нужный','уместный']);
 assert.deepEqual(hit('Мы принимаем участие.','nominalization-support-verbs').replace,['участвуем']);
 assert.deepEqual(hit('Вообщем, да.','mistake-spelling').replace,['в общем']);
 const frame=hit('Работаем в рамках проекта.','bureaucratese-verbs');
 assert.equal(frame.replace,undefined);
 assert.equal(frame.fix,'Заменить предлогом: в, по, внутри.');
});

test('pleonasms keep the needed word as written, paronyms mark only the wrong word',()=>{
 const hit=(w,id)=>{const it=checkStyle(textBlocks(w)).find(it=>it.id===id);return it&&[w.slice(it.start,it.end),it.replace];};
 assert.deepEqual(hit('Купили памятные сувениры.','pleonasm-pairs'),['памятные сувениры',['сувениры']]);
 assert.deepEqual(hit('Он одел пальто.','paronyms'),['одел',undefined]);
 assert.deepEqual(hit('Одеть пальто.','paronyms'),['Одеть',['надеть']]);
 assert.equal(hit('Мама одела ребёнка.','paronyms'),undefined);
 assert.deepEqual(hit('Новая предвыборная компания.','paronyms'),['компания',['кампания']]);
});
test('typography hints offer the corrected characters',()=>{
 const fixes=w=>checkStyle(textBlocks(w)).filter(it=>it.id.startsWith('typo-')&&it.replace).map(it=>w.slice(it.start,it.end)+'→'+it.replace[0]);
 assert.deepEqual(fixes('Пн-пт 10:00-18:00, 8-12 мм.'),['Пн-пт→Пн–пт','10:00-18:00→10:00–18:00','8-12 мм→8–12 мм']);
 assert.deepEqual(fixes('Дом №5, 25-ый, м2, г.Москва, т.е.'),['№5→№ 5','-ый→-й','м2→м²','г.Москва→г. Москва','т.е.→т. е.']);
 assert.deepEqual(fixes('Дата 2020-10-12, тел. 8-800-555-35-35, версия 1.2.3, x86-64.'),[]);
});

test('mistakes found by context: что бы, а так же, по настоящему',()=>{
 const hits=text=>checkStyle(textBlocks(text)).filter(it=>it.category==='mistake').map(it=>[text.slice(it.start,it.end),...it.replace]);
 assert.deepEqual(hits('Но что бы рассказать о себе, нужен сайт.'),[['что бы','чтобы']]);
 assert.deepEqual(hits('Нам всем дали инструменты для того, что бы мы творили.'),[['что бы','чтобы']]);
 assert.deepEqual(hits('Вопросы безопасности самих сервисов и данных, а так же стабильности решают специально обученные этому люди.'),[['а так же','а также']]);
 assert.deepEqual(hits('Появились по настоящему ценные инструменты. По моему, это ошибка.'),[['по настоящему','по-настоящему'],['По моему','По-моему']]);
 for(const ok of ['Не знаю, что бы почитать.','Посоветуйте, что бы посмотреть.','Что бы почитать?','Что бы ни случилось, звони.','Что бы мать сказала?','Что бы дети сказали?','Что бы было, если бы.','Работает быстро, а так же надёжно, как раньше.','А так же, как и в прошлом году, мы приедем.','По моему мнению, это ошибка.','Мы переехали по новому адресу.','Клетки схожи по своему химическому составу.','По старому стилю.','Мы шли по новому шоссе.','Это по другому пути.','А так же можно сделать?','Он сделал это по своему же желанию.'])assert.deepEqual(hits(ok),[],ok);
});
test('line rules fire on a line of its own, not inside a sentence',()=>{
 const ui=text=>checkStyle(textBlocks(text)).filter(i=>i.id==='ui-field-command'||i.id==='ui-more-link').map(i=>[i.id,text.slice(i.start,i.end)]);
 assert.deepEqual(ui('Имя\nВведите номер телефона:\nПодробнее…'),[['ui-field-command','Введите номер телефона'],['ui-more-link','Подробнее']]);
 assert.deepEqual(ui('Пожалуйста, укажите город'),[['ui-field-command','Пожалуйста, укажите город']]);
 assert.deepEqual(ui('Введите пароль и нажмите кнопку входа. Подробнее расскажем на встрече.'),[]);
 assert.deepEqual(ui('Введите в поле адрес, на который мы пришлём счёт за установку'),[]);
 assert.deepEqual(ui('Мы расскажем подробнее'),[]);
});
test('Bureau typography: non-breaking spaces, digit groups, English quotes',()=>{
 const NB=' ',fixes=w=>checkStyle(textBlocks(w)).filter(it=>it.id.startsWith('typo-')&&it.replace).map(it=>[it.id,w.slice(it.start,it.end),it.replace[0]]);
 assert.deepEqual(fixes('Стоит 100 ₽, весит 5 кг.'),[['typo-nbsp-unit','100 ₽','100'+NB+'₽'],['typo-nbsp-unit','5 кг','5'+NB+'кг']]);
 assert.deepEqual(fixes('Выручка 1500000 и 2,300,000.'),[['typo-digits','1500000','1'+NB+'500'+NB+'000'],['typo-digits','2,300,000','2'+NB+'300'+NB+'000']]);
 assert.deepEqual(fixes('Стихи А. С. Пушкина.'),[['typo-nbsp-initials','А. С. Пушкина','А.'+NB+'С.'+NB+'Пушкина']]);
 assert.deepEqual(fixes('Он сказал “привет”. «Компания “Рога”»'),[['typo-quotes-en','“привет”','«привет»'],['typo-quotes-en','“Рога”','„Рога“']]);
 assert.deepEqual(fixes('ИНН 7701234567, артикул 123456, № 45678, тел. +7 916 1234567, год 1500, 12345,50, 8–12 мм.').map(f=>f[0]),[]);
});
test('«ё» only when asked',()=>{
 const yo=(w,o)=>checkStyle(textBlocks(w),o).filter(it=>it.id==='typo-yo').map(it=>it.replace[0]);
 assert.deepEqual(yo('Еще ее черный кот. Все ушли.'),[]);
 assert.deepEqual(yo('Еще ее черный кот. Все ушли.',{yo:true}),['Ещё','её','чёрный']);
});
test('context exclusions protect homonyms and technical terms without losing real hits',()=>{
 const idsOf=w=>checkStyle(textBlocks(w)).map(i=>i.id);
 assert.ok(idsOf('Мы продаём картины в рамках договора.').includes('bureaucratese-verbs'));
 assert.ok(!idsOf('Стекло и глухие панели в рамках со стойками.').includes('bureaucratese-verbs'));
 assert.ok(!idsOf('Картины в рамках из алюминия и для фото.').includes('bureaucratese-verbs'));
 assert.ok(idsOf('Комиссия рассмотрела на предмет соответствия все заявки.').includes('bureaucratese-verbs'));
 assert.ok(idsOf('Посмотрели на предмет соответствия требованиям.').includes('bureaucratese-verbs'));
 assert.ok(idsOf('Проверили товар на предмет бытовых дефектов.').includes('bureaucratese-verbs'));
 assert.ok(!idsOf('Наткнулся на предмет мебели.').includes('bureaucratese-verbs'));
 assert.ok(!idsOf('Наткнулся на предмет в темноте.').includes('bureaucratese-verbs'));
 assert.ok(!idsOf('Указал на предмет мебели.').includes('bureaucratese-verbs'));
 assert.ok(idsOf('Продуктовая коммуникация помогает проводить опросы.').includes('bureaucratese-latinisms'));
 assert.ok(idsOf('Коммуникация с клиентами на объекте важна.').includes('bureaucratese-latinisms'));
 assert.ok(idsOf('Коммуникация с клиентами помогает подводить итоги.').includes('bureaucratese-latinisms'));
 const commText='Коммуникация с клиентами важна при подведении итогов.';
 const commHits=checkStyle(textBlocks(commText)).filter(i=>i.id==='bureaucratese-latinisms').map(i=>commText.slice(i.start,i.end));
 assert.deepEqual(commHits,['Коммуникация']);
 assert.ok(idsOf('Коммуникация на стенде.').includes('bureaucratese-latinisms'));
 assert.ok(!idsOf('Проверяем пол и потолок, смотрим, где идут коммуникации.').includes('bureaucratese-latinisms'));
 assert.ok(idsOf('У него типа встреча.').includes('intro-oral'));
 assert.ok(!idsOf('Конструкция тяжёлого типа и перегородки модульного типа.').includes('intro-oral'));
});
test('connective-start ignores single occurrence and flags dense repeats',()=>{
 const conn=w=>checkStyle(textBlocks(w)).filter(i=>i.id==='connective-start');
 assert.equal(conn('Цена выросла. Поэтому мы сменили поставщика.').length,0);
 assert.equal(conn('Цена выросла. Поэтому мы сменили поставщика. Однако сроки всё равно сдвинулись.').length,2);
 const filler='Сталь пришла. '.repeat(21)+'Поэтому срок сдвинут. '.repeat(3);
 assert.equal(conn(filler).length,3);
 assert.equal(conn('Сталь пришла. '+filler).length,0);
});
test('thin-section skips card series, lists, tables, code and parent headings, keeps lone short section',()=>{
 const thin=md=>checkStyle(sourceBlocks(md)).filter(i=>i.id==='thin-section').map(i=>sourceBlocks(md)[i.block].text);
 assert.deepEqual(thin('# Главный\n\n## Этапы\n\n### Заявка\n\nПрисылаете план.\n\n### Замер\n\nПриезжаем на объект.\n\n### Монтаж\n\nСтавим перегородку.\n\n## Подходит\n\n- Для офиса\n- Для банка'),[]);
 assert.deepEqual(thin('## FAQ\n\n### Вопрос 1?\n\nКороткий ответ.\n\n### Вопрос 2?\n\n'+'Очень подробный ответ на второй вопрос для проверки серии подзаголовков третьего уровня в одном разделе. '.repeat(2)),[]);
 assert.deepEqual(thin('## Пример\n\nКороткое пояснение.\n\n```js\nconst x = 1;\n```\n\n## Цена\n\n| Объём | Цена |\n|---|---|\n| 10 | 100 |\n\n## Итог\n\nОбъём | Цена\n--- | ---\n10 | 100\n\n## Схема\n\n![Фото](a_(1).png)'),[]);
 assert.deepEqual(thin('## Цена\n\n| Объём | Цена |\n|---|---|\n| 10 | 100 |\n\n## Доставка\n\nВозим по Москве.'),['Доставка']);
 assert.deepEqual(thin('## Цена\n\nОбъём | Цена\n--- | ---\n10 | 100\n\n## Доставка\n\nВозим по Москве.'),['Доставка']);
 assert.deepEqual(thin('## Доставка\n\nВозим по Москве.\n\n# Вторая часть\n\n## Оплата\n\nВозим в срок.'),['Доставка','Оплата']);
 assert.deepEqual(thin('## Доставка\n\nВозим по Москве.\n\n## Оплата\n\n'+'Принимаем безналичные платежи от юридических лиц и индивидуальных предпринимателей, работаем с НДС и без НДС по договору поставки. '.repeat(2)),['Доставка']);
 assert.deepEqual(checkStyle([{kind:'h',text:'Короткий'},{kind:'p',text:'Мало.'}]).filter(i=>i.id==='thin-section').map(i=>i.block),[0]);
});
test('modality-need and modality-must skip lists and questions unless modalityInLists is set',()=>{
 const idsOf=(md,o)=>checkStyle(sourceBlocks(md),o).map(i=>i.id);
 assert.ok(!idsOf('- Нужно приложить план.\n- Дверь должна открываться наружу.\n\nНужно ли согласовать?!').some(id=>id==='modality-need'||id==='modality-must'));
 assert.ok(idsOf('## Вряд ли он должен платить').includes('modality-must'));
 const mix='## Нужно приложить план. Кто его подпишет?';
 const mixMod=checkStyle(sourceBlocks(mix)).filter(i=>i.id==='modality-need'||i.id==='modality-must');
 assert.deepEqual(mixMod.map(i=>sourceBlocks(mix)[i.block].text.slice(i.start,i.end)),['Нужно']);
 assert.ok(idsOf('- Нужно приложить план.',{modalityInLists:true}).includes('modality-need'));
 assert.ok(idsOf('Вход должен быть заметным и удобным.').includes('modality-must'));
 assert.ok(idsOf('Вход должен быть заметным и удобным.').includes('adjective-marketing'));
});
test('word-repeat uses stem endings instead of 5-char prefix',()=>{
 const rep=w=>checkStyle(textBlocks(w)).filter(i=>i.id==='word-repeat').map(i=>w.slice(i.start,i.end));
 assert.deepEqual(rep('Монтаж металлических конструкций и металлоконструкций на металлическом каркасе.'),[]);
 assert.deepEqual(rep('Опытные специалисты работают специальными инструментами для специалистов.'),[]);
 assert.deepEqual(rep('Грид-контейнер задаёт сетку, размер контейнера меняется, внутри контейнера стоят блоки.'),['контейнера']);
 assert.deepEqual(rep('Материал привезли. Для материала нужен паспорт. Материалы приняли.'),['Материалы']);
 assert.deepEqual(rep('Сначала система работала, потом работали датчики, но всё работало медленно.'),['работало']);
});
