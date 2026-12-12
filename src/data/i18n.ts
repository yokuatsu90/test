import { Language } from '../types/game';

export const UI_TEXT: Record<Language, {
  brand: string;
  nav: {
    home: string;
    play: string;
    roster: string;
    tavern: string;
    settings: string;
  };
  currencies: {
    gold: string;
    diamonds: string;
  };
  rarity: Record<'SSR' | 'SR' | 'R', string>;
  roles: Record<string, string>;
  elements: Record<string, string>;
  home: {
    kicker: string;
    welcome: string;
    leadRoleLabel: string;
    tapToInteract: string;
    enterBattle: string;
    visitTavern: string;
    manageSquad: string;
    statsCleared: string;
    statsEndless: string;
    statsHeroes: string;
    statsPity: string;
    quickEntriesTitle: string;
    storyDesc: string;
    tavernDesc: string;
    rosterDesc: string;
    settingsDesc: string;
  };
  play: {
    storyTab: string;
    endlessTab: string;
    bestiaryTab: string;
    stageSelectTitle: string;
    endlessTitle: string;
    endlessDesc: string;
    startWave: string;
    bestWave: string;
    recommendedPower: string;
    rewards: string;
    firstClear: string;
    cleared: string;
    enterStage: string;
    backToStages: string;
    deployHint: string;
    turnOrder: string;
    startTurn: string;
    nextTurn: string;
    resetBattle: string;
    allySide: string;
    enemySide: string;
    turnLabel: string;
    spLabel: string;
    speedLabel: string;
    victoryTitle: string;
    defeatTitle: string;
    claimRewards: string;
    nextWaveBtn: string;
    retryBtn: string;
    knockbackTag: string;
    ultimateReady: string;
    selectAllyToPlace: string;
    noSquadWarning: string;
    combatLogTitle: string;
    targetFront: string;
    targetSkip: string;
    targetAlly: string;
  };
  roster: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allRoles: string;
    unlockedSection: string;
    lockedSection: string;
    noMatch: string;
    closeDetail: string;
    levelLabel: string;
    awakeningLabel: string;
    atkLabel: string;
    hpLabel: string;
    defLabel: string;
    critLabel: string;
    skillPatternLabel: string;
    deployBtn: string;
    removeSquadBtn: string;
    setLeadBtn: string;
    currentLead: string;
    levelUpBtn: string;
    previewUltimateBtn: string;
    costumeSection: string;
    defaultOutfit: string;
    equipCostume: string;
    costumeLocked: string;
    goTavern: string;
    squadFull: string;
  };
  tavern: {
    title: string;
    hostessName: string;
    hostessRole: string;
    affection: string;
    chatBtn: string;
    drinkBtn: string;
    rumorBtn: string;
    standardBanner: string;
    standardDesc: string;
    premiumBanner: string;
    premiumDesc: string;
    costumeBanner: string;
    costumeDesc: string;
    pityCounter: string;
    pull1: string;
    pull10: string;
    flipAll: string;
    closeReveal: string;
    tapToFlip: string;
    newBadge: string;
    dupeBadge: string;
    costumeBadge: string;
    insufficientGold: string;
    insufficientDiamonds: string;
    ratesInfo: string;
  };
  settings: {
    title: string;
    subtitle: string;
    displaySection: string;
    showCharImgLabel: string;
    showCharImgDesc: string;
    showTavernImgLabel: string;
    showTavernImgDesc: string;
    languageSection: string;
    languageLabel: string;
    languageDesc: string;
    gameplaySection: string;
    soundLabel: string;
    soundDesc: string;
    cutInLabel: string;
    cutInDesc: string;
    speedLabel: string;
    speedDesc: string;
    dataSection: string;
    resetBtn: string;
    resetConfirm: string;
    resetCancel: string;
    resetDone: string;
    imageHiddenTag: string;
  };
  bestiary: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allRoles: string;
    bossFilter: string;
    bossSection: string;
    regularSection: string;
    defeated: string;
    undefeated: string;
    stageLabel: string;
    targetModeLabel: string;
    attackPatternLabel: string;
    counterTipLabel: string;
    noMatch: string;
    encounteredCount: string;
    squadTab: string;
    bestiaryTab: string;
  };
  interaction: {
    buttonLabel: string;
    lockedLabel: string;
    lvRequiredHint: string;
    modalSubtitle: string;
    affectionLabel: string;
    touchPrompt: string;
    showZones: string;
    hideZones: string;
    quickTouchLabel: string;
    giftBtn: string;
    insufficientGold: string;
    stageUnlockedToast: string;
    stageReqLabel: string;
    closeBtn: string;
    badgeShort: string;
  };
}> = {
  zh: {
    brand: '星輝戰紀',
    nav: {
      home: '主頁',
      play: '遊玩',
      roster: '角色配置',
      tavern: '酒館抽卡',
      settings: '設定',
    },
    currencies: {
      gold: '金幣',
      diamonds: '鑽石',
    },
    rarity: {
      SSR: 'SSR',
      SR: 'SR',
      R: 'R',
    },
    roles: {
      warrior: '劍士',
      mage: '魔導師',
      assassin: '刺客',
      healer: '神官',
      archer: '遊俠',
    },
    elements: {
      fire: '炎',
      water: '冰',
      wind: '風',
      light: '光',
      dark: '闇',
    },
    home: {
      kicker: '九宮格戰術 RPG · 冒險團大廳',
      welcome: '歡迎歸來，指揮官',
      leadRoleLabel: '主頁看板娘',
      tapToInteract: '點擊看板角色進行互動',
      enterBattle: '立即出戰',
      visitTavern: '前往酒館招募',
      manageSquad: '調整隊伍配置',
      statsCleared: '故事通關進度',
      statsEndless: '無盡深淵最高波次',
      statsHeroes: '已招募女性夥伴',
      statsPity: '高級卡池保底剩餘',
      quickEntriesTitle: '冒險功能總覽',
      storyDesc: '10 大故事關卡與無盡深淵，體驗站位、跳躍狙擊與擊退連攜的戰術博弈。',
      tavernDesc: '與酒館小姐艾琳娜互動，翻牌召喚角色與專屬限定造型。',
      rosterDesc: '瀏覽全員卡片圖鑑、搜尋角色、裝備造型並預覽華麗奧義特寫。',
      settingsDesc: '自訂角色與酒館立繪顯示、語言切換（中文 / English）及戰鬥速度。',
    },
    play: {
      storyTab: '故事關卡 (10關)',
      endlessTab: '無盡深淵',
      bestiaryTab: '敵人圖鑑',
      stageSelectTitle: '選擇出征關卡',
      endlessTitle: '無盡深淵試煉',
      endlessDesc: '敵軍將隨波次大幅強化。每擊破一波皆可立即領取豐厚金幣與鑽石報酬，難度越高獎勵越驚人！',
      startWave: '挑戰波次',
      bestWave: '歷史最高紀錄',
      recommendedPower: '建議戰力',
      rewards: '通關報酬',
      firstClear: '首通額外',
      cleared: '已通關',
      enterStage: '進入關卡',
      backToStages: '返回關卡列表',
      deployHint: '點擊下方角色再點擊左側九宮格調整站位，懸停角色可預覽攻擊範圍',
      turnOrder: '我方行動順序 (點擊可調換)',
      startTurn: '開始本回合',
      nextTurn: '執行下一回合',
      resetBattle: '重新布陣',
      allySide: '我方陣地 (3×3)',
      enemySide: '敵方陣地 (3×3)',
      turnLabel: '回合',
      spLabel: '奧義能量 SP',
      speedLabel: '速度',
      victoryTitle: '戰鬥勝利！',
      defeatTitle: '戰線失守',
      claimRewards: '領取報酬並返回',
      nextWaveBtn: '領獎並挑戰下一波',
      retryBtn: '重新挑戰',
      knockbackTag: '擊退',
      ultimateReady: '奧義就緒',
      selectAllyToPlace: '選擇已解鎖角色部署至空格或替換站位：',
      noSquadWarning: '請至少部署 1 名角色至我方陣地！',
      combatLogTitle: '戰況紀錄',
      targetFront: '最前排鎖定',
      targetSkip: '跳躍後排鎖定',
      targetAlly: '我方陣型輔助',
    },
    roster: {
      title: '角色配置與圖鑑',
      subtitle: '點擊任一角色卡片展開進階設定、造型換裝與奧義預覽',
      searchPlaceholder: '搜尋角色名稱、稱號或技能...',
      allRoles: '全部職業',
      unlockedSection: '已解鎖夥伴',
      lockedSection: '未解鎖夥伴',
      noMatch: '沒有符合搜尋條件的角色',
      closeDetail: '收合選項',
      levelLabel: '等級',
      awakeningLabel: '覺醒',
      atkLabel: '攻擊力',
      hpLabel: '生命值',
      defLabel: '防禦力',
      critLabel: '暴擊率',
      skillPatternLabel: '九宮格攻擊範圍',
      deployBtn: '編入出戰隊伍',
      removeSquadBtn: '移出出戰隊伍',
      setLeadBtn: '設為主頁看板娘',
      currentLead: '目前看板娘',
      levelUpBtn: '強化升級',
      previewUltimateBtn: '預覽奧義特寫',
      costumeSection: '專屬造型切換',
      defaultOutfit: '經典原裝',
      equipCostume: '穿戴此造型',
      costumeLocked: '需於酒館「造型卡池」抽取獲得',
      goTavern: '前往酒館抽卡',
      squadFull: '隊伍已滿 4 人，請先移出其他成員',
    },
    tavern: {
      title: '星輝酒館招募',
      hostessName: '艾琳娜',
      hostessRole: '酒館看板娘',
      affection: '好感度',
      chatBtn: '輕鬆閒聊',
      drinkBtn: '請喝特調 (100金幣)',
      rumorBtn: '打聽抽卡情報',
      standardBanner: '普通卡池',
      standardDesc: '消耗金幣召喚夥伴，輕鬆擴充陣容（SSR 機率 4% · SR 18%）',
      premiumBanner: '高級精選卡池',
      premiumDesc: '消耗鑽石招募強力女武神，每 25 抽必定獲得 SSR 角色！',
      costumeBanner: '限定造型卡池',
      costumeDesc: '消耗鑽石抽取 15 位女孩的專屬華麗造型，賦予額外屬性加成！',
      pityCounter: '距離保底 SSR 還剩',
      pull1: '單抽一次',
      pull10: '十連抽卡',
      flipAll: '全部翻開',
      closeReveal: '收下結果',
      tapToFlip: '點擊卡片翻開命運',
      newBadge: 'NEW · 新夥伴',
      dupeBadge: '覺醒強化',
      costumeBadge: '限定造型',
      insufficientGold: '金幣不足！可透過故事關卡或無盡模式賺取金幣。',
      insufficientDiamonds: '鑽石不足！挑戰新關卡或無盡模式可獲得大量鑽石。',
      ratesInfo: 'SSR 8% · SR 24% · R 68%（25抽保底 SSR）',
    },
    settings: {
      title: '系統與視覺設定',
      subtitle: '自訂遊戲圖片顯示、語言偏好與戰鬥表現',
      displaySection: '圖片顯示設定',
      showCharImgLabel: '顯示角色立繪與奧義圖片',
      showCharImgDesc: '關閉後，所有角色卡片與奧義將以極簡戰術紋章與純文字呈現。',
      showTavernImgLabel: '顯示酒館小姐圖片',
      showTavernImgDesc: '控制酒館抽卡頁面是否顯示酒館小姐艾琳娜的角色立繪。',
      languageSection: '語言設定',
      languageLabel: '介面語言 (Language)',
      languageDesc: '即時切換全遊戲繁體中文與英文介面。',
      gameplaySection: '戰鬥與音效',
      soundLabel: '遊戲音效 (Web Audio)',
      soundDesc: '開啟或關閉按鈕點擊、翻牌、劍擊與奧義特效音。',
      cutInLabel: '施展奧義動畫特寫',
      cutInDesc: '戰鬥中角色消耗 SP 發動奧義時，播放全螢幕日系動漫特寫演出。',
      speedLabel: '預設戰鬥速度',
      speedDesc: '在正常 1x 節奏與 2x 高速戰鬥之間切換。',
      dataSection: '存檔管理',
      resetBtn: '重置遊戲存檔',
      resetConfirm: '確定重置所有進度？',
      resetCancel: '取消',
      resetDone: '存檔已重置為初始狀態',
      imageHiddenTag: '圖片顯示已關閉',
    },
    bestiary: {
      title: '敵人圖鑑與弱點情報',
      subtitle: '點擊敵方卡片檢視基礎屬性、九宮格攻擊範圍與戰術對策',
      searchPlaceholder: '搜尋敵人名稱、關卡編號或兵種...',
      allRoles: '全部兵種',
      bossFilter: '首領 BOSS',
      bossSection: '章節頭目與強敵',
      regularSection: '各關卡敵軍名錄',
      defeated: '已擊敗',
      undefeated: '未通關',
      stageLabel: '出沒關卡',
      targetModeLabel: '索敵機制',
      attackPatternLabel: '九宮格攻擊範圍',
      counterTipLabel: '戰術對策建議',
      noMatch: '沒有符合搜尋條件的敵人',
      encounteredCount: '已擊敗記錄',
      squadTab: '我方夥伴',
      bestiaryTab: '敵人圖鑑',
    },
    interaction: {
      buttonLabel: '進入特殊互動',
      lockedLabel: '特殊互動 (Lv.5 解鎖)',
      lvRequiredHint: '需強化至 Lv.5 才能解鎖專屬互動系統',
      modalSubtitle: '特殊羈絆互動 · 觸碰不同部位發掘專屬反應',
      affectionLabel: '羈絆好感度',
      touchPrompt: '直接點擊左側立繪的不同部位，或選擇下方感應部位進行互動！',
      showZones: '顯示感應區',
      hideZones: '隱藏感應區',
      quickTouchLabel: '可互動部位',
      giftBtn: '贈送星輝甜禮 (+15 好感 · 200 金幣)',
      insufficientGold: '金幣不足 200！可先直接觸碰互動或前往關卡賺取金幣。',
      stageUnlockedToast: '羈絆突破！已解鎖全新互動階段與姿態',
      stageReqLabel: '好感',
      closeBtn: '結束互動',
      badgeShort: '特殊互動',
    },
  },
  en: {
    brand: 'Astra Velvet',
    nav: {
      home: 'Home',
      play: 'Play',
      roster: 'Roster',
      tavern: 'Tavern',
      settings: 'Settings',
    },
    currencies: {
      gold: 'Gold',
      diamonds: 'Diamonds',
    },
    rarity: {
      SSR: 'SSR',
      SR: 'SR',
      R: 'R',
    },
    roles: {
      warrior: 'Warrior',
      mage: 'Mage',
      assassin: 'Assassin',
      healer: 'Healer',
      archer: 'Archer',
    },
    elements: {
      fire: 'Fire',
      water: 'Ice',
      wind: 'Wind',
      light: 'Light',
      dark: 'Dark',
    },
    home: {
      kicker: 'Tactical Grid RPG · Command Hall',
      welcome: 'Welcome Back, Commander',
      leadRoleLabel: 'Lobby Heroine',
      tapToInteract: 'Tap character to interact',
      enterBattle: 'Enter Battle',
      visitTavern: 'Visit Tavern Gacha',
      manageSquad: 'Squad & Roster',
      statsCleared: 'Story Stages Cleared',
      statsEndless: 'Endless Best Wave',
      statsHeroes: 'Heroines Recruited',
      statsPity: 'Premium SSR Pity Left',
      quickEntriesTitle: 'Campaign & Facilities',
      storyDesc: 'Conquer 10 tactical stages and Endless Abyss with skip targeting and knockbacks.',
      tavernDesc: 'Chat with Tavern Hostess Elena and flip cards across 3 summoning banners.',
      rosterDesc: 'Search heroines, inspect attack grids, equip costumes, and preview ultimates.',
      settingsDesc: 'Toggle character & hostess artwork visibility, switch CN/EN language, and tune combat speed.',
    },
    play: {
      storyTab: 'Story Stages (10)',
      endlessTab: 'Endless Abyss',
      bestiaryTab: 'Enemy Bestiary',
      stageSelectTitle: 'Select Expedition Stage',
      endlessTitle: 'Endless Abyss Trial',
      endlessDesc: 'Enemies grow stronger every wave. Earn massive Gold & Diamond payouts on every wave cleared!',
      startWave: 'Challenge Wave',
      bestWave: 'Best Record',
      recommendedPower: 'Rec. Power',
      rewards: 'Clear Rewards',
      firstClear: 'First Clear',
      cleared: 'Cleared',
      enterStage: 'Deploy',
      backToStages: 'Back to Stages',
      deployHint: 'Select a heroine below then tap the 3×3 ally grid to position. Hover units to inspect range.',
      turnOrder: 'Action Order (Click to Cycle)',
      startTurn: 'Start Turn',
      nextTurn: 'Execute Next Turn',
      resetBattle: 'Reset Formation',
      allySide: 'Ally Grid (3×3)',
      enemySide: 'Enemy Grid (3×3)',
      turnLabel: 'Turn',
      spLabel: 'Ultimate SP',
      speedLabel: 'Speed',
      victoryTitle: 'Victory!',
      defeatTitle: 'Defeat',
      claimRewards: 'Claim Rewards & Return',
      nextWaveBtn: 'Claim & Next Wave',
      retryBtn: 'Retry Stage',
      knockbackTag: 'Push',
      ultimateReady: 'ULT READY',
      selectAllyToPlace: 'Deploy unlocked heroines onto the grid:',
      noSquadWarning: 'Deploy at least 1 heroine onto the Ally Grid!',
      combatLogTitle: 'Battle Log',
      targetFront: 'Front Target',
      targetSkip: 'Skip Backline',
      targetAlly: 'Ally Formation',
    },
    roster: {
      title: 'Heroine Roster & Formation',
      subtitle: 'Click any character card to reveal squad controls, costumes, and ultimate preview',
      searchPlaceholder: 'Search name, title, or skill...',
      allRoles: 'All Roles',
      unlockedSection: 'Unlocked Heroines',
      lockedSection: 'Locked Heroines',
      noMatch: 'No heroines match your search filter',
      closeDetail: 'Close Panel',
      levelLabel: 'Level',
      awakeningLabel: 'Awakening',
      atkLabel: 'ATK',
      hpLabel: 'HP',
      defLabel: 'DEF',
      critLabel: 'CRIT',
      skillPatternLabel: 'Grid Skill Pattern',
      deployBtn: 'Add to Squad',
      removeSquadBtn: 'Remove from Squad',
      setLeadBtn: 'Set as Lobby Heroine',
      currentLead: 'Current Lobby Lead',
      levelUpBtn: 'Upgrade Level',
      previewUltimateBtn: 'Preview Ultimate Cut-In',
      costumeSection: 'Exclusive Costume',
      defaultOutfit: 'Classic Attire',
      equipCostume: 'Equip Costume',
      costumeLocked: 'Obtainable from the Tavern Costume Banner',
      goTavern: 'Go to Tavern',
      squadFull: 'Squad is full (4 max). Remove a member first.',
    },
    tavern: {
      title: 'Astra Velvet Tavern',
      hostessName: 'Elena',
      hostessRole: 'Tavern Hostess',
      affection: 'Affection',
      chatBtn: 'Small Talk',
      drinkBtn: 'Buy Drink (100 Gold)',
      rumorBtn: 'Ask Banner Tips',
      standardBanner: 'Standard Banner',
      standardDesc: 'Spend Gold to recruit heroines and build your roster (SSR 4% · SR 18%).',
      premiumBanner: 'Premium Banner',
      premiumDesc: 'Spend Diamonds for top heroines. Guaranteed SSR within 25 pulls!',
      costumeBanner: 'Costume Banner',
      costumeDesc: 'Spend Diamonds to unlock exclusive outfits with combat stat bonuses!',
      pityCounter: 'Guaranteed SSR in',
      pull1: 'Pull ×1',
      pull10: 'Pull ×10',
      flipAll: 'Flip All Cards',
      closeReveal: 'Collect All',
      tapToFlip: 'Tap any card to flip and reveal',
      newBadge: 'NEW HEROINE',
      dupeBadge: 'AWAKENING',
      costumeBadge: 'COSTUME',
      insufficientGold: 'Not enough Gold! Clear stages or Endless Abyss to earn more.',
      insufficientDiamonds: 'Not enough Diamonds! Clear stages or Endless Abyss to earn more.',
      ratesInfo: 'SSR 8% · SR 24% · R 68% (25-Pull SSR Pity)',
    },
    settings: {
      title: 'System & Display Settings',
      subtitle: 'Customize image visibility, language, and battle preferences',
      displaySection: 'Artwork Visibility',
      showCharImgLabel: 'Show Character & Cut-In Artwork',
      showCharImgDesc: 'When disabled, character cards and ultimates render in clean minimalist emblem mode.',
      showTavernImgLabel: 'Show Tavern Hostess Artwork',
      showTavernImgDesc: 'Controls whether Tavern Hostess Elena’s illustration is displayed in the Tavern.',
      languageSection: 'Language',
      languageLabel: 'Interface Language',
      languageDesc: 'Switch immediately between Traditional Chinese and English.',
      gameplaySection: 'Combat & Audio',
      soundLabel: 'Synthesized Audio FX',
      soundDesc: 'Toggle UI clicks, card flips, slashes, heals, and victory chimes.',
      cutInLabel: 'Ultimate Cut-In Animation',
      cutInDesc: 'Show full-screen anime cut-in splash whenever an Ultimate Skill triggers.',
      speedLabel: 'Default Battle Speed',
      speedDesc: 'Choose between 1x tactical pace or 2x fast playback.',
      dataSection: 'Save Data',
      resetBtn: 'Reset Save Data',
      resetConfirm: 'Confirm Reset All Progress?',
      resetCancel: 'Cancel',
      resetDone: 'Save data has been reset to defaults',
      imageHiddenTag: 'Artwork Hidden',
    },
    bestiary: {
      title: 'Enemy Bestiary & Tactics',
      subtitle: 'Inspect enemy stats, 3×3 attack grids, and tactical counter tips',
      searchPlaceholder: 'Search enemy name, stage code, or role...',
      allRoles: 'All Units',
      bossFilter: 'Bosses',
      bossSection: 'Chapter Bosses & Overlords',
      regularSection: 'Campaign Enemy Forces',
      defeated: 'Defeated',
      undefeated: 'Not Cleared',
      stageLabel: 'Appearance',
      targetModeLabel: 'Targeting AI',
      attackPatternLabel: '3×3 Attack Pattern',
      counterTipLabel: 'Tactical Counter Tip',
      noMatch: 'No enemies match your filter',
      encounteredCount: 'Defeated',
      squadTab: 'Heroines',
      bestiaryTab: 'Enemy Bestiary',
    },
    interaction: {
      buttonLabel: 'Special Interaction',
      lockedLabel: 'Interaction (Lv.5)',
      lvRequiredHint: 'Upgrade to Lv.5 to unlock Special Interaction',
      modalSubtitle: 'Special Bond Interaction · Touch different areas for unique reactions',
      affectionLabel: 'Bond Affection',
      touchPrompt: 'Tap directly on different parts of her portrait or pick a zone below to interact!',
      showZones: 'Show Zones',
      hideZones: 'Hide Zones',
      quickTouchLabel: 'Interactive Zones',
      giftBtn: 'Send Sweet Gift (+15 Affection · 200 Gold)',
      insufficientGold: 'Need 200 Gold! Touch her directly to build affection or clear stages for Gold.',
      stageUnlockedToast: 'Bond Milestone! New interaction stage unlocked',
      stageReqLabel: 'Aff.',
      closeBtn: 'Leave',
      badgeShort: 'Bond Mode',
    },
  },
};
