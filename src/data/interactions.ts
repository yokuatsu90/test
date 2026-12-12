import { Language } from '../types/game';

export type InteractionReaction = 'shy' | 'happy' | 'flustered' | 'teasing';

export interface InteractionStageDef {
  stage: 1 | 2 | 3;
  minAffection: number;
  title: Record<Language, string>;
  moodDesc: Record<Language, string>;
  imagePath: string;
}

export interface InteractionZoneRect {
  x: number; // % from left (0-100)
  y: number; // % from top (0-100)
  w: number; // % width
  h: number; // % height
}

export interface InteractionZoneDef {
  id: string;
  label: Record<Language, string>;
  rects: InteractionZoneRect[];
  affectionGain: number;
  reaction: InteractionReaction;
  responses: Record<1 | 2 | 3, Record<Language, string[]>>;
}

export interface CharacterInteractionProfile {
  characterId: string;
  unlockLevel: number;
  introQuote: Record<1 | 2 | 3, Record<Language, string>>;
  giftQuotes: Record<Language, string[]>;
  stages: [InteractionStageDef, InteractionStageDef, InteractionStageDef];
  zones: InteractionZoneDef[];
}

export const INTERACTION_UNLOCK_LEVEL = 5;

export const INTERACTION_PROFILES: Record<string, CharacterInteractionProfile> = {
  yuki: {
    characterId: 'yuki',
    unlockLevel: INTERACTION_UNLOCK_LEVEL,
    introQuote: {
      1: {
        zh: '「主公終於只來找雪姬一人了嗎？今晚神社的雪景很美喔。」',
        en: '"Did you come to spend time with just me, Master? The snow at the shrine is lovely tonight."',
      },
      2: {
        zh: '「嗚……主公靠得這麼近，雪姬的心跳聲都要被聽見了……」',
        en: '"M-Master, standing this close… you’ll hear how fast my heart is beating…"',
      },
      3: {
        zh: '「已經不用再拘謹了喔……今晚，雪姬與九條尾巴全都屬於主公♡」',
        en: '"No need to hold back anymore… Tonight, Yuki and all nine tails belong solely to you."',
      },
    },
    giftQuotes: {
      zh: [
        '「哇！是熱呼呼的蜜糖狐狸糰子！主公果然最懂雪姬的喜好了♡」',
        '「謝謝主公的星輝點心～作為回禮，想摸摸看我的哪裡都可以喔？」',
      ],
      en: [
        '"Ooh, warm honey fox dango! You always know my favorite treats, Master!"',
        '"Thank you for the sweet gift! As thanks, you may pet me wherever you like…"',
      ],
    },
    stages: [
      {
        stage: 1,
        minAffection: 0,
        title: { zh: '階段一 · 神社初霽', en: 'Stage 1 · Snowy Shrine' },
        moodDesc: {
          zh: '端莊優雅的九尾雪狐，對指揮官懷抱信賴與淡淡的好奇。',
          en: 'Composed nine-tails snow fox greeting you gently beneath the shrine lantern.',
        },
        imagePath: '/src/assets/images/jp_char_yuki_1796942302226.jpg',
      },
      {
        stage: 2,
        minAffection: 30,
        title: { zh: '階段二 · 微醺羞赧', en: 'Stage 2 · Flustered Blush' },
        moodDesc: {
          zh: '和服領口悄然滑落香肩，雙頰泛起難以掩飾的緋紅。',
          en: 'Her kimono slips lightly off one shoulder as deep rosy warmth spreads across her cheeks.',
        },
        imagePath: '/src/assets/images/jp_yuki_int2_1797035385954.jpg',
      },
      {
        stage: 3,
        minAffection: 70,
        title: { zh: '階段三 · 狐火沉醉', en: 'Stage 3 · Devoted Warmth' },
        moodDesc: {
          zh: '鬆開藍紋腰帶、倚靠在雪白狐尾間，向最深愛的主公敞開心扉。',
          en: 'Kimono sash loosened amidst her plush tails, gazing up with complete devotion.',
        },
        imagePath: '/src/assets/images/jp_yuki_int3_1797035388369.jpg',
      },
    ],
    zones: [
      {
        id: 'ears',
        label: { zh: '雪白狐耳', en: 'Fox Ears' },
        rects: [{ x: 24, y: 4, w: 52, h: 22 }],
        affectionGain: 6,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「呀！耳、耳朵後面很敏感的……請主公輕一點揉喔。」',
              '「狐耳抖起來了對吧？因為主公的手心好溫暖嘛。」',
            ],
            en: [
              '"Kyaa! My ears are super sensitive… please stroke them gently, Master."',
              '"Did my ears twitch? It’s only because your palm feels so warm."',
            ],
          },
          2: {
            zh: [
              '「唔嗯……被這樣捏著狐耳根部，渾身力氣都要漏光了……」',
              '「不要只專攻同一邊啦……主公壞心眼……」',
            ],
            en: [
              '"Nngh… rubbing the base of my ears makes my knees go weak…"',
              '"Don’t tease just one ear like that… you’re so mean, Master…"',
            ],
          },
          3: {
            zh: [
              '「呼啊♡……再多摸摸雪姬的耳朵……只要是主公的話，怎麼揉都沒關係……」',
              '「耳朵已經變成只屬於主公的開關了呢……♡」',
            ],
            en: [
              '"Fwaah… keep petting my ears like that… if it’s you, I don’t mind at all…"',
              '"My ears have completely melted under your touch, Master…"',
            ],
          },
        },
      },
      {
        id: 'face',
        label: { zh: '柔嫩臉頰', en: 'Cheek & Gaze' },
        rects: [{ x: 35, y: 26, w: 30, h: 15 }],
        affectionGain: 5,
        reaction: 'happy',
        responses: {
          1: {
            zh: [
              '「主公的指尖涼涼的……雪姬幫您暖一暖吧？」',
              '「一直這樣盯著我看，我會害羞的喔。」',
            ],
            en: [
              '"Your fingertips feel cool… let Yuki warm them for you."',
              '"Staring into my eyes like that makes me bashful…"',
            ],
          },
          2: {
            zh: [
              '「臉頰燙得不得了對吧？都是主公害的啦……」',
              '「這、這麼近距離對視……心跳快到停不下來了……」',
            ],
            en: [
              '"My cheeks feel burning hot, don’t they? It’s all your fault…"',
              '"Looking at each other this close… my heart won’t stop racing…"',
            ],
          },
          3: {
            zh: [
              '「主公的雙眼裡現在只有雪姬嗎？我也一樣，眼裡全是主公喔♡」',
              '「再靠近一點也沒有關係……雪姬不會閉上眼睛的……」',
            ],
            en: [
              '"Is Yuki the only one reflected in your eyes right now? You’re all I see too."',
              '"You can come even closer… I won’t look away…"',
            ],
          },
        },
      },
      {
        id: 'chest',
        label: { zh: '和服領口', en: 'Collar & Chest' },
        rects: [{ x: 34, y: 42, w: 32, h: 18 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「哇呀！？主、主公，那邊是和服領口……太、太大膽了吧！」',
              '「這身和服本來就比較容易滑開，別趁機亂摸啦……！」',
            ],
            en: [
              '"W-waah?! Master, that’s my collar… isn’t that a bit too bold?!"',
              '"This kimono slips easily enough already—don’t take advantage of it!"',
            ],
          },
          2: {
            zh: [
              '「呀啊……！衣襟已經滑下來這麼多了，再碰的話真的要散開了啦……！」',
              '「主公的眼神好炙熱……雪姬的肌膚好像都要被點燃了……」',
            ],
            en: [
              '"Ah…! My collar’s already slipped so low—if you keep tugging, it’ll come undone!"',
              '"Your gaze is so intense… it feels like my skin is catching fire…"',
            ],
          },
          3: {
            zh: [
              '「呼……主公的手指好燙……連胸口的狐火都要融化了♡」',
              '「既然主公這麼喜歡……這件和服，幫我輕輕解開也行喔……♡」',
            ],
            en: [
              '"Hah… your fingers are so warm… even my foxfire is melting inside…"',
              '"If you adore it that much… you may gently untie the rest, Master…"',
            ],
          },
        },
      },
      {
        id: 'waist',
        label: { zh: '編織腰帶', en: 'Obi Sash' },
        rects: [{ x: 34, y: 60, w: 32, h: 14 }],
        affectionGain: 6,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「主公是在幫忙整理腰帶嗎？嗯……好像有點越纏越鬆了呢？」',
              '「輕輕摟著腰的感覺……讓人意外地很有安全感呢。」',
            ],
            en: [
              '"Are you straightening my obi sash? Hmm… seems you’re loosening it instead?"',
              '"Being held gently around the waist feels surprisingly comforting."',
            ],
          },
          2: {
            zh: [
              '「不行啦，那條冰藍繩結一拉就會鬆開……真的不能拉喔……！」',
              '「腰側好癢……主公的手指不要沿著腰線畫圈嘛……」',
            ],
            en: [
              '"Wait—if you pull that blue cord, the knot will come right undone…!"',
              '"My waist is ticklish… stop tracing circles along my side…"',
            ],
          },
          3: {
            zh: [
              '「腰帶已經被主公解得差不多了呢……接下來還想對雪姬做什麼嗎？」',
              '「被主公從腰間擁入懷裡，感覺連寒冷的冬夜都變得暖呼呼的♡」',
            ],
            en: [
              '"You’ve already loosened my sash so much… what comes next, Master?"',
              '"Held in your arms by the waist, even winter’s chill melts away."',
            ],
          },
        },
      },
      {
        id: 'tail',
        label: { zh: '九尾狐尾', en: 'Fluffy Tails' },
        rects: [
          { x: 4, y: 50, w: 28, h: 32 },
          { x: 68, y: 46, w: 28, h: 36 },
        ],
        affectionGain: 8,
        reaction: 'happy',
        responses: {
          1: {
            zh: [
              '「唔嗯……狐尾可是神聖的部位，只有最信任的主公才能這樣埋進去摸喔♪」',
              '「蓬鬆柔順吧？雪姬每天都有好好梳理尾巴的毛喔！」',
            ],
            en: [
              '"Mm… a fox’s tails are sacred—only you get permission to sink your hands in them!"',
              '"Super fluffy, right? I brush all nine tails carefully every single night!"',
            ],
          },
          2: {
            zh: [
              '「嗚哇♡……從尾根一路順下來太犯規了啦，整個人都要軟掉了……」',
              '「尾巴不自覺把主公的手臂捲緊了呢……因為不想放開嘛。」',
            ],
            en: [
              '"Uwaah… stroking down from the base is unfair—I’m turning to mush…"',
              '"My tails wrapped around your arm on their own… because I don’t want to let go."',
            ],
          },
          3: {
            zh: [
              '「要一起被雪姬的九條尾巴整個包圍起來嗎？裡面可是非常暖和的喔♡」',
              '「無論摸幾次都可以……只要主公一直留在我身邊就好了♡」',
            ],
            en: [
              '"Want to be wrapped up inside all nine of my tails together? It’s heavenly warm."',
              '"Pet them as long as you wish… just promise you’ll stay right beside me."',
            ],
          },
        },
      },
      {
        id: 'legs',
        label: { zh: '雪白大腿', en: 'Thighs' },
        rects: [{ x: 30, y: 74, w: 40, h: 23 }],
        affectionGain: 7,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「呀！？下擺會掀起來的……主公的視線太直白了啦！」',
              '「剛從雪地回來還有點涼涼的……被主公這樣捂著好害羞。」',
            ],
            en: [
              '"Eek?! The hem will lift up… your gaze is way too direct, Master!"',
              '"My legs are a little chilly from the snow… warming them like this is embarrassing."',
            ],
          },
          2: {
            zh: [
              '「唔……那邊肌膚特別敏感……主公的手不要再往裡面滑進去了啦……」',
              '「和服下擺都快蓋不住了……別這樣一直盯著大腿看啦……！」',
            ],
            en: [
              '"Ugh… the skin there is extra sensitive… please don’t slide your hand higher…"',
              '"The kimono hem barely covers anything anymore… stop staring right there…!"',
            ],
          },
          3: {
            zh: [
              '「嗯哼……主公的掌心傳來令人安心的溫度呢……可以再靠上來一點喔♡」',
              '「膝枕也好、擁抱也好……雪姬隨時都為你準備好了喔，主公♡」',
            ],
            en: [
              '"Mmm… your palm feels so warm and gentle… you can rest even closer if you like."',
              '"Whether it’s a lap pillow or an embrace… Yuki is always ready for you, Master."',
            ],
          },
        },
      },
    ],
  },
  lilith: {
    characterId: 'lilith',
    unlockLevel: INTERACTION_UNLOCK_LEVEL,
    introQuote: {
      1: {
        zh: '「哎呀，終於肯單獨來我的月夜陽台了嗎？今晚想先從哪裡開始呢♡」',
        en: '"My, you finally visited my moonlit balcony alone? Where shall we begin tonight?"',
      },
      2: {
        zh: '「唔……不知不覺肩帶都滑下來了呢，這難道也是指揮官的戰術嗎？」',
        en: '"Mmm… my shoulder strap slipped down before I knew it. Is this part of your tactics too?"',
      },
      3: {
        zh: '「今夜的月色這麼溫柔……不需要再客氣了喔，過來莉莉絲身邊吧♡」',
        en: '"The moonlight is so gentle tonight… no need to hold back anymore—come beside me."',
      },
    },
    giftQuotes: {
      zh: [
        '「真紅酒心巧克力嗎？呵呵，指揮官比我還懂得挑逗氣氛呢♡」',
        '「收下你的心意囉～作為回禮，今晚莉莉絲的反應會更誠實一點喔？」',
      ],
      en: [
        '"Ruby liqueur truffles? Hehe, you know how to set the mood even better than I do."',
        '"Gift accepted! In return, I promise to be extra honest with my reactions tonight."',
      ],
    },
    stages: [
      {
        stage: 1,
        minAffection: 0,
        title: { zh: '階段一 · 月夜誘惑', en: 'Stage 1 · Moonlit Temptation' },
        moodDesc: {
          zh: '手持緋紅魔晶的優雅魅魔，以游刃有餘的微笑試探指揮官。',
          en: 'Poised velvet succubus testing your resolve with a knowing moonlit smile.',
        },
        imagePath: '/src/assets/images/jp3_char_lilith_1796978270185.jpg',
      },
      {
        stage: 2,
        minAffection: 30,
        title: { zh: '階段二 · 失守節奏', en: 'Stage 2 · Guard Lowered' },
        moodDesc: {
          zh: '輕扯滑落的紫紗肩帶，眼眸浮現心型微光與嬌羞紅暈。',
          en: 'Lightly tugging one lace strap down as heart-tinted highlights shimmer in her eyes.',
        },
        imagePath: '/src/assets/images/jp_lilith_int2_1797035388710.jpg',
      },
      {
        stage: 3,
        minAffection: 70,
        title: { zh: '階段三 · 深宵沉溺', en: 'Stage 3 · Velvet Surrender' },
        moodDesc: {
          zh: '慵懶倚靠在紫絨枕畔，魅魔的反擊早已化作滿心依戀。',
          en: 'Reclining among dark silk pillows, every teasing game surrendered to genuine affection.',
        },
        imagePath: '/src/assets/images/jp_lilith_int3_1797035388527.jpg',
      },
    ],
    zones: [
      {
        id: 'horns',
        label: { zh: '魅魔雙角', en: 'Demon Horns' },
        rects: [{ x: 28, y: 4, w: 44, h: 18 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「唔……！別隨便碰魅魔的雙角啦……那裡可比想像中還要敏感喔！」',
              '「明明平時都是我在挑逗你，居然敢反過來抓我的角……真狡猾。」',
            ],
            en: [
              '"Ngh…! Don’t touch a succubus’s horns so casually… they’re far more sensitive than you think!"',
              '"Usually I’m the one teasing you, yet you go straight for my horns… how sly."',
            ],
          },
          2: {
            zh: [
              '「呀啊♡……指尖順著角紋摩挲的話，理智真的會斷線喔……！」',
              '「停、停下來啦指揮官……呼吸要變得奇怪了……」',
            ],
            en: [
              '"Ah…! Tracing along the ridges of my horns like that will snap my composure…!"',
              '"S-stop teasing them, Commander… my breathing is getting all messed up…"',
            ],
          },
          3: {
            zh: [
              '「既然知道那是我的弱點，就負起責任好好撫摸到最後吧♡」',
              '「呵啊……被你握住雙角的時候，不管什麼命令我都只能乖乖聽從了呢……」',
            ],
            en: [
              '"Now that you know my weak spot, take responsibility and keep petting me."',
              '"Haah… when you hold my horns like this, I can’t refuse a single thing you ask."',
            ],
          },
        },
      },
      {
        id: 'face',
        label: { zh: '魅瞳與尖耳', en: 'Face & Elf Ears' },
        rects: [{ x: 34, y: 22, w: 32, h: 15 }],
        affectionGain: 5,
        reaction: 'teasing',
        responses: {
          1: {
            zh: [
              '「被這麼迷戀的眼神望著，就連魅魔也會小鹿亂撞的喔？」',
              '「輕撫臉頰還不夠喔……指揮官真正想吻的地方，不是這裡對吧？」',
            ],
            en: [
              '"Gazing at me with such devotion makes even a succubus’s heart flutter."',
              '"A gentle stroke on the cheek isn’t enough… you want to kiss somewhere else, don’t you?"',
            ],
          },
          2: {
            zh: [
              '「嗚……尖耳被捏住的話，剛才裝出來的從容都要露餡了啦……！」',
              '「眼瞳裡出現心形了？一定是因為眼前的人太讓我在意了……」',
            ],
            en: [
              '"Ugh… pinching my pointed ear makes all my cool composure crumble…!"',
              '"Hearts in my eyes? It’s only because the person in front of me is irresistible…"',
            ],
          },
          3: {
            zh: [
              '「現在就算不靠魅惑魔法，我也已經完全逃不出你的掌心了呢♡」',
              '「快點靠過來吧……我的唇可是等你好久了喔♡」',
            ],
            en: [
              '"No charm magic needed—I’m already completely captured in the palm of your hand."',
              '"Come closer already… my lips have been waiting for you."',
            ],
          },
        },
      },
      {
        id: 'chest',
        label: { zh: '紫紗胸衣', en: 'Lace Corset' },
        rects: [{ x: 36, y: 37, w: 28, h: 18 }],
        affectionGain: 7,
        reaction: 'teasing',
        responses: {
          1: {
            zh: [
              '「哎呀～手滑到這裡來了嗎？黑色蕾絲的觸感還合你心意嗎？」',
              '「心跳聲越來越快了呢……這不是我的心音，而是指揮官的吧？」',
            ],
            en: [
              '"Oh my~ did your hand slip right here? Do you like how the black lace feels?"',
              '"That racing heartbeat… is it mine, or yours, Commander?"',
            ],
          },
          2: {
            zh: [
              '「肩帶都特地為你拉下來了……還只打算輕輕碰一下嗎？」',
              '「唔嗯……隔著蕾絲也能感受到你掌心的熱度，好犯規……」',
            ],
            en: [
              '"I already slipped the strap down for you… and you’re only touching this lightly?"',
              '"Mmm… I can feel the heat of your palm right through the lace…"',
            ],
          },
          3: {
            zh: [
              '「蝴蝶結已經快鬆開囉……要親手幫莉莉絲拆開這份禮物嗎♡」',
              '「呼啊……明明是魅魔，卻被你的指尖徹底融化了呢♡」',
            ],
            en: [
              '"The ribbon is nearly undone… want to unwrap this gift yourself, Commander?"',
              '"Fwaah… I’m supposed to be the succubus, yet your fingertips melt me completely."',
            ],
          },
        },
      },
      {
        id: 'waist',
        label: { zh: '纖腰馬甲', en: 'Corset Waist' },
        rects: [{ x: 34, y: 55, w: 32, h: 18 }],
        affectionGain: 6,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「呼呼，把人攬進懷裡的手法還真熟練呢，指揮官。」',
              '「馬甲的綁帶可是緊緊束著呢，想摸裡面可得有耐心喔♪」',
            ],
            en: [
              '"Fufu, you pull someone into your arms with surprising confidence."',
              '"This corset is laced nice and tight—you’ll need patience to reach deeper!"',
            ],
          },
          2: {
            zh: [
              '「呀……腰側是弱點啦，別這樣突然貼上來捏……！」',
              '「裙擺的緞帶被勾住了喔？真是的，手到底在忙什麼啦……」',
            ],
            en: [
              '"Ah… my waist is ticklish—don’t suddenly squeeze me like that!"',
              '"Your finger hooked onto my skirt ribbon… honestly, what are you plotting?"',
            ],
          },
          3: {
            zh: [
              '「再用力抱緊一點也可以喔……今晚不想和你分開一秒鐘♡」',
              '「腰後的綁帶已經任你處置了……全看指揮官想怎麼做囉♡」',
            ],
            en: [
              '"Hold me even tighter… I don’t want to be apart from you for a single second tonight."',
              '"The corset laces are completely at your mercy now… your move, Commander."',
            ],
          },
        },
      },
      {
        id: 'hands',
        label: { zh: '蕾絲手套', en: 'Lace Gloves' },
        rects: [
          { x: 14, y: 52, w: 20, h: 24 },
          { x: 66, y: 34, w: 22, h: 24 },
        ],
        affectionGain: 5,
        reaction: 'happy',
        responses: {
          1: {
            zh: [
              '「想十指緊扣嗎？這份浪漫倒是不輸給任何情話呢♪」',
              '「隔著黑色蕾絲手套牽手，是不是有種禁忌的悸動？」',
            ],
            en: [
              '"Interlacing our fingers? That romance beats any sweet whisper."',
              '"Holding hands through black lace gloves feels wonderfully forbidden, doesn’t it?"',
            ],
          },
          2: {
            zh: [
              '「指尖都交纏在一起了……掌心好暖，讓人忍不住想撒嬌了呢。」',
              '「想幫我脫掉這雙蕾絲手套嗎？慢慢來喔……」',
            ],
            en: [
              '"Our fingers are tangled together… your palm is so warm it makes me want to cling to you."',
              '"Want to slide my lace glove off slowly? Take your time…"',
            ],
          },
          3: {
            zh: [
              '「這雙手今後只為指揮官一人施展溫柔的魔法♡」',
              '「牽住了就不能放開了喔……我們說好了♡」',
            ],
            en: [
              '"From now on, these hands weave gentle magic for you alone."',
              '"Once you hold my hand, you’re never allowed to let go… promise?"',
            ],
          },
        },
      },
      {
        id: 'legs',
        label: { zh: '蕾絲吊帶襪', en: 'Lace Garters' },
        rects: [{ x: 24, y: 73, w: 52, h: 23 }],
        affectionGain: 8,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「哎呀……指揮官的視線從剛才起就一直停在吊帶襪扣環上呢♪」',
              '「想觸摸大腿蕾絲邊的話，要先誇獎人家今天很好看才行喔！」',
            ],
            en: [
              '"My, my… your eyes haven’t left my garter clasps for a moment, Commander!"',
              '"If you want to touch the lace hem, you have to tell me how gorgeous I look first!"',
            ],
          },
          2: {
            zh: [
              '「唔嗯……手指不要撥弄吊帶襪扣環啦，萬一鬆開了怎麼辦……！」',
              '「大腿內側的肌膚很敏感的……指揮官真是太大膽了……」',
            ],
            en: [
              '"Mmm… stop flicking my garter clasp—what if it snaps open?!"',
              '"The skin on my inner thighs is so sensitive… you’re dangerously bold…"',
            ],
          },
          3: {
            zh: [
              '「扣環已經被你解開了呢……既然如此，今晚就不許離開這張沙發了喔♡」',
              '「想親手褪下這雙絲襪嗎？莉莉絲完全不介意喔……指揮官♡」',
            ],
            en: [
              '"You’ve already unhooked the clasp… now you’re not leaving this velvet sofa tonight."',
              '"Want to slip these stockings off yourself? I won’t stop you, Commander…"',
            ],
          },
        },
      },
    ],
  },
  freya: {
    characterId: 'freya',
    unlockLevel: INTERACTION_UNLOCK_LEVEL,
    introQuote: {
      1: {
        zh: '「呼～外頭飄著白雪呢！指揮官，要不要來我的魔法提燈旁取取暖？」',
        en: '"Brr, it’s snowing outside! Want to warm up beside my golden winter lantern, Commander?"',
      },
      2: {
        zh: '「嗚……斗篷的蝴蝶結被你盯著看，總覺得比剛才還要熱呼呼了呢……」',
        en: '"Mmm… when you stare at my capelet ribbon like that, I suddenly feel way warmer…"',
      },
      3: {
        zh: '「暖爐邊只有我們兩個人囉……就算冬斗篷滑下來了，也不必急著整理喔♡」',
        en: '"It’s just the two of us by the warm lanterns… no rush to fix my capelet tonight."',
      },
    },
    giftQuotes: {
      zh: [
        '「哇啊！是肉桂熱可可和薑餅小熊！指揮官真是太貼心了♡」',
        '「收到這麼甜的禮物，芙蕾雅也要給你一個溫暖的冬夜擁抱當回禮喔♪」',
      ],
      en: [
        '"Whoa! Spiced hot cocoa and honey cookies! You’re the sweetest, Commander!"',
        '"Such a warm gift deserves an extra cozy winter hug in return!"',
      ],
    },
    stages: [
      {
        stage: 1,
        minAffection: 0,
        title: { zh: '階段一 · 提燈雪夜', en: 'Stage 1 · Lantern Snowfall' },
        moodDesc: {
          zh: '元氣滿滿的冬雪魔導姬，提著金色冬夜燈籠對你露出燦爛笑容。',
          en: 'Cheerful winter sorceress beaming warmly with her glowing brass lantern.',
        },
        imagePath: '/src/assets/images/jp2_char_freya_1797033887477.jpg',
      },
      {
        stage: 2,
        minAffection: 30,
        title: { zh: '階段二 · 鈴響心動', en: 'Stage 2 · Bell-Bow Blush' },
        moodDesc: {
          zh: '輕捏著胸前的綠金鈴鐺蝴蝶結，披肩悄然滑落一側露出了白皙香肩。',
          en: 'Lightly tugging her emerald bell bow as the crimson fur capelet slips off one shoulder.',
        },
        imagePath: '/src/assets/images/jp2_freya_int2_1797036349115.jpg',
      },
      {
        stage: 3,
        minAffection: 70,
        title: { zh: '階段三 · 暖燈依偎', en: 'Stage 3 · Lantern Sanctuary' },
        moodDesc: {
          zh: '倚坐在暖燈閃爍的軟墊上，敞開的絨邊斗篷下散發著甜蜜溫熱氣息。',
          en: 'Resting softly on warm pavilion cushions beneath lantern glow with completely melted guard.',
        },
        imagePath: '/src/assets/images/jp_freya_int3_1797035805997.jpg',
      },
    ],
    zones: [
      {
        id: 'hairpins',
        label: { zh: '雪花髮飾', en: 'Snowflake Pins' },
        rects: [{ x: 26, y: 6, w: 46, h: 17 }],
        affectionGain: 5,
        reaction: 'happy',
        responses: {
          1: {
            zh: [
              '「嘿嘿，雪花髮夾很可愛吧？不會冰冰的，摸起來很順喔！」',
              '「指揮官摸頭的手勢好溫柔……讓人忍不住想瞇起眼睛呢♪」',
            ],
            en: [
              '"Hehe, cute snowflake pins, right? They aren’t cold at all—promise!"',
              '"Your headpats feel so gentle… it makes me want to close my eyes and purr!"',
            ],
          },
          2: {
            zh: [
              '「唔……別突然把髮絲撥開啦，耳朵也要一起變紅了……」',
              '「再這樣摸下去，我會越來越依賴指揮官的喔……？」',
            ],
            en: [
              '"Mmm… brushing my hair aside like that makes even my ears turn red…"',
              '"Keep petting me like this and I’ll never want to leave your side…"',
            ],
          },
          3: {
            zh: [
              '「呼呼……只要你喜歡的話，把雪花髮飾摘下來也完全沒關係喔♡」',
              '「長髮沾到你的氣息了……今晚一直這樣輕輕撫摸我吧♡」',
            ],
            en: [
              '"Fufu… if you’d like, you can even take my snowflake hairpins off tonight."',
              '"My hair smells like your warmth now… keep stroking me gently like this."',
            ],
          },
        },
      },
      {
        id: 'face',
        label: { zh: '紅潤臉頰', en: 'Warm Cheeks' },
        rects: [{ x: 34, y: 23, w: 32, h: 14 }],
        affectionGain: 5,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「臉頰被雪風吹得紅紅的嗎？還是因為靠指揮官太近了呢♪」',
              '「別只顧著捏臉嘛，也多誇誇芙蕾雅的魔法嘛！」',
            ],
            en: [
              '"Are my cheeks rosy from the winter breeze—or from standing so close to you?"',
              '"Hey, stop pinching my cheek and compliment my magic too!"',
            ],
          },
          2: {
            zh: [
              '「呀啊……！這麼近距離望著人家的眼睛，會害羞到說不出話啦……」',
              '「你的指腹好暖喔……臉頰燙得好像快冒煙了呢……」',
            ],
            en: [
              '"Ah…! Gazing into my eyes this close makes me too shy to speak…"',
              '"Your fingertips are so warm… my cheeks feel like they’re glowing!"',
            ],
          },
          3: {
            zh: [
              '「不用說太多話了……看你的眼神我就已經全部明白囉♡」',
              '「再靠近一點點的話，嘴唇就要碰到了喔……指揮官不介意嗎♡」',
            ],
            en: [
              '"You don’t have to say a word… one look in your eyes tells me everything."',
              '"One inch closer and our lips will meet… do you mind, Commander?"',
            ],
          },
        },
      },
      {
        id: 'bow',
        label: { zh: '鈴鐺蝴蝶結', en: 'Bell Ribbon' },
        rects: [{ x: 35, y: 37, w: 28, h: 12 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「叮鈴鈴～♪ 這顆金色小鈴鐺可是用來連結整件斗篷的關鍵喔！」',
              '「喂喂，別隨便拉緞帶兩端啦，會整件滑開的！」',
            ],
            en: [
              '"Jingle-jingle~♪ That golden bell bow is the only clasp holding my capelet together!"',
              '"Hey now, don’t tug the ribbon ends—the whole cloak will open up!"',
            ],
          },
          2: {
            zh: [
              '「唔呀！？拉、拉了一下蝴蝶結，披肩真的滑下去了啦……笨蛋指揮官！」',
              '「叮鈴鈴的聲音在房間裡好響亮……心跳也跟著亂掉了啦……」',
            ],
            en: [
              '"W-waah?! You tugged the bow and my shoulder really slipped bare… dummy!"',
              '"That little bell rings so loudly in this quiet room… just like my heartbeat…"',
            ],
          },
          3: {
            zh: [
              '「已經解開一半的蝴蝶結……要由指揮官親手幫我完全拆開嗎♡」',
              '「只要一拉緞帶，裡面就會一覽無遺了喔……準備好了嗎♡」',
            ],
            en: [
              '"This half-undone ribbon… do you want to untie the rest yourself, Commander?"',
              '"One gentle pull and there’ll be nothing left hiding beneath… ready?"',
            ],
          },
        },
      },
      {
        id: 'chest',
        label: { zh: '絨邊斗篷領口', en: 'Fur Capelet' },
        rects: [{ x: 32, y: 49, w: 34, h: 13 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「哇啊！？雖然斗篷前面是開襟設計，也不能這麼直接伸手過來啦！」',
              '「白色毛絨邊摸起來很舒服吧？……等一下，你的手好像不是在摸毛絨吧！？」',
            ],
            en: [
              '"Waaah?! Even if the capelet is open-front, you can’t just reach straight inside!"',
              '"Soft white fur trim, right? …Wait, your hand isn’t touching the fur anymore?!"',
            ],
          },
          2: {
            zh: [
              '「呀啊……！披肩都被掀開了啦，冷風吹進來……可是你的手卻好燙……」',
              '「指揮官太壞心了……專門挑這種毫無防備的縫隙碰人家……」',
            ],
            en: [
              '"Ah…! You pushed the capelet open—Wait, the winter air is cool, yet your palm burns…"',
              '"You’re so mischievous… aiming straight for the open gap like that…"',
            ],
          },
          3: {
            zh: [
              '「嗯哼……不用只從縫隙偷看也沒關係，整件披肩都讓給你掀開喔♡」',
              '「胸口撲通撲通跳著的節奏……指揮官感受到了嗎♡」',
            ],
            en: [
              '"Mmm… you don’t need to peek through the gap—you may open the whole capelet."',
              '"Can you feel how wildly my heart is pounding right beneath your hand?"',
            ],
          },
        },
      },
      {
        id: 'waist',
        label: { zh: '纖腰與愛心腰帶', en: 'Midriff & Heart Belt' },
        rects: [{ x: 32, y: 62, w: 34, h: 14 }],
        affectionGain: 6,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「呀！肚臍附近很怕癢的啦！雖然穿露腰裝但不能一直戳喔！」',
              '「藍寶石愛心扣環是不是超可愛的？可是別趁機摸人家的腰啦♪」',
            ],
            en: [
              '"Eek! My tummy is super ticklish! Don’t poke my bare midriff like that!"',
              '"Cute sapphire heart buckle, isn’t it? Still no sneaking touches on my waist!"',
            ],
          },
          2: {
            zh: [
              '「唔嗯……腰線被你輕輕撫過的地方，全身都起雞皮疙瘩了啦……」',
              '「愛心腰帶快被你撥鬆了……這套短裙本來就很低腰耶……！」',
            ],
            en: [
              '"Mmm… tracing your fingers along my waist gives me shivers all over…"',
              '"The heart belt is loosening… this mini skirt already sits super low!"',
            ],
          },
          3: {
            zh: [
              '「被你從露腰處抱緊的時候，感覺整個人都要融化在你懷裡了♡」',
              '「這顆藍寶石愛心，從今天起就代表芙蕾雅獻給你的真心喔♡」',
            ],
            en: [
              '"Being held right around my bare waist makes me melt straight into your arms."',
              '"From today on, this sapphire heart stands for my whole heart belonging to you."',
            ],
          },
        },
      },
      {
        id: 'thighs',
        label: { zh: '白絲大腿', en: 'White Thigh-Highs' },
        rects: [{ x: 28, y: 76, w: 44, h: 20 }],
        affectionGain: 8,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「嘿嘿，白絲襪配上紅綠短裙是不是很搭？……喂，視線太下面囉！」',
              '「裙擺這麼短，如果再掀的話可要被魔法提燈罰站喔♪」',
            ],
            en: [
              '"Hehe, white thigh-highs match this festive mini skirt, right? …Hey, eyes up here!"',
              '"This skirt is already tiny—lift the hem and my magic lantern will zap you!"',
            ],
          },
          2: {
            zh: [
              '「呀啊！？手、手指不要往白絲襪邊緣上面滑進去啦……！」',
              '「那裡的肌膚最怕癢也最害羞了……指揮官的呼吸都打在大腿上了……」',
            ],
            en: [
              '"Kyaa?! D-don’t slide your fingers above the top of my stockings…!"',
              '"The skin right there is way too sensitive… I can even feel your warm breath…"',
            ],
          },
          3: {
            zh: [
              '「軟墊好軟、你的手心也好溫柔……白絲襪再勒緊一點也沒關係喔♡」',
              '「想要芙蕾雅幫你暖腿，還是想靠上來呢？今晚全都聽你的♡」',
            ],
            en: [
              '"These cushions are plush and your touch is gentle… I don’t mind if you squeeze softly."',
              '"Want me to warm your lap, or pull me closer? Tonight I’m all yours, Commander."',
            ],
          },
        },
      },
    ],
  },
  sakura: {
    characterId: 'sakura',
    unlockLevel: INTERACTION_UNLOCK_LEVEL,
    introQuote: {
      1: {
        zh: '「今晚任務圓滿結束！主公難得找我獨處，是要進行秘密特訓嗎？」',
        en: '"Mission complete! Rare of you to call me aside alone, Lord—is it secret training tonight?"',
      },
      2: {
        zh: '「唔……刀都收起來了，主公卻靠得這麼近……這可不在忍術指導的範圍內喔……！」',
        en: '"Ngh… I put my blades away and now you’re this close? This wasn’t in the shinobi manual…!"',
      },
      3: {
        zh: '「今夜不談任務也不拿雙刀……在櫻花飄落的道場裡，我只是屬於主公一人的櫻♡」',
        en: '"No missions or twin blades tonight… under the falling cherry blossoms, I’m just your Sakura."',
      },
    },
    giftQuotes: {
      zh: [
        '「哇！三色櫻花糰子加抹茶大福！主公果然最懂女忍者的心了♡」',
        '「吃得這麼滿足……作為謝禮，今天無論主公碰哪裡都不躲開就是了♪」',
      ],
      en: [
        '"Ooh, sakura dango and matcha mochi! You really know how to win a kunoichi’s heart!"',
        '"Such a delicious treat… as thanks, I promise not to dodge wherever you touch today!"',
      ],
    },
    stages: [
      {
        stage: 1,
        minAffection: 0,
        title: { zh: '階段一 · 月夜櫻忍', en: 'Stage 1 · Moonlit Kunoichi' },
        moodDesc: {
          zh: '颯爽敏捷的緋影女忍，在滿月櫻花下對主公露出自信俏皮的微笑。',
          en: 'Agile crimson kunoichi flashing a playful confident smile beneath moonlit blossoms.',
        },
        imagePath: '/src/assets/images/jp_char_sakura_1796942211461.jpg',
      },
      {
        stage: 2,
        minAffection: 30,
        title: { zh: '階段二 · 忍心動搖', en: 'Stage 2 · Flustered Shinobi' },
        moodDesc: {
          zh: '收起雙刀後雙頰緋紅，金雲半羽織滑落香肩，難得露出害羞破綻。',
          en: 'Blades sheathed and cheeks flushed crimson as her cloud haori slips low off her shoulders.',
        },
        imagePath: '/src/assets/images/jp_sakura_int2_1797035806522.jpg',
      },
      {
        stage: 3,
        minAffection: 70,
        title: { zh: '階段三 · 夜櫻沉醉', en: 'Stage 3 · Blossoming Devotion' },
        moodDesc: {
          zh: '卸下護腕正坐於榻榻米上，領口與腰帶微鬆，向主公展現毫無防備的依戀。',
          en: 'Kneeling gently on dojo tatami with gauntlets removed and softened gaze full of devotion.',
        },
        imagePath: '/src/assets/images/jp3_sakura_int3_1797036516172.jpg',
      },
    ],
    zones: [
      {
        id: 'twintails',
        label: { zh: '烏黑雙馬尾', en: 'Twin-Tails' },
        rects: [{ x: 20, y: 7, w: 60, h: 18 }],
        affectionGain: 5,
        reaction: 'happy',
        responses: {
          1: {
            zh: [
              '「喂喂，別隨便拉女忍者的雙馬尾啦！這可是我平衡高速身法的關鍵喔！」',
              '「不過主公摸頭的手感挺不錯的嘛……再多揉兩下也無妨喔♪」',
            ],
            en: [
              '"Hey, don’t yank my twin-tails! I need them balanced for shadow-step dashes!"',
              '"Though your headpats actually feel pretty nice… go ahead for a bit longer!"',
            ],
          },
          2: {
            zh: [
              '「唔嗯……輕輕把馬尾垂在手心裡摸……讓人莫名沒辦法集中精神呢……」',
              '「連髮帶都要被你解鬆了……主公今晚到底在打什麼算盤呀？」',
            ],
            en: [
              '"Mm… running your fingers softly down my twin-tails makes me lose focus…"',
              '"My hair ties are coming loose… what exactly are you planning tonight, Lord?"',
            ],
          },
          3: {
            zh: [
              '「想把雙馬尾拆開披下來嗎？只有主公才看得到那個樣子喔♡」',
              '「輕撫髮絲的溫柔指尖……讓我徹底卸下所有忍者的戒心了呢♡」',
            ],
            en: [
              '"Want me to let my twin-tails down for you? Only you get to see me like that."',
              '"Your gentle fingers in my hair washed away every last bit of shinobi tension."',
            ],
          },
        },
      },
      {
        id: 'face',
        label: { zh: '緋瞳與臉頰', en: 'Ruby Gaze & Cheek' },
        rects: [{ x: 35, y: 24, w: 30, h: 14 }],
        affectionGain: 5,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「主公突然把手伸向臉頰……換作平常我早就反手一記袖箭了喔！哈哈♪」',
              '「盯著我的紅眼睛看那麼久，該不會是中了我的『魅力之術』吧？」',
            ],
            en: [
              '"Reaching straight for my cheek—anybody else would’ve met a throwing kunai! Haha!"',
              '"Staring into my ruby eyes so long… did my secret charm jutsu actually work?"',
            ],
          },
          2: {
            zh: [
              '「不、不要一直盯著泛紅的臉頰看啦……這不是羞恥，是屋裡太熱了而已！」',
              '「主公的視線太近了……心跳比連續施展奧義還快呀……」',
            ],
            en: [
              '"D-don’t stare at my blushing cheeks… it’s just warm in here, okay?!"',
              '"Your eyes are way too close… my heart’s racing faster than during an Ultimate!"',
            ],
          },
          3: {
            zh: [
              '「被這麼溫柔地捧著臉……就算再厲害的忍術也抵擋不住啊♡」',
              '「主公，我現在眼睛裡只有你的倒影喔……快靠過來吧♡」',
            ],
            en: [
              '"Cupping my face so tenderly… no shinobi technique could ever defend against this."',
              '"You’re the only reflection in my eyes right now, Lord… come closer."',
            ],
          },
        },
      },
      {
        id: 'shoulders',
        label: { zh: '金雲半羽織', en: 'Cloud Haori & Shoulders' },
        rects: [
          { x: 18, y: 39, w: 19, h: 19 },
          { x: 64, y: 39, w: 19, h: 19 },
        ],
        affectionGain: 6,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「這件金雲紅羽織是為了雙臂揮刀方便才特意露肩的喔！」',
              '「喂，趁機撫摸肩膀肌膚是偷襲吧？這樣可不算光明正大喔♪」',
            ],
            en: [
              '"This gold-cloud haori sits off-shoulder so my arms can swing twin katanas freely!"',
              '"Hey, sneaking touches on bare shoulders counts as a surprise attack!"',
            ],
          },
          2: {
            zh: [
              '「呀……羽織本來就只掛在手臂上，再往下推的話就要整件掉在地上啦……」',
              '「主公的手指沿著肩膀滑下來……身體都跟著顫了一下……」',
            ],
            en: [
              '"Ah… the haori barely hangs on my arms—push it lower and it’ll drop completely…"',
              '"Tracing your fingers along my bare shoulder sends a shiver right down my spine…"',
            ],
          },
          3: {
            zh: [
              '「羽織已經滑到臂彎了呢……既然都在室內了，幫我脫掉也可以喔♡」',
              '「雙手環抱住主公的話，連夜風都不覺得涼了呢♡」',
            ],
            en: [
              '"My haori already slipped down to my elbows… since we’re indoors, help me take it off."',
              '"Wrapping my arms around you keeps every trace of the night breeze away."',
            ],
          },
        },
      },
      {
        id: 'collar',
        label: { zh: '忍者衣領口', en: 'Tunic Collar' },
        rects: [{ x: 37, y: 38, w: 27, h: 18 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「哇啊！？主公，那邊是忍服領口……再拉開裡面什麼都沒穿喔！」',
              '「雖然常開玩笑說主公想看什麼都行，但真出手太犯規了吧！？」',
            ],
            en: [
              '"W-waah?! Lord, that’s my tunic collar… pull it open and there’s nothing underneath!"',
              '"Even if I joke around, reaching straight for my neckline is way too bold?!"',
            ],
          },
          2: {
            zh: [
              '「唔嗯……紅領已經被拉得比平常鬆開這麼多了……不許再往裡面探啦……！」',
              '「平時敏捷的身手全被主公封印住了呢……真是拿你沒辦法……」',
            ],
            en: [
              '"Ngh… my red collar’s already looser than usual… don’t slip your fingers inside…!"',
              '"You’ve completely sealed away my kunoichi reflexes tonight… so unfair…"',
            ],
          },
          3: {
            zh: [
              '「呼啊……隔著薄薄的黑色忍衣也能感受到主公滾燙的心跳呢♡」',
              '「要是真的拉開領口……今晚主公可要負起全責喔♡」',
            ],
            en: [
              '"Fwaah… I can feel your burning heartbeat right through the thin black tunic…"',
              '"If you actually pull this collar open… you’re taking full responsibility tonight."',
            ],
          },
        },
      },
      {
        id: 'obi',
        label: { zh: '緋紅腰帶', en: 'Crimson Obi Sash' },
        rects: [{ x: 34, y: 56, w: 32, h: 12 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「這條紅繩腰帶可是支撐忍服的命脈！千萬別隨便解開死結喔！」',
              '「摟著腰雖然有點讓人心跳加速，但主公的懷抱意外挺可靠的嘛♪」',
            ],
            en: [
              '"That crimson waist sash holds my whole outfit together! Don’t pull the knot!"',
              '"Holding my waist makes my heart skip—yet your arms feel pretty dependable!"',
            ],
          },
          2: {
            zh: [
              '「呀！腰帶繩結真的在鬆開了啦……！主公的手指怎麼比暗殺者還靈巧！？」',
              '「被這樣抱住纖腰，根本逃不開呀……」',
            ],
            en: [
              '"Eek! The sash knot is actually slipping undone…! How are your fingers faster than a ninja’s?!"',
              '"Held around the waist like this, I can’t escape even if I tried…"',
            ],
          },
          3: {
            zh: [
              '「腰帶早就鬆開囉……只要主公輕輕一拉，一切就都如你所願了呢♡」',
              '「腰間傳來主公的體溫……就這樣緊緊抱著櫻直到天亮吧♡」',
            ],
            en: [
              '"The sash is already loosened… one gentle tug from you and everything falls into place."',
              '"Your warmth around my waist… hold me close just like this until dawn."',
            ],
          },
        },
      },
      {
        id: 'stockings',
        label: { zh: '短裙與網襪', en: 'Skirt & Fishnets' },
        rects: [{ x: 26, y: 68, w: 48, h: 28 }],
        affectionGain: 8,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「百褶短裙和網襪是為了高踢腿時不被束縛……主公看得出神了吧♪」',
              '「再往裙擺底下伸手的話，我的飛腿可不長眼睛喔！……開玩笑的啦♪」',
            ],
            en: [
              '"Pleated mini skirt and fishnets give maximum high-kick freedom… caught you staring!"',
              '"Reach any higher under that skirt and watch out for a roundhouse kick! …Just kidding~"',
            ],
          },
          2: {
            zh: [
              '「唔……網襪上面的絕對領域……被主公這樣摩挲著好沒力氣……」',
              '「百褶裙這麼短，跪坐下來都快遮不住了……別一直瞄著看啦……！」',
            ],
            en: [
              '"Mmm… rubbing that bare thigh band above my fishnets makes me lose all strength…"',
              '"This skirt is so short it barely covers anything when I sit… stop peeking there…!"',
            ],
          },
          3: {
            zh: [
              '「塌塌米上的膝枕好像也很柔軟呢……主公想靠在櫻的網襪大腿上嗎♡」',
              '「不管是網襪還是裙擺……只要是主公想要，全都任你處置喔♡」',
            ],
            en: [
              '"A lap pillow on tatami feels extra soft… want to rest on my thighs, Lord?"',
              '"Fishnets, pleated skirt, all of me… do whatever your heart desires tonight."',
            ],
          },
        },
      },
    ],
  },
  noelle: {
    characterId: 'noelle',
    unlockLevel: INTERACTION_UNLOCK_LEVEL,
    introQuote: {
      1: {
        zh: '「叮鈴鈴～指揮官，星願禮盒已經順利送達囉！接下來是我們兩人的慶功時間嗎♪」',
        en: '"Jingle-jingle~ The Starlight Gift Box is delivered, Commander! Ready for our cozy celebration?"',
      },
      2: {
        zh: '「唔……坐在欄杆上總覺得被指揮官盯得心跳加速……針織領口好像滑下來一點了……」',
        en: '"Mmm… sitting here under your gaze makes my heart flutter… my knit neckline slipped a bit lower…"',
      },
      3: {
        zh: '「壁爐和燭光把房間烘得暖呼呼的……今夜的諾艾兒，就是指揮官專屬的聖夜禮物喔♡」',
        en: '"Candlelight makes this room so warm and cozy… tonight, Noelle herself is your special gift."',
      },
    },
    giftQuotes: {
      zh: [
        '「哇！是焦糖蘋果派和熱牛奶嗎？謝謝指揮官把諾艾兒當成主角寵愛呢♡」',
        '「收到這麼棒的回禮，諾艾兒也要更主動地靠過來撒嬌囉♪」',
      ],
      en: [
        '"Ooh, spiced apple tart and warm milk?! Thank you for spoiling me, Commander!"',
        '"Such a lovely present deserves an extra affectionate cuddle in return!"',
      ],
    },
    stages: [
      {
        stage: 1,
        minAffection: 0,
        title: { zh: '階段一 · 星願派送', en: 'Stage 1 · Starlight Delivery' },
        moodDesc: {
          zh: '在雪夜廣場提著藍星禮盒微笑致意，毛絨針織裝散發節慶活力。',
          en: 'Smiling brightly in the snowy plaza holding her starlight gift box.',
        },
        imagePath: '/src/assets/images/jp_char_noelle_1797036757972.jpg',
      },
      {
        stage: 2,
        minAffection: 30,
        title: { zh: '階段二 · 鈴鐺微醺', en: 'Stage 2 · Holiday Blush' },
        moodDesc: {
          zh: '輕坐於暖燈木欄旁，雙頰染上害羞紅暈，指尖輕勾著胸前鈴鐺緞帶。',
          en: 'Perched shyly on the warm lodge rail with rosy cheeks, lightly touching her collar bell bow.',
        },
        imagePath: '/src/assets/images/jp_noelle_int2_1797036948100.jpg',
      },
      {
        stage: 3,
        minAffection: 70,
        title: { zh: '階段三 · 燭火傾心', en: 'Stage 3 · Candlelit Gift' },
        moodDesc: {
          zh: '倚靠在燭光搖曳的軟枕間，以深情迷濛的碧藍雙眸凝望最愛的指揮官。',
          en: 'Nestling into velvet cushions by candlelight with dreamy, devoted turquoise eyes.',
        },
        imagePath: '/src/assets/images/jp_noelle_int3_1797036947926.jpg',
      },
    ],
    zones: [
      {
        id: 'antlers',
        label: { zh: '馴鹿角與聖誕帽', en: 'Antlers & Hat' },
        rects: [{ x: 24, y: 4, w: 48, h: 19 }],
        affectionGain: 5,
        reaction: 'happy',
        responses: {
          1: {
            zh: [
              '「嘿嘿，帽子上的星星和棕色小鹿角很配對吧？摸起來圓潤光滑喔！」',
              '「帽子被你輕輕扶正的感覺……好溫暖好安心呢♪」',
            ],
            en: [
              '"Hehe, the gold stars and reindeer antlers look super cute, right?"',
              '"Having you gently pat my Santa hat feels wonderfully warm and cozy!"',
            ],
          },
          2: {
            zh: [
              '「唔呀，連小鹿角也一起摸的話，帽子快要滑歪掉囉……」',
              '「指揮官的手掌透過絨毛帽傳來熱度，讓人好想靠進你懷裡……」',
            ],
            en: [
              '"Wah, petting the antlers too is going to tilt my hat sideways…"',
              '"Your palm’s warmth through the fur brim makes me want to lean right into you…"',
            ],
          },
          3: {
            zh: [
              '「要是帽子礙事的話，要不要親自幫諾艾兒摘下來呢♡」',
              '「只要你喜歡，連小鹿角也隨便指揮官摸個夠喔♡」',
            ],
            en: [
              '"If the hat gets in the way, want to gently take it off for me yourself?"',
              '"Touch my antlers as much as you want tonight—I’m all yours."',
            ],
          },
        },
      },
      {
        id: 'face',
        label: { zh: '碧藍雙眸與臉頰', en: 'Cheek & Gaze' },
        rects: [{ x: 34, y: 23, w: 32, h: 13 }],
        affectionGain: 5,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「雪夜雖然微涼，不過被指揮官捧著臉頰瞬間就暖起來囉♪」',
              '「一直在看什麼呢？人家臉上有沾到雪花嗎？」',
            ],
            en: [
              '"The winter breeze is cool, yet cupping my cheek warms me right up!"',
              '"What are you staring at? Do I have a snowflake on my nose?"',
            ],
          },
          2: {
            zh: [
              '「別這樣對著泛紅的臉頰一直笑嘛……都是指揮官害的啦！」',
              '「這麼近距離四目相交……諾艾兒的節慶派送都要遲到囉……」',
            ],
            en: [
              '"Stop teasing me about my blushing cheeks… it’s all your fault!"',
              '"Looking into each other’s eyes this close… I’m forgetting all about deliveries…"',
            ],
          },
          3: {
            zh: [
              '「在燭光裡看你的眼神……總覺得心臟已經被你徹底收服了呢♡」',
              '「輕輕靠過來吧……今晚不需要任何包裝紙，我就站在你面前喔♡」',
            ],
            en: [
              '"By candlelight, one look at you tells me my heart is completely yours."',
              '"Come closer… no gift wrapping needed tonight when I’m already yours."',
            ],
          },
        },
      },
      {
        id: 'bow',
        label: { zh: '鈴鐺蝴蝶結', en: 'Golden Bell Bow' },
        rects: [{ x: 34, y: 36, w: 30, h: 11 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「叮鈴～♪ 這條紅綠緞帶可是派送天使的標記，輕輕碰就會響喔！」',
              '「別隨便拉領口的蝴蝶結兩端啦，會被你越扯越鬆的！」',
            ],
            en: [
              '"Ding-a-ling~♪ That red-and-green bell bow is my courier emblem!"',
              '"Hey, don’t tug the ribbon ends at my neck—you’ll loosen the bow!"',
            ],
          },
          2: {
            zh: [
              '「呀……！鈴鐺一響起來，總覺得心跳聲也被放大了啦……！」',
              '「你一直在撥弄那顆金鈴鐺，是不是其實想伸手再往下一點……？」',
            ],
            en: [
              '"Ah…! Every time the bell jingles, it feels like my heartbeat echoes too…!"',
              '"Playing with the golden bell like that… are you actually aiming a bit lower…?"',
            ],
          },
          3: {
            zh: [
              '「蝴蝶結已經鬆到快滑落了喔……要親手拆開這份聖夜禮物嗎♡」',
              '「只要輕輕一抽緞帶，鈴鐺就會落下清脆的約定之聲呢♡」',
            ],
            en: [
              '"The ribbon is practically ready to slip open… want to unwrap your present now?"',
              '"One gentle pull and the bell will chime our secret midnight promise."',
            ],
          },
        },
      },
      {
        id: 'sweater',
        label: { zh: '露肩麻花針織', en: 'Off-Shoulder Knit' },
        rects: [{ x: 28, y: 47, w: 46, h: 16 }],
        affectionGain: 7,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「這件米白麻花針織毛衣超柔軟吧？……喂，手只能輕輕搭在肩膀上喔！」',
              '「露肩翻折的地方本來就很寬鬆，再往下撥就會滑得太低了啦！」',
            ],
            en: [
              '"Super soft braided cable-knit, right? …Hey, hands politely on the shoulder only!"',
              '"The folded off-shoulder knit is already loose—don’t push it down any further!"',
            ],
          },
          2: {
            zh: [
              '「唔嗯……針織領口被你撥開這麼多，胸口都感受到夜風了啦……」',
              '「你的指尖隔著毛線傳來的溫度……讓人全身都發軟了……」',
            ],
            en: [
              '"Mmm… pushing the folded neckline down so far lets the cool air tickle my chest…"',
              '"The warmth of your fingertips against the soft knit makes me go weak…"',
            ],
          },
          3: {
            zh: [
              '「既然都把針織領口拉開到手臂了……就再貼近一點感受我的溫度吧♡」',
              '「毛衣裡藏著只屬於指揮官的心跳……隨時都能確認喔♡」',
            ],
            en: [
              '"Since the knit collar’s already draped off my arms… come feel my warmth directly."',
              '"Beneath this cozy sweater beats a heart devoted solely to you, Commander."',
            ],
          },
        },
      },
      {
        id: 'hiphem',
        label: { zh: '毛絨高衩下擺', en: 'Fur Hem & Stars' },
        rects: [{ x: 26, y: 63, w: 46, h: 15 }],
        affectionGain: 7,
        reaction: 'shy',
        responses: {
          1: {
            zh: [
              '「下擺的毛絨滾邊和四角星胸針超級精緻吧？……等、別趁機摸腰側啦！」',
              '「因為是高衩針織剪裁，側邊沒什麼遮蔽呢……太害羞了啦！」',
            ],
            en: [
              '"Love the fluffy fur trim and gold star charms? …Wait, no sneaking touches on my hip!"',
              '"This curved high-cut knit leaves my hips pretty bare… so stop staring there!"',
            ],
          },
          2: {
            zh: [
              '「呀！？那邊的毛絨下擺下面什麼都沒有啦……不能把毛衣掀起來喔……！」',
              '「手指沿著毛絨弧度描過去……背脊整個酥麻起來了……」',
            ],
            en: [
              '"Eek?! There’s nothing else tucked under that fur trim—don’t lift the sweater!"',
              '"Tracing right along the curved fur hem sends shivers all up my spine…"',
            ],
          },
          3: {
            zh: [
              '「靠在軟枕上的時候下擺都縮上來了……指揮官想看的話，我也不會遮住喔♡」',
              '「抱著我的腰側就不會想放手了吧？諾艾兒也一樣喔♡」',
            ],
            en: [
              '"Sitting against these pillows lifts the fur hem even higher… I won’t hide from you."',
              '"Once your hand rests on my bare hip, you won’t want to let go—nor will I."',
            ],
          },
        },
      },
      {
        id: 'stockings',
        label: { zh: '白絲過膝長襪', en: 'Pearl Thigh-Highs' },
        rects: [{ x: 24, y: 78, w: 52, h: 18 }],
        affectionGain: 8,
        reaction: 'flustered',
        responses: {
          1: {
            zh: [
              '「帶有微光澤的純白過膝襪配上雪景是不是超夢幻♪」',
              '「喂喂，手指一直停在襪口最上方也太危險了吧！？」',
            ],
            en: [
              '"Glossy pearl-white thigh-highs look dreamy against the winter snow, don’t they?"',
              '"Whoa now, resting your hand right at the top rim of my stockings is dangerous!"',
            ],
          },
          2: {
            zh: [
              '「唔嗯……白絲襪緊貼的大腿肌膚好敏感……別再用指尖描繪襪緣了啦……」',
              '「坐在欄杆上被你這樣觸碰大腿……差點都要坐不穩了……」',
            ],
            en: [
              '"Mmm… the skin right above my glossy thigh-highs is super ticklish… stop tracing there…"',
              '"Touching my thighs while I’m perched on this rail nearly makes me lose my balance…"',
            ],
          },
          3: {
            zh: [
              '「柔軟的大腿靠在枕頭上很舒服吧？指揮官想不想枕上來休息呢♡」',
              '「如果想親手褪下這雙白絲襪的話……諾艾兒隨時準備好喔♡」',
            ],
            en: [
              '"Want to rest your head on my thighs against these plush cushions, Commander?"',
              '"If you’d like to slip these pearl stockings off yourself… I’m ready whenever you are."',
            ],
          },
        },
      },
    ],
  },
};

