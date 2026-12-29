import React,{useEffect,useRef,useState} from 'react';
import {taskUrl} from '../routes';
import PlenumMethod from './PlenumMethod';
import './plenum.css';

const media=name=>`/assets/plenum/${name}`;

// Plays only while visible. The visitor's own pause always wins over scrolling.
function Clip({name,poster=name,label,lang,paused}){
 const ref=useRef(null),held=useRef(false),[playing,setPlaying]=useState(false);
 useEffect(()=>{
  const video=ref.current;video.muted=true;
  if(paused){video.pause();return;}
  const observer=new IntersectionObserver(([entry])=>{if(held.current)return;if(entry.isIntersecting)video.play().catch(()=>{});else video.pause()},{threshold:.2});
  observer.observe(video);return()=>observer.disconnect();
 },[paused]);
 const toggle=()=>{const video=ref.current;held.current=!video.paused;if(video.paused)video.play().catch(()=>{});else video.pause()};
 const en=lang==='en';
 return <div className="plx-media"><video ref={ref} muted loop playsInline preload="none" width="1800" height="1012" poster={media(`${poster}.webp`)} aria-label={label} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}><source media="(max-width:700px)" src={media(`${name}-m.mp4`)} type="video/mp4"/><source src={media(`${name}.mp4`)} type="video/mp4"/></video>
  <button type="button" className="plx-play" aria-label={playing?(en?'Pause video':'Остановить видео'):(en?'Play video':'Включить видео')} onClick={toggle}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={playing?'M3 2h3.5v12H3zM9.5 2H13v12H9.5z':'M4 2l10 6-10 6z'}/></svg></button></div>;
}
const Img=({name,alt,w,h,...rest})=><img src={media(`${name}.webp`)} alt={alt} width={w} height={h} loading="lazy" decoding="async" draggable={false} {...rest}/>;
const Kpis=({items})=><dl className="plx-kpi">{items.map(([value,text,source])=><div key={value}><dt>{value}</dt><dd>{text}<small>{source}</small></dd></div>)}</dl>;
const Flow=({items})=><ol className="plx-x plx-flow">{items.map(([title,text])=><li key={title}><b>{title}</b>{text}</li>)}</ol>;
const Chapter=({title,children})=><div className="plx-x plx-split"><h2>{title}</h2><div>{children}</div></div>;
const Decision=({title,lead,children,before,after,className=''})=><div className="plx-x plx-decision"><div className="plx-split"><h3>{title}</h3><p><b>{lead}</b> {children}</p></div><div className={`plx-g2 ${className}`}>{before}{after}</div></div>;
const Side=({tag,date,children})=><figure><span className="plx-tag">{tag} <i>{date}</i></span>{children}</figure>;

export default function PlenumStory({lang='ru',paused=false,initialTask}){
 const t=(ru,en)=>lang==='en'?en:ru;
 if(initialTask==='method')return <PlenumMethod lang={lang}/>;
 const clip={lang,paused},was=t('Было','Before'),now=t('Стало','After');
 const chat=t('Обычный чат','Ordinary chat');
 const compare=[
  [t('Инициатива','Initiative'),t('Отвечает на заданный вопрос. Противоречие нужно сначала заподозрить','Answers the question it is asked. You have to suspect a contradiction first'),t('Сам приносит расхождения, о которых никто не спрашивал','Brings up mismatches nobody asked about')],
  [t('Память','Memory'),t('Вывод остаётся в переписке','The conclusion stays in the conversation'),t('Решение живёт в журнале с источником, датой и историей изменений','The decision lives in a journal with its source, date and history')],
  [t('Доверие','Trust'),t('Цитату проверяет читатель','The reader checks the quote'),t('Цитату проверяет код до того, как её увидит человек','Code checks the quote before a person sees it')],
  [t('Границы знания','Limits of knowledge'),t('По ответу не видно, что осталось непрочитанным','The answer does not show what was left unread'),t('Непрочитанное видно на карте и в процентах понимания','Unread material is visible on the map and in the understanding score')],
  [t('Команда','Team'),t('Каждый собирает контекст себе','Everyone gathers context for themselves'),t('Проект прочитан один раз, карта и решения общие','The project is read once; the map and decisions are shared')]
 ];
 const signs=[
  ['state1',t('Заброшенный дом','An abandoned house'),t('Не прочитан','Unread'),t('Файл есть, содержания Plenum ещё не знает.','The file is there, Plenum does not know its content yet.')],
  ['state2',t('Дом в лесах','A house in scaffolding'),t('Читается','Being read'),t('Модель работает с ним прямо сейчас.','The model is working on it right now.')],
  ['state3',t('Готовый дом','A finished house'),t('Понят','Understood'),t('Размер дома от объёма текста, цвет крыши от формата.','House size follows text length, roof colour follows the format.')],
  ['l-dispute',t('Лента, конусы и машина у дома','Tape, cones and a car by a house'),t('Спор','Conflict'),t('Улица перекрыта, пока человек не ответит.','The street is closed until a person answers.')],
  ['l-wire',t('Провода между столбами','Wires between poles'),t('Решение в силе','Decision in force'),t('К дому подведён ток: на него можно опираться.','The house has power: you can rely on it.')],
  ['l-station',t('Электростанция','A power station'),t('Станция решений','Decision station'),t('От неё провода расходятся ко всем действующим решениям.','Its wires run to every decision in force.')],
  ['l-factory',t('Завод с подписью «Сайт», 194','A factory labelled “Website”, 194'),t('Код','Code'),t('194 файла собраны в один завод с цехами внутри.','194 files gathered into one factory with workshops inside.')],
  ['l-git',t('Серая башня GitHub','A grey GitHub tower'),t('Источник не подключён','Source not connected'),t('Серая башня GitHub оживает после подключения.','The grey GitHub tower comes alive once connected.')],
  ['l-ring',t('Кольцо вокруг офиса','A ring around the office'),t('Понимание проекта','Project understanding'),t('Жёлтое понято, оранжевое под вопросом.','Yellow is understood, orange is in question.')]
 ];
 const code=t('Код','Code'),model=t('Модель','Model');
 const pipe=[
  ['',code,t('Карта и индекс','Map and index'),t('Папка разбирается без модели, найденные пароли и ключи вырезаются.','The folder is parsed without a model; detected passwords and keys are cut out.')],
  ['',code,t('Поиск','Search'),t('По словам и по смыслу. В локальной версии смысл ищет bge-m3.','By words and by meaning. In the local version bge-m3 searches by meaning.')],
  ['ai',model,t('Чтение','Reading'),t('Роль файла, решения, места, которые могут спорить.','The file’s role, decisions and passages that may conflict.')],
  ['ai',model,t('Второй взгляд','Second look'),t('Каждую пару перепроверяет более сильная модель.','A stronger model rechecks every pair.')],
  ['',code,t('Проверка','Verification'),t('Цитаты сверяются с файлом, пропущенное отмечается.','Quotes are matched against the file, gaps are marked.')],
  ['human',t('Человек','Person'),t('Решение','Decision'),t('Ответ попадает в журнал и общую карту.','The answer goes into the journal and the shared map.')]
 ];
 const bars=[['',t('До переработки','Before the rework'),41],['',t('Харнесс v4','Harness v4'),61],['on',t('Этап качества','Quality stage'),74],['ref',t('Облачный Claude, ориентир','Cloud Claude, reference'),96]];
 const houses=signs.slice(0,3);
 return <article className="plx" aria-labelledby="plenum-title">
  <div className="plx-x plx-intro">
   <p className="plx-eyebrow">{t('Кейс, 2026. Основатель и продуктовый дизайнер','Case study, 2026. Founder and product designer')}</p>
   <h1 id="plenum-title">Plenum.</h1>
   <div className="plx-split"><p className="plx-lead">{t('Рабочее пространство, которое само находит противоречия между документами и созвонами проекта и превращает ответ человека в общее решение.','A workspace that finds contradictions between a project’s documents and calls on its own, and turns a person’s answer into a shared decision.')}</p>
   <p className="plx-sub">{t('Папка становится живым городом, созвон становится задачами, а у каждого вывода есть дословная цитата из источника.','A folder becomes a living city, a call becomes tasks, and every finding carries a word-for-word quote from its source.')}</p></div>
  </div>
  <figure className="plx-x"><Clip {...clip} name="hero" label={t('Живой город Plenum: дома-файлы, дороги и провода вокруг офиса','The living city of Plenum: file houses, roads and wires around the office')}/><figcaption>{t('Интерфейс продукта. Проект «Кофейня у моста» создан для съёмки: 251 файл, из них 194 с кодом.','The product interface, shown in Russian. The project, a coffee shop by a bridge, was made up for filming: 251 files, 194 of them code.')}</figcaption></figure>
  <div className="plx-x"><Kpis items={[
   ['105 / 106',t('подложенных противоречий найдено, ни одного ложного на 41 ловушке','planted contradictions found, with no false alarms on 41 traps'),t('Тест, 28 декабря','Test, 28 December')],
   ['41 → 74%',t('полнота ответов у той же локальной модели после переработки харнесса','answer completeness of the same local model after the harness rework'),t('27 ключевых пунктов, 17–22 декабря','27 key points, 17–22 December')],
   ['8 → 35',t('из 41 вопроса, где нужный документ попал в первые пять, с поиском по смыслу','of 41 questions had the right document in the top five once search by meaning was added'),t('Замер поиска, 27 декабря','Search measurement, 27 December')],
   [t('39 с','39 s'),t('занимает расшифровка 40-минутного совещания прямо в браузере','to transcribe a 40-minute meeting right in the browser'),t('Мой Mac, 27 декабря','My Mac, 27 December')]
  ]}/></div>

  <section><Chapter title={t('Проблема не в поиске, а в расхождениях','The problem is not search but mismatch')}>
   <p>{t('Команда передоговорилась на созвоне, а план, тексты и бюджет остались прежними. Каждый файл по отдельности выглядит верным. Ошибка видна только между ними, и её никто не ищет, пока по старой версии не сделали работу.','The team agreed on something new in a call, while the plan, the copy and the budget stayed the same. Each file looks right on its own. The error is only visible between them, and nobody looks for it until work has been done from the old version.')}</p>
   <p>{t('84% из 219 специалистов называют устаревшие требования серьёзной проблемой, а у 74% процесс их вообще не учитывает. Почти в трети из 918 популярных проектов на GitHub документация ссылается на код, которого уже нет.','84% of 219 practitioners call obsolete requirements a serious problem, and for 74% the process does not account for them at all. In almost a third of 918 popular GitHub projects the documentation refers to code that no longer exists.')}</p>
   <span className="plx-source">{t('Источники: ','Sources: ')}<a href="http://gorschek.com/wp-content/uploads/2019/11/Obsolete-software-requirements.pdf" target="_blank" rel="noreferrer">{t('Wnuk и др., опрос','Wnuk et al., survey')}</a>, <a href="https://arxiv.org/html/2212.01479v1" target="_blank" rel="noreferrer">{t('анализ репозиториев GitHub','analysis of GitHub repositories')}</a></span>
  </Chapter></section>

  <section><Chapter title={t('Главное: Plenum приносит спор сам','The core: Plenum brings the conflict to you')}>
   <p>{t('Вопрос задавать не нужно. Во время чтения Plenum сопоставляет утверждения из разных файлов, проверяет каждую пару вторым проходом и показывает только то, что подтверждается цитатами с обеих сторон.','There is no need to ask. While reading, Plenum compares statements from different files, checks each pair in a second pass and shows only what is backed by quotes on both sides.')}</p>
   <p>{t('На карте перекрывается улица, на карточке остаётся один выбор. Модель показывает разницу, а решает всегда человек.','A street closes on the map, and the card leaves one choice. The model shows the difference; a person always decides.')}</p>
  </Chapter>
  <figure className="plx-x plx-gap"><Clip {...clip} name="dispute" label={t('Карточка спора: человек выбирает 10 апреля, лента исчезает','A conflict card: a person picks 10 April and the tape disappears')}/><figcaption>{t('План маркетинга говорит «3 марта», запись созвона говорит «10 апреля». Одно нажатие закрывает спор и открывает улицу.','The marketing plan says 3 March, the call transcript says 10 April. One press settles the conflict and opens the street.')}</figcaption></figure>
  <Flow items={[
   [t('Находит','Finds'),t('Сравнивает документы между собой, а новые файлы со всем, что прочитано раньше.','Compares documents with each other, and new files with everything read before.')],
   [t('Доказывает','Proves'),t('Код сверяет цитаты с файлом. Нет дословной строки, нет и спора.','Code matches quotes against the file. No word-for-word line, no conflict.')],
   [t('Спрашивает','Asks'),t('Две версии, источники и одна фраза о разнице. Если уверенности нет, вопрос звучит как «Это спор?»','Two versions, their sources and one sentence on the difference. When unsure, it asks “Is this a conflict?”')],
   [t('Запоминает','Remembers'),t('Ответ становится решением в силе. На него опираются журнал, карта и следующие ответы.','The answer becomes a decision in force. The journal, the map and later answers rely on it.')]
  ]}/></section>

  <section className="plx-x"><h2>{t('Чем это отличается от чата с ИИ','How this differs from an AI chat')}</h2>
   <table className="plx-gap"><thead><tr><td/><th scope="col">{chat}</th><th scope="col">Plenum</th></tr></thead><tbody>{compare.map(([title,a,b])=><tr key={title}><th scope="row">{title}</th><td data-label={chat}>{a}</td><td data-label="Plenum">{b}</td></tr>)}</tbody></table>
   <p className="plx-sub plx-verdict">{t('В прямом сравнении на открытом проекте из 111 файлов чат Plenum нашёл 9 из 9 главных расхождений, обычный Claude 7 из 9. Ложных не было у обоих.','In a direct comparison on an open project of 111 files, Plenum’s chat found 9 of 9 major mismatches and plain Claude found 7 of 9. Neither raised a false one.')}</p>
   <span className="plx-source">{t('Один запуск, судили не вслепую, у Claude был ниже уровень усилия. Мелких расхождений Claude нашёл больше.','One run, not judged blind, and Claude ran at a lower effort level. Claude found more of the minor mismatches.')}</span></section>

  <section><div className="plx-x"><h2>{t('От созвона до задачи','From call to task')}</h2></div>
   <div className="plx-x plx-split"><h3>{t('Расшифровка не покидает компьютер','Transcription stays on the computer')}</h3><div>
    <p>{t('Микрофон и вкладка записываются двумя дорожками, модель распознавания работает в браузере. Звук никуда не отправляется, а текст уходит в Claude, только если это включено для проекта.','The microphone and the tab are recorded as two tracks, and the speech model runs in the browser. Audio is never sent anywhere, and text goes to Claude only if that is switched on for the project.')}</p>
    <p>{t('Итоги раскладываются на решения, поручения и открытые вопросы. У каждого пункта стоит время реплики. Строка превращается в задачу, а цитата остаётся её источником.','The summary is sorted into decisions, assignments and open questions. Each item carries the time it was said. A line becomes a task, and the quote stays as its source.')}</p></div></div>
   <figure className="plx-x plx-gap"><Clip {...clip} name="call" label={t('Из созвона создаётся задача и попадает на доску','A task is created from a call and lands on the board')}/><figcaption>{t('Созвон, задача с цитатой и временем 02:05, доска. Формулировку пишет человек.','A call, a task with its quote and the 02:05 timestamp, the board. A person writes the wording.')}</figcaption></figure>
   <Flow items={[
    [t('77% полноты','77% complete'),t('Итогов против 49% у локальной модели. 70 пунктов одного открытого совещания.','Summaries, against 49% for the local model. 70 points from one public meeting.')],
    [t('0 выдуманных пунктов','0 invented points'),t('У локальной модели на той же записи было 6 неверных.','The local model had 6 wrong ones on the same recording.')],
    [t('12 из 16','12 of 16'),t('Исполнителей поручений названы верно, локальная модель назвала 4.','Assignees were named correctly; the local model got 4.')],
    [t('31 секунда','31 seconds'),t('На итоги всего совещания вместо 501.','To summarise the whole meeting instead of 501.')]
   ]}/></section>

  <section><Chapter title={t('Город показывает состояние, а не структуру','The city shows state, not structure')}><p>{t('Дерево папок отвечает на вопрос «где лежит». Мне нужен был ответ на вопрос «в каком это состоянии и куда смотреть». Поэтому каждый знак на карте означает ровно одну вещь, и ни один не служит украшением.','A folder tree answers “where is it”. I needed an answer to “what state is it in and where should I look”. So every sign on the map means exactly one thing, and none is decoration.')}</p></Chapter>
   <div className="plx-x plx-g3 plx-legend">{signs.map(([name,alt,title,text])=><figure key={name}><Img name={name} alt={alt} w="480" h="480"/><figcaption><b>{title}</b>{text}</figcaption></figure>)}</div>
   <div className="plx-x plx-g2 plx-panel"><figure><div className="plx-media plx-panel-shot"><Img name="panel" alt={t('Понимание проекта 79%, под вопросом 10%','Project understanding 79%, in question 10%')} w="486" h="374"/></div><figcaption>{t('То же кольцо в цифрах: что понято, что под вопросом, что изменилось.','The same ring in numbers: what is understood, what is in question, what has changed.')}</figcaption></figure><figure><div className="plx-media plx-43"><Img name="menu-c" alt={t('Меню вокруг дома','A menu around a house')} w="1080" h="720"/></div><figcaption>{t('Действия раскрываются у самого дома: спросить, перечитать, увидеть влияние.','Actions open right at the house: ask, reread, see the impact.')}</figcaption></figure></div>
   <figure className="plx-x plx-gap"><Clip {...clip} name="grow" poster="hero" label={t('Город вырастает из пустой земли','The city grows out of empty land')}/><figcaption>{t('Папка попадает в браузер, и карта строится без модели. Чтение на записи ускорено.','A folder lands in the browser and the map is built without a model. Reading is sped up in the recording.')}</figcaption></figure></section>

  <section><Chapter title={t('Журнал превращает находки в управление','The journal turns findings into control')}><p>{t('Главная отвечает на четыре вопроса: что ждёт решения, на что можно опираться, что сделано после созвонов и на какую сумму расходятся документы. В этом проекте два документа расходятся на 400 евро, и сумма стоит на первом экране.','The home screen answers four questions: what awaits a decision, what can be relied on, what has been done after calls, and how much money the documents disagree on. In this project two documents differ by €400, and the sum is on the first screen.')}</p><p>{t('Любой ответ можно отменить, а вся история проекта лежит рядом по дням.','Any answer can be undone, and the project’s full history sits alongside, day by day.')}</p></Chapter>
   <figure className="plx-x plx-gap"><Clip {...clip} name="journal" label={t('Журнал: главная, решения и история','The journal: home, decisions and history')}/><figcaption>{t('Главная, решения в силе и история проекта.','Home, decisions in force and project history.')}</figcaption></figure>
   <figure className="plx-x plx-gap"><div className="plx-media"><Img name="disputes" alt={t('Три карточки споров: регистрация, день открытия, бюджет рекламы','Three conflict cards: registration, opening day, advertising budget')} w="1620" h="1215"/></div><figcaption>{t('Все споры, которые ждут ответа. Ответить можно здесь или прямо на карте.','Every conflict awaiting an answer. You can answer here or right on the map.')}</figcaption></figure></section>

  <section className="plx-x"><h2>{t('Кому и какая польза','Who benefits, and how')}</h2><div className="plx-who">
   <article><h3>{t('Командам','Teams')}</h3><p>{t('Продукт, дизайн, разработка и маркетинг опираются на одни и те же решения. Расхождение видно до того, как по нему сделали работу.','Product, design, engineering and marketing rely on the same decisions. A mismatch is visible before anyone builds on it.')}</p><p>{t('Участников зовут по ссылке, доступ открывает владелец. Прочитанное один раз служит всем.','Members are invited by link and the owner grants access. What is read once serves everyone.')}</p></article>
   <article><h3>{t('Фрилансерам','Freelancers')}</h3><p>{t('Несколько клиентов, у каждого свои правки в звонках и файлах. Plenum хранит, о чём договорились, и показывает, где новая просьба спорит со старой.','Several clients, each with changes scattered across calls and files. Plenum keeps what was agreed and shows where a new request conflicts with an old one.')}</p><p>{t('К каждому решению приложена цитата, на которую можно сослаться в разговоре.','Every decision comes with a quote to point to in conversation.')}</p></article>
   <article><h3>{t('Фаундерам и лидам','Founders and leads')}</h3><p>{t('С одного экрана видно, что в проекте решено, что зависло и где документы расходятся в датах и деньгах.','One screen shows what is decided, what is stuck and where documents disagree on dates and money.')}</p><p>{t('Новый человек входит в проект через карту и журнал, а не через пересказ коллег.','A newcomer gets into the project through the map and the journal, not through colleagues’ retelling.')}</p></article>
  </div><span className="plx-source">{t('Это сценарии, под которые спроектирован продукт. Первая группа людей получит его после Нового года.','These are the scenarios the product is designed for. The first group of people will get it after New Year.')}</span></section>

  <section><Chapter title={t('Харнесс: почему этому можно верить','The harness: why it can be trusted')}><p>{t('Качество ИИ-продукта определяет не только модель, но и то, что её окружает. Я проектировал этот слой как часть UX: сколько ждать, что показывать во время работы, когда признаться, что прочитано не всё.','The quality of an AI product depends not only on the model but on what surrounds it. I designed this layer as part of the UX: how long to wait, what to show while working, when to admit that not everything has been read.')}</p><p>{t('Модель делает узкие шаги. Всё, что можно проверить, проверяет код.','The model takes narrow steps. Everything that can be checked is checked by code.')}</p></Chapter>
   <ol className="plx-x plx-pipe">{pipe.map(([kind,who,title,text])=><li className={kind||undefined} key={title}><span>{who}</span><b>{title}</b>{text}</li>)}</ol>
   <div className="plx-w plx-numbers"><h3>{t('Та же модель, другой харнесс','Same model, different harness')}</h3><p>{t('Полнота ответов на 10 вопросов. Модель всё время одна и та же, локальная Qwen 3.5 9B. Менялось только то, как ей подают текст и как проверяют ответ. Точность осталась около 90%.','Completeness of answers to 10 questions. The model stayed the same, a local Qwen 3.5 9B. Only the way it is fed text and the way its answers are checked changed. Precision stayed at about 90%.')}</p>
    <div className="plx-bars" role="img" aria-label={bars.map(([,name,value])=>`${name}: ${value}%`).join(', ')}>{bars.map(([kind,name,value])=><div className={kind||undefined} key={name}><span>{name}</span><span className="plx-track"><i style={{width:`${value}%`}}/></span><b>{value}%</b></div>)}</div>
    <h4>{t('Поиск по смыслу','Search by meaning')}</h4><p>{t('Поиск по словам приводил нужный документ в первую пятёрку в 8 случаях из 41. С bge-m3 таких случаев стало 35. Облачная версия получает те же 35 другим путём: Claude переформулирует запрос, это стоит полцента. Качество не привязано к одной модели.','Keyword search put the right document in the top five in 8 cases of 41. With bge-m3 it became 35. The cloud version reaches the same 35 another way: Claude rephrases the query, which costs half a cent. Quality is not tied to one model.')}</p>
    <h4>{t('Цена как часть дизайна','Cost as part of the design')}</h4><p>{t('Прочитать мой самый большой проект целиком стоило бы около 65 долларов по расчёту. Я сделал чтение порционным: сначала главное, остальное по запросу, цена стоит прямо на кнопке. Первое полезное чтение обошлось примерно в 4 доллара.','Reading my largest project in full would cost an estimated $65. I made reading incremental: the essentials first, the rest on request, with the price right on the button. The first useful reading came to about $4.')}</p></div></section>

  <section><div className="plx-x"><h2>{t('Ключевые решения','Key decisions')}</h2></div>
   <Decision title={t('Город вместо схемы из узлов','A city instead of a node diagram')} lead={t('Схема показывала связи, но не состояние.','The diagram showed links but not state.')}
    before={<Side tag={was} date={t('ноябрь','November')}><div className="plx-media plx-43 plx-black"><Img name="nodes" alt={t('Схема из узлов Team, Developers, Web App','A diagram of nodes: Team, Developers, Web App')} w="1080" h="810"/></div></Side>}
    after={<Side tag={now} date={t('декабрь','December')}><div className="plx-media plx-43"><Img name="hero" alt={t('Тот же смысл в виде города','The same idea as a city')} w="1800" h="1012" style={{objectPosition:'62% 50%'}}/></div></Side>}>{t('Я заменил граф метафорой, которую не нужно объяснять: целый дом, стройка, перекрытая улица. Цена решения: свой движок карты и отдельная работа над скоростью. Карта на 187 тысяч документов открывается за 5 секунд вместо 22.','I replaced the graph with a metaphor that needs no explaining: a finished house, a building site, a closed street. The price was a custom map engine and separate work on speed. A map of 187 thousand documents opens in 5 seconds instead of 22.')}</Decision>
   <Decision title={t('Убрал туман войны, который уже работал','Removed a fog of war that already worked')} lead={t('Эффектная идея не прошла проверку.','A striking idea failed the test.')}
    before={<Side tag={was} date={t('9 декабря, прототип','9 December, prototype')}><div className="plx-media plx-43"><Img name="fog" alt={t('Файлы, скрытые белым туманом','Files hidden by white fog')} w="1010" h="757" style={{objectPosition:'0 0'}}/></div></Side>}
    after={<Side tag={now} date={t('15 декабря','15 December')}><div className="plx-houses">{houses.map(([name,alt,title])=><div key={name}><Img name={name} alt={alt} w="310" h="310"/><small>{title}</small></div>)}</div></Side>}>{t('На настоящих проектах туман жил меньше минуты и повторял то, что уже говорили дома. Вместо отдельной механики остались три состояния одного объекта.','On real projects the fog lasted less than a minute and repeated what the houses already said. Instead of a separate mechanic, three states of one object remained.')}</Decision>
   <Decision className="plx-cards" title={t('Одно решение на карточку','One decision per card')} lead={t('Карточка спора требовала прочитать себя целиком.','The conflict card had to be read in full.')}
    before={<Side tag={was} date={t('15 декабря, макет','15 December, mockup')}><div className="plx-media plx-paper"><Img name="card-old" alt={t('Длинная карточка спора с двумя документами и пятью действиями','A long conflict card with two documents and five actions')} w="945" h="1410"/></div></Side>}
    after={<Side tag={now} date={t('28 декабря, в продукте','28 December, in the product')}><div className="plx-media plx-dark"><Img name="card-new" alt={t('Короткая карточка: 10 апреля или 3 марта','A short card: 10 April or 3 March')} w="572" h="744"/></div></Side>}>{t('Я убрал догадки модели и технический текст, а варианты ответа сделал кнопками. Действий на первом уровне стало меньше, подробности открываются по нажатию.','I removed the model’s guesses and technical text, and made the possible answers buttons. There are fewer actions at the first level; details open on demand.')}</Decision>
   <Decision className="plx-tall" title={t('Четыре слоя ответа вместо одиннадцати блоков','Four answer layers instead of eleven blocks')} lead={t('Служебные блоки прятали сам ответ.','Service blocks hid the answer itself.')}
    before={<Side tag={was} date={t('разбор старого чата','breakdown of the old chat')}><div className="plx-media plx-paper"><Img name="chat-old" alt={t('Старый ответ, блоки пронумерованы от 1 до 11','The old answer with its blocks numbered 1 to 11')} w="770" h="2415"/></div></Side>}
    after={<Side tag={now} date={t('15 декабря, макет','15 December, mockup')}><div className="plx-media plx-paper"><Img name="chat-new" alt={t('Новый ответ: прочитанное, ответ, дальнейшие действия','The new answer: what was read, the answer, next steps')} w="945" h="1430"/></div></Side>}>{t('Порядок теперь постоянный: что прочитано, ответ, следующий шаг и не больше одного предупреждения. Содержание не пострадало: 53 из 62 ключевых фактов против 52 до переделки.','The order is now constant: what was read, the answer, the next step and no more than one warning. The content did not suffer: 53 of 62 key facts, against 52 before the redesign.')}</Decision>
  </section>

  <section><Chapter title={t('Система, а не набор экранов','A system, not a set of screens')}><p>{t('Пиксели принадлежат городу, всё остальное говорит голосом Plenum: плоские блоки, общая типографика, один акцентный цвет для главного действия. Карта, журнал, чат и окна зданий собраны из одних компонентов в двух темах.','Pixels belong to the city; everything else speaks in Plenum’s voice: flat blocks, shared typography, one accent colour for the main action. The map, journal, chat and building windows are assembled from the same components in two themes.')}</p><p>{t('На телефоне открыто что-то одно, карточки выезжают снизу, а карта остаётся под ними.','On a phone one thing is open at a time: cards slide up from below and the map stays underneath.')}</p></Chapter>
   <div className="plx-x plx-g2 plx-gap"><figure><div className="plx-media"><Img name="day-close" alt={t('Город днём','The city by day')} w="1800" h="1012"/></div><figcaption>{t('День. Тени идут за настоящим временем.','Day. Shadows follow real time.')}</figcaption></figure><figure><div className="plx-media"><Img name="night-close" alt={t('Город ночью','The city at night')} w="1800" h="1012"/></div><figcaption>{t('Ночь. Окна горят там, где есть принятые решения.','Night. Windows are lit where decisions have been made.')}</figcaption></figure></div>
   <div className="plx-x plx-g3 plx-directions">{[
    ['dir1',t('Направление «Чертёж»','The “Blueprint” direction'),t('«Чертёж». Точно, но холодно.','“Blueprint”. Precise but cold.')],
    ['dir2',t('Направление «Игрушечный город»','The “Toy city” direction'),t('«Игрушечный город». Выбрано: состояние дома читается сразу.','“Toy city”. Chosen: a house’s state reads at once.')],
    ['dir3',t('Направление «Рельеф и свет»','The “Relief and light” direction'),t('«Рельеф и свет». Отсюда взято живое солнце.','“Relief and light”. The living sun came from here.')]
   ].map(([name,alt,text])=><figure key={name}><Img name={name} alt={alt} w="768" h="514"/><figcaption>{text}</figcaption></figure>)}</div>
   <div className="plx-w plx-phones" tabIndex={0} role="group" aria-label={t('Plenum на телефоне','Plenum on a phone')}>{[['phone1',t('Карта на телефоне','The map on a phone')],['phone2',t('Карточка спора на телефоне','A conflict card on a phone')],['phone3',t('Журнал на телефоне','The journal on a phone')]].map(([name,alt])=><figure key={name}><Img name={name} alt={alt} w="585" h="1266"/></figure>)}</div></section>

  <section className="plx-x"><div className="plx-split"><h2>{t('Метрики','Metrics')}</h2><p className="plx-sub">{t('Пользователей у веб-версии ещё нет. Поэтому здесь экзамены на чужих проектах, мои живые проверки и производство.','The web version has no users yet. So these are tests on other people’s projects, my own live checks and production.')}</p></div>
   <h4>{t('Противоречия','Contradictions')}</h4><Kpis items={[
    ['18 → 91%',t('показанных споров верны: 4 из 22 у локальной модели, 20 из 22 у облачной','of the conflicts shown are correct: 4 of 22 with the local model, 20 of 22 with the cloud one'),t('Разные наборы открытых проектов, 23 и 26 декабря','Different sets of open projects, 23 and 26 December')],
    ['20 / 26',t('настоящих расхождений найдено в 11 незнакомых проектах, моя цель 93%','real mismatches found in 11 unfamiliar projects; my target is 93%'),t('Экзамен новой версии, 29 декабря','Test of the new version, 29 December')],
    ['10 → 12',t('из 15 известных споров в двух справочниках после второго прохода','of 15 known conflicts in two handbooks after the second pass'),t('Тест, 28 декабря','Test, 28 December')],
    ['−46%',t('цены проверки споров, когда близкие пары идут одним запросом','off the cost of checking conflicts when related pairs share one request'),t('193 пары, 28 декабря','193 pairs, 28 December')]
   ]}/>
   <h4>{t('Продукт в моей работе','The product in my own work')}</h4><Kpis items={[
    [t('2 512','2,512'),t('файлов в проекте самого Plenum, на котором я проверяю продукт','files in Plenum’s own project, which I test the product on'),t('Живая проверка, 26–27 декабря','Live check, 26–27 December')],
    ['8 → 0',t('проектов со сломанным чтением после того, как Plenum научился чинить себя сам','projects with broken reading once Plenum learned to repair itself'),t('27 моих проектов, 27 декабря','27 of my projects, 27 December')],
    [t('1 997 → 37','1,997 → 37'),t('файлов, до которых чтение не доходило','files that reading never got to'),t('Те же 27 проектов','The same 27 projects')],
    [t('22 → 5 с','22 → 5 s'),t('до полной карты на 187 тысяч документов','to a full map of 187 thousand documents'),t('Версия для Mac, копия проекта','Mac version, a copy of a project')]
   ]}/>
   <h4>{t('Производство','Production')}</h4><Kpis items={[
    [t('1 384','1,384'),t('коммита за декабрь, код пишут ИИ-агенты под моим управлением','commits in December; AI agents write the code under my direction'),t('GitHub, 29 декабря','GitHub, 29 December')],
    ['23',t('версии веб-Plenum выложены за двое суток, у каждой есть путь назад','releases of web Plenum in two days, each with a way back'),t('Журнал выкладок, 28–29 декабря','Release log, 28–29 December')],
    [t('6 594','6,594'),t('автоматических теста','automated tests'),t('Веб-версия, 29 декабря','Web version, 29 December')],
    ['53',t('записанных архитектурных решения','recorded architecture decisions'),t('Репозиторий','Repository')]
   ]}/>
   <p className="plx-more"><a className="pill" href={taskUrl('plenum','method',lang)}>{t('Как измерено и где границы','How it was measured, and the limits')}</a></p></section>

  <section><Chapter title={t('Моя роль','My role')}>
   <p>{t('Я веду продукт целиком: позиционирование, сценарии, информационная архитектура, интерфейс, направление пиксель-арта, дизайн-система и критерии качества ИИ. Разработчиков в команде нет, код пишут Claude и Codex.','I run the whole product: positioning, scenarios, information architecture, interface, pixel art direction, design system and AI quality criteria. There are no engineers on the team; Claude and Codex write the code.')}</p>
   <p>{t('Агентами я управляю как командой: у каждого своя задача, граница и критерий приёмки, к 27 декабря таких задач был 131. Интерфейс сначала проходит живое демо. Ответы для экзамена записываются до запуска модели.','I manage the agents as a team: each has its own task, boundary and acceptance criterion, 131 such tasks by 27 December. Interfaces go through a live demo first. Test answers are written down before the model runs.')}</p>
   <p>{t('Дальше первая группа людей в январе. Буду смотреть не на регистрации, а на поступки: нашли ли неизвестный им спор, вернулись ли через неделю, пользуются ли решениями из журнала.','Next comes the first group of people in January. I will look at actions rather than sign-ups: whether they found a conflict they did not know about, came back after a week and use decisions from the journal.')}</p>
  </Chapter></section>
 </article>;
}
