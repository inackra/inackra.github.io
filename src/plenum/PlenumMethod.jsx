import React from 'react';
import {caseUrl} from '../routes';
import {getPlenumTasks} from './story';

const groups=t=>[
 [t('Противоречия','Contradictions'),[
  [t('105 из 106','105 of 106'),
   t('Споры, подложенные в тестовые проекты, 28 декабря. Автоматический счёт дал 103, ручная сверка 105. Из 41 ловушки не сработала ни одна.','Conflicts planted in test projects, 28 December. Automatic scoring gave 103, manual checking 105. None of the 41 traps was triggered.'),
   t('Подложенные споры проще настоящих. Набор уже использован для настройки.','Planted conflicts are easier than real ones. The set has already been used for tuning.')],
  [t('20 из 26','20 of 26'),
   t('Одиннадцать открытых проектов, где авторы сами исправляли противоречия. Поиск заморозили до того, как открыли ответы.','Eleven open projects whose authors had fixed the contradictions themselves. The search was frozen before the answers were opened.'),
   t('Автоматический счёт дал 17. Из 40 показанных споров верными были около 34. Эта версия поиска ещё не выложена в веб-версию. Цель 93–98% не достигнута.','Automatic scoring gave 17. About 34 of the 40 conflicts shown were correct. This version of the search is not in the web product yet. The 93–98% target has not been reached.')],
  [t('4 из 22 и 20 из 22','4 of 22 and 20 of 22'),
   t('Верные среди показанных: локальная модель 9B 23 декабря и облачная 26 декабря.','Correct among those shown: the local 9B model on 23 December and the cloud model on 26 December.'),
   t('Наборы проектов разные, прямым сравнением это считать нельзя.','The project sets differ, so this is not a direct comparison.')],
  [t('12 из 15','12 of 15'),
   t('Известные заранее споры в двух открытых справочниках. До второго прохода было 10.','Conflicts known in advance in two open handbooks. Before the second pass it was 10.'),
   t('Маленькая выборка.','A small sample.')],
  [t('9 и 7 из 9','9 and 7 of 9'),
   t('Чат Plenum и обычный Claude, 111 файлов, один вопрос, ключ записан заранее.','Plenum chat and plain Claude, 111 files, one question, answer key written in advance.'),
   t('Один запуск, не вслепую. Plenum работал на среднем усилии, Claude на низком. Чтение без вопроса показало 5 из 9, после этого поиск был переделан.','One run, not blind. Plenum ran at medium effort, Claude at low. Reading without a question surfaced 5 of 9; the search was reworked after that.')],
  ['−46%',
   t('Цена проверки 193 пар при отправке до четырёх пар в одном запросе.','Cost of checking 193 pairs when up to four pairs are sent in one request.'),
   t('Из 157 споров потерялись 3, зато нашлись 8 новых верных.','Of 157 conflicts, 3 were lost, while 8 new correct ones were found.')]
 ]],
 [t('Ответы и поиск','Answers and search'),[
  ['41 → 61 → 74%',
   t('10 вопросов по двум проектам, 27 ключевых пунктов, модель Qwen 3.5 9B, 17–22 декабря. Точность 91, 85 и 87–90%.','10 questions on two projects, 27 key points, the Qwen 3.5 9B model, 17–22 December. Precision was 91, 85 and 87–90%.'),
   t('Разброс между запусками около полутора пунктов. Версия для Mac. Сейчас главная модель облачная.','Runs vary by about one and a half key points. Mac version. The main model is now a cloud one.')],
  [t('8 → 35 из 41','8 → 35 of 41'),
   t('Нужный документ в первой пятёрке: слова против bge-m3. Вариант с переформулировками Claude тоже дал 35.','The right document in the top five: keywords against bge-m3. The variant with queries rephrased by Claude also gave 35.'),
   t('Версия для Mac. Вместе с самым трудным проектом было 22 и 50 из 56.','Mac version. With the hardest project included it was 22 and 50 of 56.')],
  [t('53 против 52 из 62','53 against 52 of 62'),
   t('Ключевые факты в ответах до и после нового вида чата, 12 вопросов.','Key facts in the answers before and after the chat redesign, 12 questions.'),
   t('Показывает, что стало не хуже, а не что стало лучше.','Shows that it did not get worse, not that it got better.')]
 ]],
 [t('Созвоны','Calls'),[
  [t('39 секунд','39 seconds'),
   t('Открытое совещание на 40 минут, модель Parakeet в Chrome на видеокарте моего Mac. На слабом компьютере дольше.','A public 40-minute meeting, the Parakeet model in Chrome on my Mac’s GPU. A weaker computer takes longer.'),
   t('7,9% слов отличаются от расшифровки в версии для Mac. Это разница двух текстов, а не доля ошибок.','7.9% of words differ from the Mac version’s transcript. That is the difference between two texts, not an error rate.')],
  [t('77% и 0 неверных','77% and 0 wrong'),
   t('70 пунктов эталона, составленного до запуска. Сверяли два независимых ИИ-читателя вслепую.','70 reference points written before the run. Two independent AI readers checked the results blind.'),
   t('Одно совещание, один запуск. Локальная модель читала запись частями, облачная целиком.','One meeting, one run. The local model read the transcript in parts, the cloud model read it whole.')]
 ]],
 [t('Работа продукта','Product operation'),[
  [t('65 и 4 доллара','$65 and $4'),
   t('65 долларов это расчёт на чтение всего проекта сильной моделью. Около 4 долларов это полезная часть первого платного чтения 81 главного файла.','$65 is the estimate for reading the whole project with a strong model. About $4 is the useful part of the first paid reading of the 81 main files.'),
   t('Объём чтения разный. В тот же день ещё 2,6 доллара ушло на ошибочный цикл, он исправлен.','The amount read differs. Another $2.6 went on a faulty loop the same day; it has been fixed.')],
  [t('22 → 5 секунд','22 → 5 seconds'),
   t('Полная карта 187 тысяч документов на копии проекта, 13 декабря.','The full map of 187 thousand documents on a copy of a project, 13 December.'),
   t('Версия для Mac.','Mac version.')],
  [t('8 → 0 и 1 997 → 37','8 → 0 and 1,997 → 37'),
   t('Самопроверка чтения на 27 моих проектах, 27 декабря.','A self-check of reading across 27 of my projects, 27 December.'),
   t('Из 37 оставшихся 33 исключены правилами самих проектов.','Of the 37 remaining, 33 are excluded by the projects’ own rules.')]
 ]]
];

export default function PlenumMethod({lang}){
 const t=(ru,en)=>lang==='en'?en:ru,page=getPlenumTasks(lang)[0];
 return <article className="plx plx-method" aria-labelledby="plenum-title">
  <div className="plx-x plx-split plx-intro">
   <h1 id="plenum-title" className="plx-h2">{page.title}</h1>
   <p className="plx-sub">{t('Каждая цифра кейса: на чём получена и чего она не доказывает. Верность находок в экзаменах вручную сверял ИИ-агент, независимой проверки людьми пока не было.','Every number in the case: what it was measured on and what it does not prove. An AI agent checked the findings of the tests by hand; there has been no independent human review yet.')}</p>
  </div>
  {groups(t).map(([title,rows])=><section className="plx-x plx-measured" key={title}><h2 className="plx-h3">{title}</h2>
   <table className="plx-meta"><thead className="plx-hidden"><tr><th scope="col">{t('Цифра','Number')}</th><th scope="col">{t('Как получена','How it was measured')}</th><th scope="col">{t('Границы','Limits')}</th></tr></thead><tbody>{rows.map(([value,how,limit])=><tr key={value}><th scope="row">{value}</th><td>{how}</td><td data-label={t('Границы','Limits')}>{limit}</td></tr>)}</tbody></table>
  </section>)}
  <section className="plx-w"><h2>{t('Почему облако, а не модель на ноутбуке','Why the cloud and not a model on a laptop')}</h2>
   <p>{t('Plenum начинался как программа для Mac с локальной моделью: ничего не покидает компьютер. Но на настоящих проектах локальная модель показывала слишком много ложных споров.','Plenum started as a Mac app with a local model: nothing left the computer. But on real projects the local model raised too many false conflicts.')}</p>
   <p>{t('Ложная тревога подрывает доверие ко всей карте, а доверие здесь и есть продукт. Поэтому 26 декабря я перевёл суждение на облачную модель, а 27 декабря перенёс продукт в веб. Приватность осталась в другом месте: файлы разбираются в браузере, проект хранится зашифрованным, найденные пароли и ключи вырезаются до отправки, а текст созвонов отправляется только по отдельному переключателю.','A false alarm undermines trust in the whole map, and here trust is the product. So on 26 December I moved judgement to a cloud model, and on 27 December I moved the product to the web. Privacy now lives elsewhere: files are parsed in the browser, the project is stored encrypted, detected passwords and keys are cut out before anything is sent, and call transcripts are sent only when a separate switch is on.')}</p>
   <p className="plx-more"><a className="pill" href={caseUrl('plenum',lang)}>{t('Назад к кейсу','Back to the case')}</a></p>
  </section>
 </article>;
}
