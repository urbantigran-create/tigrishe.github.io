import type { DNode } from './types';

export const DIALOGUE: Record<string, DNode> = {
  // ══════════ CHAPTER 1 ══════════
  ch1_open: {
    id: 'ch1_open',
    lines: [
      { who: 'narr', text: { ru: 'Десять минут до звонка. В рюкзаке — камера, которую я не включал две недели.', en: 'Ten minutes to the bell. In my bag — a camera I haven’t turned on in two weeks.' }, vo: 'c1_open_1' },
      { who: 'narr', text: { ru: 'Раньше я думал: фотография — это способ поймать момент. Теперь думаю: это способ в нём не участвовать.', en: 'I used to think photography was how you catch a moment. Now I think it’s how you avoid being in one.' }, emo: 'sad', vo: 'c1_open_2' },
      { who: 'mimi', text: { ru: 'Кай! Ты стоишь на входе уже минуту. Люди решили, что ты новый памятник.', en: 'Kai! You’ve been standing at the entrance for a whole minute. People think you’re the new statue.' }, emo: 'smile', vo: 'c1_open_3' },
      { who: 'kai', text: { ru: 'Я выбираю ракурс.', en: 'I’m choosing an angle.' }, emo: 'shy' },
      { who: 'mimi', text: { ru: 'Ракурс — это дверь?', en: 'Is the angle a door?' }, emo: 'laugh' },
    ],
    choices: [
      { text: { ru: 'Сказать честно: идеи кончились', en: 'Admit it: the ideas ran out' }, next: 'ch1_open_a', mimi: 6 },
      { text: { ru: 'Пошутить про архитектуру школы', en: 'Joke about the school architecture' }, next: 'ch1_open_b', mimi: 3 },
      { text: { ru: 'Пробормотать что-то про свет', en: 'Mumble something about the light' }, next: 'ch1_open_c', mimi: 1 },
    ],
  },
  ch1_open_a: {
    id: 'ch1_open_a',
    lines: [
      { who: 'kai', text: { ru: 'Честно? Идеи кончились. Я смотрю в видоискатель и вижу просто... предметы.', en: 'Honestly? The ideas ran out. I look through the viewfinder and see just... objects.' }, emo: 'sad' },
      { who: 'mimi', text: { ru: 'Наконец-то честно. Знаешь, что делают, когда идеи кончились? Идут туда, где шумно.', en: 'Finally, honesty. You know what people do when the ideas run out? They go where it’s loud.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Это худший совет в моей жизни.', en: 'That’s the worst advice of my life.' }, emo: 'smile' },
      { who: 'mimi', text: { ru: 'Это лучший совет в твоей жизни. Просто ты ещё не знаешь.', en: 'It’s the best advice of your life. You just don’t know it yet.' }, emo: 'smug' },
    ],
    next: null,
  },
  ch1_open_b: {
    id: 'ch1_open_b',
    lines: [
      { who: 'kai', text: { ru: 'Если встать под этим углом, школа выглядит как декорация к фильму про побег.', en: 'From this angle, the school looks like a set for a movie about escaping.' }, emo: 'smug' },
      { who: 'mimi', text: { ru: 'Побег отменяется. У нас выставка через две недели.', en: 'Escape is cancelled. We have an exhibition in two weeks.' }, emo: 'smile' },
    ],
    next: null,
  },
  ch1_open_c: {
    id: 'ch1_open_c',
    lines: [
      { who: 'kai', text: { ru: 'Свет сегодня... неправильный. Слишком ровный.', en: 'The light today is... wrong. Too even.' }, emo: 'neutral' },
      { who: 'mimi', text: { ru: 'Свет всегда правильный. Это мы неправильные. Идём.', en: 'The light is always right. We’re the wrong ones. Come on.' }, emo: 'laugh' },
    ],
    next: null,
  },

  ch1_notice: {
    id: 'ch1_notice',
    lines: [
      { who: 'mimi', text: { ru: 'Смотри. Весенний фестиваль, стенд, восемь кадров. Ты будешь снимать.', en: 'Look. Spring festival, one stand, eight photos. You’re shooting them.' }, vo: 'c1_notice_1' },
      { who: 'kai', text: { ru: 'Я? Я две недели ничего не снимал.', en: 'Me? I haven’t shot anything in two weeks.' }, emo: 'surprise' },
      { who: 'mimi', text: { ru: 'Значит, начнёшь с трёх. Не шедевров. Просто кадров. Двор, люди, свет — что угодно.', en: 'Then start with three. Not masterpieces. Just frames. The yard, people, light — anything.' }, emo: 'soft', vo: 'c1_notice_2' },
      { who: 'kai', text: { ru: 'А если получится плохо?', en: 'And if they come out bad?' }, emo: 'sad' },
      { who: 'mimi', text: { ru: 'Тогда будет плохо. Зато будет. Включай камеру, Кай.', en: 'Then they’ll be bad. But they’ll exist. Turn the camera on, Kai.' }, emo: 'smile', vo: 'c1_notice_3' },
    ],
    next: null,
  },

  ch1_ball: {
    id: 'ch1_ball',
    lines: [
      { who: 'narr', text: { ru: 'Мяч прилетает откуда-то с площадки и останавливается у моих ног. Как в кино. Только в кино за это отвечает сценарист.', en: 'A ball flies in from the court and stops at my feet. Like in a movie. Except in movies, a writer is responsible for this.' } },
      { who: 'chips', text: { ru: 'Прости! Это было не специально. Ну, почти.', en: 'Sorry! That wasn’t on purpose. Well. Almost.' }, emo: 'laugh', vo: 'c1_ball_1' },
      { who: 'chips', text: { ru: 'Ты же фотограф? Я видел, как ты снимал доску. Можно вопрос?', en: 'You’re the photographer, right? I saw you shooting the board. Can I ask something?' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'Почему камера висит у тебя на шее, а не лежит в рюкзаке? Ты как будто готов. Но не снимаешь.', en: 'Why is your camera around your neck instead of in your bag? You look ready. But you’re not shooting.' }, emo: 'neutral', vo: 'c1_ball_2' },
    ],
    choices: [
      { text: { ru: 'Вернуть мяч и уклониться от разговора', en: 'Return the ball and dodge the conversation' }, next: 'ch1_ball_a', chips: 2 },
      { text: { ru: 'Спросить, почему он так уверен в себе', en: 'Ask why he’s so confident' }, next: 'ch1_ball_b', chips: 6 },
      { text: { ru: 'Признаться, что боишься испортить кадр', en: 'Admit you’re afraid of ruining the shot' }, next: 'ch1_ball_c', chips: 8 },
    ],
  },
  ch1_ball_a: {
    id: 'ch1_ball_a',
    lines: [
      { who: 'kai', text: { ru: 'Держи. Мне пора.', en: 'Here. I should go.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Ладно. Только я всё равно побросаю. Может, попадёшь в кадр.', en: 'Okay. I’ll keep shooting anyway. Maybe you’ll catch me in a frame.' }, emo: 'smile' },
      { who: 'kai', text: { ru: '...Попаду.', en: '...I will.' }, emo: 'smile' },
    ],
    next: 'ch1_ball_end',
  },
  ch1_ball_b: {
    id: 'ch1_ball_b',
    lines: [
      { who: 'kai', text: { ru: 'Ты всегда так уверенно подходишь к незнакомым людям?', en: 'Do you always walk up to strangers this confidently?' }, emo: 'neutral' },
      { who: 'chips', text: { ru: 'Только к тем, кто стоит с камерой и делает вид, что не снимает. Такие обычно интересные.', en: 'Only to the ones holding a camera and pretending not to shoot. Those are usually interesting.' }, emo: 'smug', vo: 'c1_ball_3' },
      { who: 'kai', text: { ru: 'Это не ответ.', en: 'That’s not an answer.' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'Это был комплимент. Пойдём, проверим твою реакцию.', en: 'It was a compliment. Come on, let’s test your reflexes.' }, emo: 'laugh' },
    ],
    next: 'ch1_ball_end',
  },
  ch1_ball_c: {
    id: 'ch1_ball_c',
    lines: [
      { who: 'kai', text: { ru: 'Я боюсь испортить кадр. Пока не нажимаю — он всё ещё может быть идеальным.', en: 'I’m scared of ruining the shot. As long as I don’t press the button, it can still be perfect.' }, emo: 'sad', vo: 'c1_ball_4' },
      { who: 'chips', text: { ru: 'Ага. А пока не бросишь — промаха не будет. Знакомо.', en: 'Right. And as long as you don’t shoot, you can’t miss. I know the feeling.' }, emo: 'soft', vo: 'c1_ball_5' },
      { who: 'chips', text: { ru: 'Только мяч всё равно надо когда-то бросать.', en: 'But the ball has to be thrown eventually.' }, emo: 'smile' },
    ],
    next: 'ch1_ball_end',
  },
  ch1_ball_end: {
    id: 'ch1_ball_end',
    lines: [
      { who: 'chips', text: { ru: 'Я Чипс. Я с площадки. Пойдём, покажу тебе момент, который не позирует.', en: 'I’m Chips. From the court. Come on, I’ll show you a moment that doesn’t pose.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Я Кай. И я... пойду.', en: 'I’m Kai. And I’ll... come.' }, emo: 'shy' },
    ],
    next: null,
  },

  ch1_after: {
    id: 'ch1_after',
    lines: [
      { who: 'chips', text: { ru: 'У тебя неплохо выходит. Для человека, у которого в руках камера чаще, чем мяч.', en: 'Not bad. For someone who holds a camera more often than a ball.' }, emo: 'smile', vo: 'c1_after_1' },
      { who: 'kai', text: { ru: 'Я просто смотрел, как ты бросаешь.', en: 'I was just watching the way you shoot.' }, emo: 'soft' },
      { who: 'chips', text: { ru: 'Вот. Вот это и есть твой кадр. Не предмет — момент.', en: 'There. That’s your shot. Not the object — the moment.' }, emo: 'neutral', vo: 'c1_after_2' },
      { who: 'kai', text: { ru: 'Ты сейчас говоришь как преподаватель фотографии.', en: 'You sound like a photography teacher right now.' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'А я говорил, что у меня пятёрка по искусству? Нет? Ну вот.', en: 'Did I mention I get straight A’s in art? No? Well, now you know.' }, emo: 'laugh' },
      { who: 'narr', text: { ru: 'Я поднимаю камеру. В видоискателе — закатный свет, сетка, мяч и человек, который не знает, что его снимают.', en: 'I raise the camera. In the viewfinder: sunset light, the grid, a ball, and a person who doesn’t know he’s being photographed.' }, vo: 'c1_after_3' },
      { who: 'narr', text: { ru: 'Первый кадр за две недели. Не идеальный. Но мой.', en: 'The first shot in two weeks. Not perfect. But mine.' }, emo: 'soft', vo: 'c1_after_4' },
    ],
    next: null,
  },

  // ══════════ CHAPTER 2 ══════════
  ch2_hall: {
    id: 'ch2_hall',
    lines: [
      { who: 'van', text: { ru: 'Хан. Говорят, ты теперь фотографируешь спортсменов.', en: 'Han. Word is you photograph athletes now.' }, emo: 'smug', vo: 'c2_hall_1' },
      { who: 'kai', text: { ru: 'Я фотографирую всё.', en: 'I photograph everything.' }, emo: 'neutral' },
      { who: 'van', text: { ru: 'Выставка — это конкурс. А конкурс — не про дружбу. Попадёшь в список — не удивляйся.', en: 'The exhibition is a contest. And a contest isn’t about friendship. If you make the list, don’t be surprised.' }, emo: 'angry', vo: 'c2_hall_2' },
    ],
    choices: [
      { text: { ru: 'Спокойно ответить про свет, а не про имена', en: 'Answer calmly — about light, not names' }, next: 'ch2_hall_a', chips: 4 },
      { text: { ru: 'Ответить резко про неудачный ракурс', en: 'Snap back about his bad angles' }, next: 'ch2_hall_b', mimi: 2 },
      { text: { ru: 'Промолчать и уйти', en: 'Say nothing and walk away' }, next: 'ch2_hall_c', chips: 2 },
    ],
  },
  ch2_hall_a: {
    id: 'ch2_hall_a',
    lines: [
      { who: 'kai', text: { ru: 'Я не выбираю людей по именам. Только по свету.', en: 'I don’t choose people by name. Only by light.' }, emo: 'neutral' },
      { who: 'van', text: { ru: 'Красиво сказал. Запиши это на стенд.', en: 'Nicely said. Put that on the stand.' }, emo: 'smug' },
      { who: 'kai', text: { ru: 'Запишу. И сниму, как ты это читаешь.', en: 'I will. And I’ll photograph you reading it.' }, emo: 'smile' },
      { who: 'van', text: { ru: '...Ладно. Это было неплохо.', en: '...Fine. That wasn’t bad.' }, emo: 'smile' },
    ],
    next: null,
  },
  ch2_hall_b: {
    id: 'ch2_hall_b',
    lines: [
      { who: 'kai', text: { ru: 'А ты не боишься попасть на фото с неудачного ракурса?', en: 'Aren’t you afraid of ending up in a photo from a bad angle?' }, emo: 'smug' },
      { who: 'van', text: { ru: 'Я не бываю с неудачного ракурса, Хан.', en: 'I don’t have bad angles, Han.' }, emo: 'angry' },
      { who: 'kai', text: { ru: 'Это мы ещё посмотрим.', en: 'We’ll see about that.' }, emo: 'smile' },
    ],
    next: null,
  },
  ch2_hall_c: {
    id: 'ch2_hall_c',
    lines: [
      { who: 'narr', text: { ru: 'Я молчу. Иногда молчание — тоже выбор. Просто он плохо смотрится на выставке.', en: 'I stay quiet. Sometimes silence is a choice too. It just doesn’t look good on an exhibition wall.' }, emo: 'sad' },
      { who: 'van', text: { ru: 'Молчишь. Правильно.', en: 'Quiet. Good.' }, emo: 'smug' },
    ],
    next: null,
  },

  ch2_mimi: {
    id: 'ch2_mimi',
    lines: [
      { who: 'mimi', text: { ru: 'Ты выглядишь как человек, которого только что переехали дверью.', en: 'You look like someone who just got hit by a door.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Почти.', en: 'Almost.' }, emo: 'sad' },
      { who: 'mimi', text: { ru: 'Ван со всеми так. Он думает, что если громче — значит, прав.', en: 'Van is like that with everyone. He thinks louder means right.' }, emo: 'neutral' },
      { who: 'mimi', text: { ru: 'Стенд почти пустой. Мне нужно три кадра про школу. Не про спорт. Про жизнь.', en: 'The stand is nearly empty. I need three photos about this school. Not about sport. About life.' }, vo: 'c2_mimi_1' },
      { who: 'kai', text: { ru: 'Что это значит?', en: 'What does that mean?' }, emo: 'neutral' },
      { who: 'mimi', text: { ru: 'Это значит: иди и смотри. Кто-то смеётся, кто-то ждёт, кто-то красиво стоит на свету. Сними это.', en: 'It means: go and look. Someone’s laughing, someone’s waiting, someone looks beautiful in the light. Shoot that.' }, emo: 'soft', vo: 'c2_mimi_2' },
    ],
    next: null,
  },

  ch2_court: {
    id: 'ch2_court',
    lines: [
      { who: 'van', text: { ru: 'Раз уж ты здесь. Пять бросков. Кто больше — тот и на постере.', en: 'Since you’re here. Five shots. Whoever makes more gets the poster.' }, emo: 'smug' },
      { who: 'chips', text: { ru: 'Ван. Он не играет.', en: 'Van. He doesn’t play.' }, emo: 'angry' },
      { who: 'van', text: { ru: 'Он снимает. Значит, смотрит. Пусть проверит, так ли это просто.', en: 'He photographs. So he watches. Let him see if it’s that easy.' }, emo: 'neutral' },
      { who: 'chips', text: { ru: 'Кай. Только если ты сам хочешь.', en: 'Kai. Only if you want to.' }, emo: 'soft' },
    ],
    choices: [
      { text: { ru: 'Выйти на площадку', en: 'Step onto the court' }, next: 'ch2_court_a', chips: 5 },
      { text: { ru: 'Сказать, что снимешь это лучше', en: 'Say you’ll shoot it better than he plays it' }, next: 'ch2_court_b', chips: 3 },
      { text: { ru: 'Отказаться и снимать', en: 'Refuse and shoot instead' }, next: 'ch2_court_c', chips: 6 },
    ],
  },
  ch2_court_a: {
    id: 'ch2_court_a',
    lines: [
      { who: 'kai', text: { ru: 'Пять бросков. Но потом ты не будешь спорить, кто на постере.', en: 'Five shots. But afterwards you won’t argue about who’s on the poster.' }, emo: 'neutral' },
      { who: 'van', text: { ru: 'Посмотрим.', en: 'We’ll see.' }, emo: 'smug' },
      { who: 'chips', text: { ru: 'Кай. Держи локоть под мячом. И не думай — просто бросай.', en: 'Kai. Keep your elbow under the ball. And don’t think — just shoot.' }, emo: 'smile' },
    ],
    next: null,
  },
  ch2_court_b: {
    id: 'ch2_court_b',
    lines: [
      { who: 'kai', text: { ru: 'Я сниму это так, что ты сам попросишь меня на постер.', en: 'I’ll shoot this so well you’ll ask to be on the poster.' }, emo: 'smug' },
      { who: 'van', text: { ru: 'Смело. Бросай.', en: 'Bold. Shoot.' }, emo: 'smile' },
    ],
    next: null,
  },
  ch2_court_c: {
    id: 'ch2_court_c',
    lines: [
      { who: 'kai', text: { ru: 'Я лучше посмотрю.', en: 'I’d rather watch.' }, emo: 'neutral' },
      { who: 'van', text: { ru: 'Как всегда.', en: 'Of course.' }, emo: 'smug' },
      { who: 'chips', text: { ru: 'Ван. Хватит.', en: 'Van. Enough.' }, emo: 'angry' },
      { who: 'kai', text: { ru: 'Нет. Он прав. Я посмотрю — и сниму. Только это будет мой кадр, а не твой.', en: 'No. He’s right. I’ll watch — and shoot. But it’ll be my frame, not yours.' }, emo: 'neutral' },
    ],
    next: null,
  },

  ch2_after: {
    id: 'ch2_after',
    lines: [
      { who: 'van', text: { ru: 'Ладно. Ты не безнадёжен. Не говори никому, что я это сказал.', en: 'Fine. You’re not hopeless. Don’t tell anyone I said that.' }, emo: 'smile', vo: 'c2_after_1' },
      { who: 'chips', text: { ru: 'Я уже слышал.', en: 'Already heard it.' }, emo: 'laugh' },
      { who: 'van', text: { ru: 'Я в курсе, Джексон.', en: 'I’m aware, Jackson.' }, emo: 'angry' },
      { who: 'mimi', text: { ru: 'Стенд собран. Почти. Кай, выбери лучший кадр. Один.', en: 'The stand is ready. Almost. Kai, pick the best photo. One.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Один?', en: 'One?' }, emo: 'surprise' },
      { who: 'mimi', text: { ru: 'Один. Так всегда сложнее, чем восемь.', en: 'One. It’s always harder than eight.' }, emo: 'soft' },
    ],
    next: null,
  },

  // ══════════ CHAPTER 3 ══════════
  ch3_roof: {
    id: 'ch3_roof',
    lines: [
      { who: 'narr', text: { ru: 'Крыша. Закат. Чипс сидит на парапете так, будто это его личный балкон.', en: 'The rooftop. Sunset. Chips sits on the parapet like it’s his private balcony.' }, vo: 'c3_roof_1' },
      { who: 'chips', text: { ru: 'Ты пришёл. Я думал, ты будешь выбирать ракурс до ночи.', en: 'You came. I thought you’d be choosing an angle until nightfall.' }, emo: 'smile', vo: 'c3_roof_2' },
      { who: 'kai', text: { ru: 'Я выбрал.', en: 'I chose.' }, emo: 'soft' },
      { who: 'chips', text: { ru: 'И?', en: 'And?' }, emo: 'neutral' },
    ],
    choices: [
      { text: { ru: 'Показать снимок с закатом', en: 'Show him the sunset photo' }, next: 'ch3_roof_a', chips: 8 },
      { text: { ru: 'Сказать, что пока не готов', en: 'Say you’re not ready yet' }, next: 'ch3_roof_b', chips: 5 },
      { text: { ru: 'Спросить, зачем ему всё это', en: 'Ask why any of this matters to him' }, next: 'ch3_roof_c', chips: 6 },
    ],
  },
  ch3_roof_a: {
    id: 'ch3_roof_a',
    lines: [
      { who: 'chips', text: { ru: 'Это... я? Тут я выгляжу как человек, который что-то понял.', en: 'That’s... me? I look like someone who just figured something out.' }, emo: 'surprise', vo: 'c3_roof_3' },
      { who: 'kai', text: { ru: 'Ты тогда смеялся над своей же шуткой.', en: 'You were laughing at your own joke.' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'Значит, я гений. Слушай, Кай. Можно я скажу одну вещь?', en: 'Then I’m a genius. Hey, Kai. Can I say something?' }, emo: 'soft' },
    ],
    next: 'ch3_roof_talk',
  },
  ch3_roof_b: {
    id: 'ch3_roof_b',
    lines: [
      { who: 'chips', text: { ru: 'Не готов — это нормально. Я вот до сих пор не готов признать, что проиграл Вану в девятом классе.', en: 'Not ready is fine. I’m still not ready to admit I lost to Van in ninth grade.' }, emo: 'laugh' },
      { who: 'kai', text: { ru: 'Ты не проиграл.', en: 'You didn’t lose.' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'Вот сейчас ты сделал мне приятно. Опасно, знаешь.', en: 'Now you’ve made me feel nice. Dangerous, you know.' }, emo: 'shy' },
    ],
    next: 'ch3_roof_talk',
  },
  ch3_roof_c: {
    id: 'ch3_roof_c',
    lines: [
      { who: 'kai', text: { ru: 'Зачем тебе всё это? Площадка, выставка, я.', en: 'Why do you care about all this? The court, the exhibition, me.' }, emo: 'sad' },
      { who: 'chips', text: { ru: 'Потому что с тобой не надо быть звездой команды. Можно просто стоять и смотреть на закат.', en: 'Because with you I don’t have to be the team’s star. I can just stand here and watch the sunset.' }, emo: 'soft', vo: 'c3_roof_4' },
    ],
    next: 'ch3_roof_talk',
  },

  ch3_roof_talk: {
    id: 'ch3_roof_talk',
    lines: [
      { who: 'chips', text: { ru: 'Все думают, что мне легко. Длинные волосы, мяч, улыбка. А я иногда стою здесь и думаю: а если я перестану быть удобным?', en: 'Everyone thinks it’s easy for me. Long hair, the ball, the smile. Sometimes I stand up here and wonder: what if I stop being convenient?' }, emo: 'sad', vo: 'c3_talk_1' },
      { who: 'kai', text: { ru: 'И что тогда?', en: 'Then what?' }, emo: 'neutral' },
      { who: 'chips', text: { ru: 'Тогда, наверное, останусь я. Страшная штука, да?', en: 'Then I guess I’m what’s left. Scary, huh?' }, emo: 'smile', vo: 'c3_talk_2' },
      { who: 'kai', text: { ru: 'Очень.', en: 'Very.' }, emo: 'soft' },
      { who: 'chips', text: { ru: 'Ты поэтому не снимаешь? Боишься, что на фото будет не идеально?', en: 'Is that why you don’t shoot? Afraid the photo won’t be perfect?' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Боюсь, что на фото будет правда.', en: 'I’m afraid the photo will be true.' }, emo: 'sad', vo: 'c3_talk_3' },
      { who: 'chips', text: { ru: 'Кай. Правда — это лучший свет. Покажи мне её.', en: 'Kai. The truth is the best light. Show it to me.' }, emo: 'soft', vo: 'c3_talk_4' },
      { who: 'narr', text: { ru: 'Он смотрит на меня. И я впервые за три недели не думаю о композиции.', en: 'He looks at me. And for the first time in three weeks, I’m not thinking about composition.' }, vo: 'c3_talk_5' },
    ],
    next: null,
  },

  ch3_final: {
    id: 'ch3_final',
    lines: [
      { who: 'mimi', text: { ru: 'Стенд готов. Мне нужен твой лучший кадр, Кай. Один.', en: 'The stand is ready. I need your best photo, Kai. One.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Вот этот.', en: 'This one.' }, emo: 'soft' },
      { who: 'mimi', text: { ru: 'Ох. Это не про спорт.', en: 'Oh. This isn’t about sport.' }, emo: 'surprise', vo: 'c3_final_1' },
      { who: 'kai', text: { ru: 'Нет. Это про то, что остаётся после.', en: 'No. It’s about what stays after.' }, emo: 'soft' },
      { who: 'chips', text: { ru: 'Это я? Мне идёт закат.', en: 'That’s me? Sunset suits me.' }, emo: 'laugh' },
      { who: 'kai', text: { ru: 'Тебе идёт всё.', en: 'Everything suits you.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Так. Полегче. Меня теперь будут цитировать.', en: 'Okay. Easy. People are going to quote me now.' }, emo: 'shy' },
      { who: 'narr', text: { ru: 'Фестиваль открылся в пятницу. Восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.', en: 'The festival opened on Friday. Eight photos. The biggest one: Chips by the parapet, a second before he turned around.' }, vo: 'c3_final_2' },
      { who: 'narr', text: { ru: 'Я не знал, что будет дальше. Впервые это не пугало.', en: 'I didn’t know what would happen next. For the first time, that wasn’t scary.' }, emo: 'soft', vo: 'c3_final_3' },
    ],
    next: null,
  },

  // ══════════ CHAPTER 4 ══════════
  ch4_open: {
    id: 'ch4_open',
    lines: [
      { who: 'narr', text: { ru: 'Утро выставки. В папке восемь кадров, в кармане скотч. Руки холодные так, будто я несу не бумагу, а чужую тайну.', en: 'The morning of the exhibition. Eight prints in the folder, tape in my pocket. My hands are cold, as if I were carrying someone’s secret instead of paper.' } },
      { who: 'mimi', text: { ru: 'Ты опоздал на семь минут. Это рекорд: обычно ты опаздываешь на десять.', en: 'You’re seven minutes late. That’s a record — usually it’s ten.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Я шёл медленно, чтобы не помять.', en: 'I walked slowly so the prints wouldn’t crease.' }, emo: 'shy' },
      { who: 'mimi', text: { ru: 'Или чтобы отложить. Давай, вешаем.', en: 'Or to put it off. Come on, we’re hanging them.' }, emo: 'smug' },
      { who: 'dawn', text: { ru: 'Ставлю на то, что он повесит всё криво и будет делать вид, что так задумано.', en: 'My money’s on him hanging everything crooked and pretending it was intentional.' }, emo: 'laugh' },
    ],
    next: 'ch4_stand',
  },
  ch4_stand: {
    id: 'ch4_stand',
    lines: [
      { who: 'mimi', text: { ru: 'Восемь мест. Одно большое, по центру, остальные вокруг. Главный кадр выбираешь ты. Я не помогаю.', en: 'Eight spots. One big one in the middle, the rest around it. You choose the main frame. I’m not helping.' }, emo: 'soft' },
      { who: 'kai', text: { ru: 'Ты никогда не помогаешь. Ты потом говоришь «я же говорила».', en: 'You never help. You just say “told you so” afterwards.' }, emo: 'smile' },
      { who: 'mimi', text: { ru: 'Это тоже помощь. Просто позже.', en: 'That’s help too. Just later.' }, emo: 'smug' },
    ],
    choices: [
      { text: { ru: 'Поставить в центр Чипса у парапета', en: 'Put Chips by the parapet in the middle' }, next: 'ch4_stand_a', chips: 8, flag: 'ch4_big=chips' },
      { text: { ru: 'Пустую площадку в шесть утра', en: 'The empty court at six in the morning' }, next: 'ch4_stand_b', flag: 'ch4_big=court' },
      { text: { ru: 'Дверь школы, из которой все выходят', en: 'The school door everyone comes out of' }, next: 'ch4_stand_c', flag: 'ch4_big=door' },
    ],
  },
  ch4_stand_a: {
    id: 'ch4_stand_a',
    lines: [
      { who: 'dawn', text: { ru: 'О. Так ты всё-таки смелый.', en: 'Oh. So you’re brave after all.' }, emo: 'smug' },
      { who: 'mimi', text: { ru: 'Это не смелость. Это он наконец перестал прятаться за горизонтом.', en: 'That’s not bravery. That’s him finally stopping hiding behind the horizon.' }, emo: 'soft' },
      { who: 'kai', text: { ru: 'Он ещё не видел.', en: 'He hasn’t seen it yet.' }, emo: 'shy' },
      { who: 'mimi', text: { ru: 'Увидит.', en: 'He will.' }, emo: 'smile' },
    ],
    next: 'ch4_hang',
  },
  ch4_stand_b: {
    id: 'ch4_stand_b',
    lines: [
      { who: 'dawn', text: { ru: 'Площадка без людей. Смело. Или грустно. Я ещё не решила.', en: 'A court with no people on it. Bold. Or sad. I haven’t decided.' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Там был свет и тишина. Мне этого хватило.', en: 'There was light and quiet. That was enough for me.' }, emo: 'neutral' },
      { who: 'mimi', text: { ru: 'Хорошо. Только помни: на выставку придут люди, а не тишина.', en: 'Fine. Just remember: people are coming to the exhibition, not quiet.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Тогда пусть будет тишина, в которую они зайдут.', en: 'Then let it be the quiet they walk into.' }, emo: 'smug' },
    ],
    next: 'ch4_hang',
  },
  ch4_stand_c: {
    id: 'ch4_stand_c',
    lines: [
      { who: 'dawn', text: { ru: 'Все выходят из одной двери. Как в жизни.', en: 'Everyone comes out of one door. Just like life.' }, emo: 'smug' },
      { who: 'mimi', text: { ru: 'Это сработает. Но скучновато. Держи вторую мысль наготове.', en: 'It’ll work. But it’s a bit safe. Keep a second thought ready.' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'У меня всегда наготове вторая мысль. Просто она хуже первой.', en: 'I always have a second thought ready. It’s just worse than the first.' }, emo: 'laugh' },
    ],
    next: 'ch4_hang',
  },
  ch4_hang: {
    id: 'ch4_hang',
    lines: [
      { who: 'narr', text: { ru: 'Скотч липнет к пальцам. Семь маленьких кадров встают вокруг большого, как люди, которые ждут, когда кто-то заговорит первым.', en: 'The tape sticks to my fingers. Seven small frames take their places around the big one, like people waiting for someone to speak first.' } },
      { who: 'mimi', text: { ru: 'Криво. Но не так криво, как я думала.', en: 'Crooked. But not as crooked as I expected.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Это композиция.', en: 'It’s composition.' }, emo: 'smug' },
      { who: 'mimi', text: { ru: 'Это скотч. Но пусть будет композиция.', en: 'It’s tape. But let’s call it composition.' }, emo: 'laugh' },
    ],
    next: 'ch4_van',
  },
  ch4_van: {
    id: 'ch4_van',
    lines: [
      { who: 'van', text: { ru: 'Хан. Восемь кадров — и ни одного с командой. Ты вообще знаешь, что у нас есть команда?', en: 'Han. Eight frames and not one with the team. Do you even know we have a team?' }, emo: 'angry' },
      { who: 'kai', text: { ru: 'Ты на третьем слева. Бросаешь.', en: 'You’re third from the left. Shooting.' }, emo: 'neutral' },
      { who: 'van', text: { ru: '…Где?', en: '…Where?' }, emo: 'surprise' },
      { who: 'kai', text: { ru: 'Там, где ты в воздухе. Я снял, как ты бросаешь, а не как ты позируешь.', en: 'Where you’re in the air. I shot you shooting, not you posing.' }, emo: 'soft' },
      { who: 'van', text: { ru: 'Почему ты мне не сказал?', en: 'Why didn’t you tell me?' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Ты бы начал позировать.', en: 'You’d have started posing.' }, emo: 'smile' },
      { who: 'van', text: { ru: 'Ладно. Не позорь меня, фотограф.', en: 'Fine. Don’t embarrass me, photographer.' }, emo: 'smug' },
    ],
    next: 'ch4_chips',
  },
  ch4_chips: {
    id: 'ch4_chips',
    lines: [
      { who: 'chips', text: { ru: 'Мими сказала, что я на стене. В натуральную величину.', en: 'Mimi says I’m on the wall. Life-size.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Не в натуральную. Ты выше.', en: 'Not life-size. You’re taller.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Врун.', en: 'Liar.' }, emo: 'laugh' },
      { who: 'chips', text: { ru: 'Почему этот? Восемь кадров, а главный — я.', en: 'Why this one? Eight frames, and the main one is me.' }, emo: 'soft' },
    ],
    choices: [
      { text: { ru: '«Потому что там ты настоящий»', en: '“Because that’s the real you there”' }, chips: 10, next: 'ch4_chips_a' },
      { text: { ru: '«Потому что там хороший свет»', en: '“Because the light was good”' }, chips: 3, next: 'ch4_chips_b' },
      { text: { ru: '«Не знаю. Просто не смог выбрать другой»', en: '“I don’t know. I just couldn’t pick another”' }, chips: 7, next: 'ch4_chips_c' },
    ],
  },
  ch4_chips_a: {
    id: 'ch4_chips_a',
    lines: [
      { who: 'chips', text: { ru: 'Настоящий. Он даже не смотрит в камеру.', en: 'The real me. He isn’t even looking at the camera.' }, emo: 'soft' },
      { who: 'kai', text: { ru: 'Поэтому и настоящий.', en: 'That’s why he’s real.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Знаешь, что самое смешное? Я его помню. Это было за секунду до того, как я повернулся.', en: 'You know what’s funny? I remember it. It was a second before I turned around.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Значит, кадр всё-таки получился.', en: 'Then the shot worked after all.' }, emo: 'smile' },
    ],
    next: 'ch4_after',
  },
  ch4_chips_b: {
    id: 'ch4_chips_b',
    lines: [
      { who: 'chips', text: { ru: 'Свет. Ну конечно.', en: 'The light. Of course.' }, emo: 'laugh' },
      { who: 'chips', text: { ru: 'Я иногда думаю, что ты видишь людей только через объектив.', en: 'Sometimes I think you only see people through a lens.' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Я вижу их лучше через объектив.', en: 'I see them better through a lens.' }, emo: 'sad' },
      { who: 'chips', text: { ru: 'Тогда однажды попробуй без. Я не кусаюсь.', en: 'Then try without one sometime. I don’t bite.' }, emo: 'soft' },
    ],
    next: 'ch4_after',
  },
  ch4_chips_c: {
    id: 'ch4_chips_c',
    lines: [
      { who: 'chips', text: { ru: 'Не смог выбрать другой. Это, знаешь, лучше, чем «хороший свет».', en: 'Couldn’t pick another. You know, that’s better than “good light.”' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Я не умею говорить красиво.', en: 'I’m not good at saying things nicely.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Ты умеешь говорить честно. Красиво — переоценено.', en: 'You’re good at saying things honestly. Nicely is overrated.' }, emo: 'soft' },
    ],
    next: 'ch4_after',
  },
  ch4_after: {
    id: 'ch4_after',
    lines: [
      { who: 'mimi', text: { ru: 'Двадцать минут до открытия. Кай, ты фотограф или где?', en: 'Twenty minutes to opening. Kai, are you a photographer or what?' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Где.', en: 'What.' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'Тогда иди снимай. Я подержу дверь.', en: 'Then go shoot. I’ll hold the door.' }, emo: 'laugh' },
      { who: 'narr', text: { ru: 'За дверью уже шумит школа. Я поднимаю камеру и впервые за три недели не ищу, куда спрятаться.', en: 'Behind the door the school is already loud. I raise the camera and, for the first time in three weeks, I’m not looking for somewhere to hide.' } },
    ],
    next: null,
  },

  // ══════════ SIDE QUESTS ══════════
  quest_chips_offer: {
    id: 'quest_chips_offer',
    lines: [
      { who: 'chips', text: { ru: 'У тебя камера умнее тебя. Дай ей отдохнуть — встань на площадку.', en: 'Your camera is smarter than you. Let it rest — get on the court.' }, emo: 'smug' },
      { who: 'kai', text: { ru: 'Я снимаю, а не играю.', en: 'I shoot. I don’t play.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Три попадания. Не подряд, я не зверь. Просто три.', en: 'Three baskets. Not in a row, I’m not a monster. Just three.' }, emo: 'smile' },
      { who: 'chips', text: { ru: 'И тогда я поверю, что ты не только смотреть умеешь.', en: 'And then I’ll believe you can do more than watch.' }, emo: 'soft' },
    ],
    next: null,
  },
  quest_chips_done: {
    id: 'quest_chips_done',
    lines: [
      { who: 'chips', text: { ru: 'Три. Ты правда бросил три.', en: 'Three. You actually made three.' }, emo: 'surprise' },
      { who: 'kai', text: { ru: 'Не спрашивай, сколько было попыток.', en: 'Don’t ask how many attempts.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Не буду. Мне нравится думать, что три.', en: 'I won’t. I like thinking it was three.' }, emo: 'laugh' },
    ],
    next: null,
  },
  quest_mimi_offer: {
    id: 'quest_mimi_offer',
    lines: [
      { who: 'mimi', text: { ru: 'Газете нужны два живых кадра. Не школа, не небо — что-то, что двигалось.', en: 'The paper needs two living frames. Not the school, not the sky — something that moved.' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Я не знаю, что в школе двигается.', en: 'I don’t know what moves in this school.' }, emo: 'sad' },
      { who: 'mimi', text: { ru: 'Люди, Кай. Люди двигаются. Сними двух.', en: 'People, Kai. People move. Shoot two.' }, emo: 'smile' },
    ],
    next: null,
  },
  quest_mimi_done: {
    id: 'quest_mimi_done',
    lines: [
      { who: 'mimi', text: { ru: 'Вот. Вот об этом я говорила два месяца.', en: 'There. That’s what I’ve been talking about for two months.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Там просто люди шли мимо.', en: 'People were just walking past.' }, emo: 'neutral' },
      { who: 'mimi', text: { ru: 'Люди всегда просто идут мимо. Пока кто-то не остановит их кадром.', en: 'People always just walk past. Until someone stops them with a frame.' }, emo: 'soft' },
    ],
    next: null,
  },
  quest_van_offer: {
    id: 'quest_van_offer',
    lines: [
      { who: 'van', text: { ru: 'Хан. Все кадры, где я есть, я стою. Это неправда про меня.', en: 'Han. Every frame I’m in, I’m standing still. That’s not true about me.' }, emo: 'angry' },
      { who: 'kai', text: { ru: 'Ты сам просил не снимать тебя в движении.', en: 'You asked me not to shoot you moving.' }, emo: 'neutral' },
      { who: 'van', text: { ru: 'Я передумал. Сними так, чтобы было видно, что я умею. Хорошо сними. Не хуже семидесяти.', en: 'I changed my mind. Shoot it so it shows what I can do. Shoot it well. Seventy or better.' }, emo: 'smug' },
    ],
    next: null,
  },
  quest_van_done: {
    id: 'quest_van_done',
    lines: [
      { who: 'van', text: { ru: 'Покажи.', en: 'Show me.' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Ты в воздухе. Мяч уже выше кольца.', en: 'You’re in the air. The ball is already above the rim.' }, emo: 'neutral' },
      { who: 'van', text: { ru: '…Ладно. Это я. Впервые похоже на меня.', en: '…Fine. That’s me. First time it looks like me.' }, emo: 'soft' },
    ],
    next: null,
  },
  quest_dawn_offer: {
    id: 'quest_dawn_offer',
    lines: [
      { who: 'dawn', text: { ru: 'Ван и Ноа что-то недоговаривают. Я чувствую это как сквозняк.', en: 'Van and Noah are holding something back. I feel it like a draft.' }, emo: 'smug' },
      { who: 'kai', text: { ru: 'И что мне сделать?', en: 'And what should I do?' }, emo: 'neutral' },
      { who: 'dawn', text: { ru: 'Поговори с обоими. Ты умеешь слушать, когда молчишь.', en: 'Talk to both of them. You’re good at listening when you’re quiet.' }, emo: 'smile' },
    ],
    next: null,
  },
  quest_dawn_done: {
    id: 'quest_dawn_done',
    lines: [
      { who: 'dawn', text: { ru: 'Ну?', en: 'Well?' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Ван боится, что после выпуска его забудут. Ноа боится, что не забудут.', en: 'Van is afraid people will forget him after graduation. Noah is afraid they won’t.' }, emo: 'neutral' },
      { who: 'dawn', text: { ru: '…Это хуже, чем я думала. Спасибо, что не соврал.', en: '…That’s worse than I thought. Thank you for not lying.' }, emo: 'sad' },
    ],
    next: null,
  },
  quest_noah_offer: {
    id: 'quest_noah_offer',
    lines: [
      { who: 'noah', text: { ru: 'Я оставил на крыше записку. Не для уборщицы.', en: 'I left a note on the roof. Not for the janitor.' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Почему не отдал сразу?', en: 'Why not just give it to me?' }, emo: 'surprise' },
      { who: 'noah', text: { ru: 'Потому что на крыше её читают иначе. Найди — поймёшь.', en: 'Because on the roof it reads differently. Find it — you’ll see.' }, emo: 'soft' },
    ],
    next: null,
  },
  quest_noah_done: {
    id: 'quest_noah_done',
    lines: [
      { who: 'noah', text: { ru: 'Нашёл?', en: 'Found it?' }, emo: 'neutral' },
      { who: 'kai', text: { ru: 'Нашёл. Ты прав: на крыше читается иначе.', en: 'Found it. You were right: on the roof it reads differently.' }, emo: 'soft' },
      { who: 'noah', text: { ru: 'Хорошо. Значит, не зря лазил.', en: 'Good. So climbing up there wasn’t for nothing.' }, emo: 'smile' },
    ],
    next: null,
  },

  // ══════════ FREE ROAM ══════════
  amb_chips: {
    id: 'amb_chips',
    lines: [
      { who: 'chips', text: { ru: 'Ты пришёл. Значит, день уже лучше.', en: 'You showed up. So the day is already better.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'Я просто мимо.', en: 'I was just passing by.' }, emo: 'shy' },
      { who: 'chips', text: { ru: 'Все так говорят. Никто не проходит мимо площадки случайно.', en: 'Everyone says that. Nobody passes a court by accident.' }, emo: 'smug' },
    ],
    next: null,
  },
  amb_mimi: {
    id: 'amb_mimi',
    lines: [
      { who: 'mimi', text: { ru: 'Камера заряжена? Плёнка не бесконечная, а идеи — тем более.', en: 'Camera charged? Film isn’t infinite, and neither are ideas.' }, emo: 'smile' },
      { who: 'kai', text: { ru: 'У меня цифровая.', en: 'Mine is digital.' }, emo: 'smile' },
      { who: 'mimi', text: { ru: 'Тем более.', en: 'Even more so.' }, emo: 'laugh' },
    ],
    next: null,
  },
  amb_van: {
    id: 'amb_van',
    lines: [
      { who: 'van', text: { ru: 'Хан. Ты не так плох. Не цитируй меня.', en: 'Han. You’re not that bad. Don’t quote me.' }, emo: 'smug' },
    ],
    next: null,
  },
  amb_noah: {
    id: 'amb_noah',
    lines: [
      { who: 'noah', text: { ru: 'Если Ван бурчит — значит, ему нравится. Это его способ говорить «спасибо».', en: 'If Van’s grumbling, he likes it. It’s his way of saying thank you.' }, emo: 'smile' },
    ],
    next: null,
  },
  amb_bon: {
    id: 'amb_bon',
    lines: [
      { who: 'bon', text: { ru: 'Ты друг Чипса? Он про тебя говорил. Плохо говорил. Шучу!', en: 'Are you Chips’ friend? He talked about you. Badly. Kidding!' }, emo: 'laugh' },
      { who: 'chips', text: { ru: 'Бон. Мы обсуждали твои оценки.', en: 'Bon. We discussed your grades.' }, emo: 'angry' },
      { who: 'bon', text: { ru: 'Видишь? Он всегда такой скучный.', en: 'See? He’s always this boring.' }, emo: 'smug' },
    ],
    next: null,
  },
  amb_kali: {
    id: 'amb_kali',
    lines: [
      { who: 'kali', text: { ru: 'Ты тот, из-за кого мой брат второй день улыбается в пустоту?', en: 'You’re the one my brother’s been smiling at nothing about for two days?' }, emo: 'smug' },
      { who: 'kali', text: { ru: 'Не переживай. Просто я старшая — у меня обязанность его смущать.', en: 'Relax. I’m the older sister — embarrassing him is my job.' }, emo: 'laugh' },
    ],
    next: null,
  },
  amb_msjackson: {
    id: 'amb_msjackson',
    lines: [
      { who: 'msjackson', text: { ru: 'Чипс, если друзья заходят — значит, всё правильно. Ешьте, а не сидите голодными.', en: 'Chips, if friends come over, that’s the right thing. Eat, don’t sit around hungry.' }, emo: 'smile' },
      { who: 'msjackson', text: { ru: 'И да, я знаю, что ты помыла посуду. Спасибо.', en: 'And yes, I know you washed the dishes. Thank you.' }, emo: 'soft' },
    ],
    next: null,
  },
  amb_maki: {
    id: 'amb_maki',
    lines: [
      { who: 'maki', text: { ru: 'Кай, у тебя на столе опять двести фотографий одного и того же человека.', en: 'Kai, there are two hundred photos of the same person on your desk again.' }, emo: 'smug' },
      { who: 'kai', text: { ru: 'Это композиционно важно.', en: 'It’s compositionally important.' }, emo: 'shy' },
      { who: 'maki', text: { ru: 'Конечно. Принеси мне одну — я повешу на холодильник.', en: 'Sure. Bring me one — I’ll put it on the fridge.' }, emo: 'soft' },
    ],
    next: null,
  },
  amb_coach: {
    id: 'amb_coach',
    lines: [
      { who: 'coach', text: { ru: 'Зал закрыт через час. Знаю, знаю — «ещё десять бросков».', en: 'Gym closes in an hour. I know, I know — “ten more shots”.' }, emo: 'smug' },
    ],
    next: null,
  },
  amb_student_a: {
    id: 'amb_student_a',
    lines: [
      { who: 'noah', text: { ru: 'Нет, поехать на крышу нельзя. На крыше уже полтора фестиваля.', en: 'No, we can’t add a trip to the roof. There are already one and a half festivals up there.' }, emo: 'sad' },
    ],
    next: null,
  },
  amb_student_b: {
    id: 'amb_student_b',
    lines: [
      { who: 'dawn', text: { ru: 'Газета выходит в пятницу. Сплетни принимаются в любое время.', en: 'The paper comes out Friday. Gossip is accepted at any time.' }, emo: 'smug' },
    ],
    next: null,
  },
  amb_student_c: {
    id: 'amb_student_c',
    lines: [
      { who: 'mimi', text: { ru: 'Фонтан? Лучший свет в городе в четыре часа. Бери камеру.', en: 'The fountain? Best light in town at four. Bring the camera.' }, emo: 'smile' },
    ],
    next: null,
  },
  amb_dawn: {
    id: 'amb_dawn',
    lines: [
      { who: 'dawn', text: { ru: 'А я говорила, что эта выставка изменит чью-то жизнь. Смотри, как вышло.', en: 'I said this exhibition would change someone’s life. Look how it turned out.' }, emo: 'smug' },
    ],
    next: null,
  },
};

export function getNode(id: string): DNode | null {
  return DIALOGUE[id] ?? null;
}
