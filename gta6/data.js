// GTA 6 攻略資料。新增或修正內容只要改這個檔案。
//
// items 欄位：
//   id       固定代號，「已取得」紀錄靠它對應，建立後不要改、不要重複使用
//   cat      weapon 武器｜vehicle 載具｜outfit 服裝｜spot 密碼據點｜task 限時事項｜side 支線事件
//   keep     服裝能否保留：auto 自動進衣櫃｜save 要手動儲存｜unknown 不明（有填就會出現在「服裝」分頁）
//   name     名稱；en 英文名（可省略）
//   chapter  第幾章可做（可省略）
//   deadline 錯過就拿不到的期限（有填就會出現在「限時」分頁）
//   code     密碼（有填就會出現在「密碼」分頁）
//   star     true = 預設標為優先（有 deadline 的本來就預設優先，不必填；使用者可自行取消）
//   how      取得方式，一行一個步驟或重點
//   source   multi 多個網站一致｜single 只找到一個網站｜draft 初版內容、未查證｜none 查過但找不到佐證
//   refs     參考網址
//   map      地圖位置 { x, y, r, at }：遊戲座標（公尺）；有 r 是區域圈、沒有是圖釘；at 是位置說明
window.GTA6_DATA = {
  updated: '2026-12-08',

  items: [
    // ───────── 黃金武器 ─────────
    {
      id: 'gold-marabunta-kz59', map: { x: -2669, y: -3246, r: 360, at: '哈姆雷特一帶' }, cat: 'weapon', star: true, name: '黃金 AK（Marabunta Grande）', en: 'Marabunta Grande KZ-59',
      how: [
        '地點：哈姆雷特（Hamlet）的 Nova Auto 廢車場',
        '從正門或左側圍籬進入，走到廠區中央幫派聚集處，打開的武器箱內',
        '廠區有人駐守，先清掉附近敵人'
      ],
      source: 'multi',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/', 'https://www.gamersky.com/handbook/202611/2250217.shtml']
    },
    {
      id: 'gold-polilla-vfg1', map: { x: -4989, y: -3285, r: 340, at: 'Watson Bay 一帶' }, cat: 'weapon', name: '黑金步槍（含金色消音器）', en: 'La Polilla Negra VF-G1',
      how: [
        '地點：Mariana 郡 Watson Bay 的 Palmer Fishing House',
        '從建築群左側，用蓋在圍籬上的藍色毯子翻進去',
        '進中間主屋走側邊樓梯，電腦對面房間、窗邊桌上的大槍盒',
        '守衛多，建議帶消音武器'
      ],
      source: 'multi',
      refs: ['https://insider-gaming.com/golden-weapon-locations-gta-6/', 'https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-polilla-kz59', map: { x: -4989, y: -3285, r: 340, at: 'Watson Bay 一帶' }, cat: 'weapon', name: '黑蛾幫黃金 KZ-59', en: 'La Polilla Negra KZ-59',
      how: [
        '地點：Watson Bay 西側的 Palmer Fishing Warehouse',
        '從西北方（橋的東邊）接近，繞過碼頭',
        '找「Loading Area」標示的後門進入，清敵後到頂樓開啟的槍盒',
        '同房間有保險箱與稀有手錶'
      ],
      source: 'multi',
      refs: ['https://insider-gaming.com/golden-weapon-locations-gta-6/', 'https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-guardian-es18', map: { x: -1182, y: 102, r: 250, at: '小古巴一帶' }, cat: 'weapon', name: '守護者手槍（三連發）', en: 'The Guardian ES18',
      how: [
        '地點：Vice-Dale 郡 Saber Shipping Yard（小古巴一帶）',
        '大門左側爬上發電機箱，穿過鐵絲網缺口',
        '沿斜屋頂往右，朝紅色車輛方向，進斜停車輛旁的建築（有守衛巡邏）',
        '穿過半開白色布簾的房間到最裡面，槍盒內'
      ],
      source: 'multi',
      refs: ['https://insider-gaming.com/golden-weapon-locations-gta-6/', 'https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-kingpin-heathen', map: { x: 537, y: 1222, r: 150, at: 'Vespucci Island' }, cat: 'weapon', name: '金飾步槍', en: 'Kingpin Heathen',
      how: [
        '地點：Vespucci Island 有守衛與監視器的豪宅',
        '翻正面圍籬，走左側螺旋梯',
        '二樓右後方房間，兩個保險箱旁的牆上'
      ],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-san4san-k17', map: { x: -344, y: 1798, r: 150, at: 'Stockyard 一帶' }, cat: 'weapon', name: '藍金單發手槍', en: 'San4San K17',
      how: [
        '地點：Stockyard 搶劫據點的主倉庫',
        '走到左後角，穿過錄音室到小儲藏室，黑色槍盒內'
      ],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-san4san-gorse425', map: { x: -1247, y: 817, r: 240, at: 'Rockridge 一帶' }, cat: 'weapon', name: '玫瑰金散彈槍', en: 'San4San Gorse 425',
      how: [
        '地點：Rockridge 公寓',
        '從正門進入、清走廊，左側房間的廚房流理台槍盒',
        '不會取代一般版 Gorse 425，需在裝備欄自行切換'
      ],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-tyrone-w10', cat: 'weapon', name: '泰隆的全金微型衝鋒槍', en: "Tyrone's W-10", chapter: 3,
      how: [
        '第 3 章認識 Tyrone 後完成 20 次行動',
        '切換成傑森接 Tyrone 的後續來電，完成傑森限定任務「Spin on This」',
        'Dook 來電談花的事情後，回 Tyrone 住處領取（沒來電可睡到隔天）'
      ],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-monty-1922', cat: 'weapon', name: '蒙提的黃金重型手槍', en: "Monty's 1922", chapter: 3,
      deadline: '任務「The Missing Link」進行中',
      how: [
        '照相室橋段被要求掩護門口時，先解決第一名守衛',
        '回照相室撿地上的手槍，沒撿就離開任務即錯過本次機會'
      ],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-marabunta-type9', cat: 'weapon', name: 'Marabunta Grande Type 9', en: 'Marabunta Grande Type 9',
      how: [
        '地點：Gallaloko 湖東側北邊的搶劫據點',
        '到據點左後方有小辦公室的建築，掛在辦公室牆上',
        '敵人多、掩蔽少，建議備一台越野機車撤離'
      ],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },
    {
      id: 'gold-draft-carbine', cat: 'weapon', name: '黃金特別卡賓步槍', en: 'Gold Special Carbine', chapter: 3,
      how: [
        '初版記載：罪惡城港口（Viceport）私人遊艇碼頭最深處的船艙保險箱',
        '建議加裝中距離全息鏡與消音器'
      ],
      source: 'none'
    },
    {
      id: 'gold-draft-shotgun', cat: 'weapon', name: '黃金半自動戰鬥散彈槍', en: 'Gold Combat Shotgun',
      how: [
        '初版記載：雷奧奈達礁島群北側沼澤邊緣的廢棄走私船貨艙',
        '需開鎖器或開鎖槍打開貨櫃'
      ],
      source: 'none'
    },

    // ───────── 其他特殊武器 ─────────
    {
      id: 'wpn-donnie-38', cat: 'weapon', name: '唐尼的 .38 左輪', en: 'H&L .38', chapter: 1,
      deadline: '處理唐尼的車之前',
      how: [
        '打開停在唐尼拖車旁的暗紅色轎車後車廂（附子彈）',
        '可帶進第 2 章；車一處理掉就永久拿不到'
      ],
      source: 'multi',
      refs: ['https://gta6collectiblesmap.com/articles/gta-6-unique-weapons-locations']
    },
    {
      id: 'wpn-crab-smg', map: { x: -4125, y: -3347, r: 800, at: '依 Pelican River 推估，誤差較大' }, cat: 'weapon', star: true, name: '螃蟹屋衝鋒槍＋$10,000 藏貨袋', en: 'Crabshack VF5 SMG', chapter: 1,
      code: '保險箱 0072 → 實驗室 0212',
      how: [
        '地點：鵜鶘谷（Pelican Valley）西南的螃蟹屋',
        '屋後白色罐子處啟動電源；電腦密碼 clifaves（提示：0036 × 2）',
        '開保險箱（會有螃蟹攻擊，推開即可），取得現金與實驗室密碼',
        '正面出屋右轉繞到後方，穿過白色膠囊旁鐵門，沿木板走到實驗室',
        '瞄準時按十字鍵上可開關手電筒；旁邊車庫有摩托車'
      ],
      source: 'multi',
      refs: ['https://gta6collectiblesmap.com/articles/gta-6-unique-weapons-locations']
    },
    {
      id: 'wpn-mangrove-sniper', cat: 'weapon', name: '紅樹林支線狙擊槍',
      how: ['推進「紅樹林先生」支線到最終階段，搭上直升機追捕時自動解鎖'],
      source: 'draft'
    },
    {
      id: 'wpn-swamp-shack', map: { x: -4125, y: -3347, r: 800, at: '依 Pelican River 推估，誤差較大' }, cat: 'weapon', name: '沼澤誘餌手槍＋殘酷獵人 SM-69 狙擊槍', en: "Swamp Bait / Cruel Huntsman's SM-69", chapter: 1,
      how: [
        '地點：螃蟹屋往右兩三個島的沼澤小屋（鵜鶘谷）',
        '屋內拿手槍與手機線索，屋外撿狙擊槍；門外有風扇船可開'
      ],
      source: 'multi',
      refs: ['https://gta6collectiblesmap.com/articles/gta-6-unique-weapons-locations']
    },
    {
      id: 'wpn-fishking', map: { x: -3477, y: -4497, at: '日出休旅車公園（三處之一）' }, cat: 'weapon', name: '魚王系列特殊武器（3 把）',
      how: [
        '沼澤周邊三處幫派據點各一把：左側釣魚小屋、中下方日出休旅車公園、右上方海牛汽車旅館',
        '備足彈藥與補血道具再挑戰'
      ],
      source: 'draft'
    },
    {
      id: 'wpn-gil-kalinga', map: { x: -1026, y: -2676, at: '吉爾住處（待確認是否為工坊）' }, cat: 'weapon', name: '吉爾的卡林加 .50', en: "Gil's Kalinga .50", chapter: 3,
      how: [
        '主線籌備〈安全詞 Safe Word〉回吉爾工坊練開鎖時，打開旁邊備用保險箱',
        '建議裝消音器與雷射瞄準器'
      ],
      source: 'multi',
      refs: ['https://gta6collectiblesmap.com/articles/gta-6-unique-weapons-locations']
    },
    {
      id: 'wpn-gutterball-850', map: { x: -6482, y: 3785, r: 740, at: '蓋爾霍恩港一帶' }, cat: 'weapon', name: '保齡球館散彈槍', en: 'Gutterball Moreland 850', chapter: 2,
      how: [
        '蓋爾霍恩港 Kingpin Bowling 的選擇性搶劫，搶劫中拿東北角撞球桌上的槍',
        '漏拿要等很久任務才會再出現'
      ],
      source: 'single',
      refs: ['https://gta6collectiblesmap.com/articles/gta-6-unique-weapons-locations']
    },
    {
      id: 'wpn-moneymaker-m10', cat: 'weapon', name: '藍金微型衝鋒槍（直接買）', en: 'Moneymaker M-10',
      how: ['Tequesta Guns and Ammo 玻璃展示櫃購買，$1,730，只有這間賣'],
      source: 'single',
      refs: ['https://games.gg/grand-theft-auto-vi/guides/golden-weapon-locations-in-gta-6/']
    },

    // ───────── 卡拉卡拉／卡馬喬 ─────────
    {
      id: 'car-caracara-smuggler', map: { x: -6482, y: 3785, r: 740, at: '蓋爾霍恩港一帶' }, cat: 'vehicle', star: true, name: '走私客卡拉卡拉（橘色）', en: 'Smuggler Caracara',
      how: [
        '地點：蓋爾霍恩港（Port Gellhorn）北端碼頭／Brooks Boatworks',
        '停在碼頭東側小屋旁，現場有武裝守衛',
        '沒上鎖、警報未啟動、無追蹤器，上車即可開走',
        '有攻略提醒：改裝後可能失去特殊版身分'
      ],
      source: 'multi',
      refs: ['https://timesaver.gg/tools/gta-6/cars/free/smuggler-caracara', 'https://gta6gps.com/map/places/vapid-smuggler-caracara']
    },
    {
      id: 'car-caracara-truth', map: { x: -6482, y: 3785, r: 740, at: '蓋爾霍恩港一帶' }, cat: 'vehicle', name: '真理正義卡拉卡拉（星條旗塗裝）', en: 'Truth & Justice Caracara',
      how: [
        '地點：蓋爾霍恩港 June Warehouse（US-9 與 Glenwood Ave 旁）',
        '繞到倉庫東側、變電設備旁的圍籬邊',
        '沒上鎖、無追蹤器；據點有 Kolt & Associates 成員',
        '各攻略對確切停車位置說法略有不同'
      ],
      source: 'multi',
      refs: ['https://timesaver.gg/tools/gta-6/cars/free/truth-and-justice-caracara']
    },
    {
      id: 'car-caracara-jackals', map: { x: -6409, y: -211, at: 'Capri Jackals 球場' }, cat: 'vehicle', name: '豺狼卡拉卡拉', en: 'Jackals Caracara', chapter: 3,
      how: [
        '地點：Capri 東南側的美式足球場',
        '需要鑰匙克隆器（第 3 章解鎖）'
      ],
      source: 'single',
      refs: ['https://game8.co/games/GTA-6/archives/640379']
    },
    {
      id: 'car-kamacho-gunrunner', map: { x: -2318, y: 563, r: 520, at: 'Balsero 一帶' }, cat: 'vehicle', name: '軍火走私販卡馬喬', en: 'Gunrunner Kamacho',
      code: '倉庫保險箱 9256',
      how: [
        '地點：Balsero 的雷奧奈達物流倉庫（幫派搶劫據點）',
        '區域右下角爬梯上屋頂，用消音武器清下方敵人，從破掉的棚頂跳入',
        '左側走廊盡頭右邊房間有大保險箱，密碼寫在隔壁房間筆記本',
        '穿過筆記本房間旁的門到車庫，開車庫門駛出',
        '尾部絞盤可拖 ATM 或車輛、後車廂 6 格；不能裝呼吸管，水深勿超過引擎蓋',
        '無追蹤器，但有警報'
      ],
      source: 'single',
      refs: ['https://www.gamersky.com/handbook/202612/2257463.shtml', 'https://gameta.gg/zh-hant/gta6/vehicles/gunrunner-kamacho/']
    },
    {
      id: 'car-kamacho-blackmoth', map: { x: -4989, y: -3285, r: 340, at: 'Watson Bay 一帶' }, cat: 'vehicle', name: '黑蛾卡馬喬', en: 'Black Moth Kamacho',
      how: [
        '地點：Watson Bay 北側黑蛾幫（La Polilla Negra）藏身處，宅邸西側',
        '有傭兵看守；越野性能比走私販版高、耐撞度較低',
        '黑蛾幫的兩把黃金步槍也在 Watson Bay 一帶，可以順路'
      ],
      source: 'single',
      refs: ['https://www.gamersky.com/handbook/202611/2253988.shtml']
    },

    // ───────── 其他載具 ─────────
    {
      id: 'car-gauntlet', map: { x: -2737, y: 4093, at: "Big Joe's 洗車場（車庫在後方）" }, cat: 'vehicle', star: true, name: '惡魔繩索鐵腕（防彈肌肉車）', en: 'Gauntlet Hellfire', chapter: 2,
      how: [
        '地點：安布羅西亞（Ambrosia）Acacia Street 的 Hog Stars 車庫（BigJoe 洗車場後方）',
        '車庫東側後方爬梯上屋頂，從開啟的天窗跳入',
        '防彈玻璃、防爆胎、氮氣；沒上鎖、無警報、無追蹤器',
        '第 2 章可找摩西登記（首次免費）；Pay \'n\' Spray 要到第 3 章才開放，費用 $8,500'
      ],
      source: 'draft'
    },
    {
      id: 'car-shelly', map: { x: -2352, y: -5530, at: '傑森家（目標在附近）' }, cat: 'vehicle', name: '雪莉的白色跑車', en: "Shelly's Banshee", chapter: 1,
      deadline: '開始主線〈遊客陷阱〉前',
      how: [
        '完成鄰居雪莉兩項差事（中間隔 1 天）',
        '差事一：到三醺酒行儲藏室拿萊姆酒（順手拿後方 $200；問店員鳥叫聲，後院鳥籠區蓋板下有 $1,280）',
        '差事二：偷高腳屋下的粉紅電動代步車，停進紗窗門廊'
      ],
      source: 'draft'
    },
    {
      id: 'car-patriot', map: { x: -2669, y: -3600, r: 500, at: '哈姆雷特南方' }, cat: 'vehicle', name: '猛獁愛國者 \'92（防彈越野）', en: "Mammoth Patriot '92", chapter: 2,
      how: ['地點：Hamlet 正南方停放點', '用有絞盤的皮卡拉動幾吋即可解鎖車門；無追蹤器'],
      source: 'draft'
    },
    {
      id: 'car-bluehouse', map: { x: -2352, y: -5530, at: '傑森家（目標在附近）' }, cat: 'vehicle', name: '深藍民宅獨特車', chapter: 1,
      how: [
        '住家斜對面地圖上深藍色的可進入民宅，從車庫進入',
        '屋內球衣房旁牆面有保險櫃（名貴手錶）',
        '傑森自己的皮卡與改裝過章後會消失，不要重金改皮卡'
      ],
      source: 'draft'
    },
    {
      id: 'car-gang-armored', cat: 'vehicle', name: '幫派裝甲越野車／房車', chapter: 3,
      how: ['罪惡城港口南端走私倉庫區，或小海地幫派據點外圍', '建議登記後加裝防彈輪胎與滿裝甲'],
      source: 'draft'
    },

    // ───────── 服裝（唐尼墨鏡、太陽眼鏡、安迪外套、船長帽在限時與支線區，用 keep 歸到服裝分頁） ─────────
    {
      id: 'outfit-dockworker', cat: 'outfit', keep: 'unknown', name: '露西亞碼頭工人裝',
      how: [
        '查過中英文攻略，找不到這套服裝的任務名稱與保留方式',
        '最接近的記載：〈一日解放〉下班後穿的反光工作背心（只有一個網站提到，能否保留未說明）'
      ],
      source: 'none',
      refs: ['https://framesgames.com/gta-6-lucia-outfits/']
    },
    {
      id: 'outfit-day-release-dress', cat: 'outfit', keep: 'auto', name: '露西亞遊艇派對洋裝（三選一）', en: 'Day Release dress', chapter: 1,
      how: [
        '主線〈一日解放〉遊艇派對前，跟 Kat 到臥室衣櫃',
        '棕、黑、金三款選一，任務完成後留在衣櫃；不影響劇情'
      ],
      source: 'multi',
      refs: ['https://framesgames.com/gta-6-lucia-outfits/', 'https://www.keengamer.com/articles/guides/gta-6-best-outfits-for-lucia-and-jason-and-where-to-get-them/']
    },
    {
      id: 'outfit-rusty-anchor', cat: 'outfit', keep: 'unknown', name: '傑森的 Rusty Anchor T 恤與帽子', en: 'Rusty Anchor shirt & cap', chapter: 1,
      deadline: '開始任務「Swamped」前',
      how: [
        '〈一日解放〉後 Cal 傳訊約喝酒，完成「Ring the Bell!」',
        '當晚最後要送 Cal 回家，之後可在 The Rusty Anchor 酒吧取得（有攻略說要花錢買）'
      ],
      source: 'multi',
      refs: ['https://www.theclick.gg/gta-6-missable-clothing-items/', 'https://gamerant.com/all-missable-content-chapter-1-gta-6/']
    },
    {
      id: 'outfit-tourist-wig', cat: 'outfit', keep: 'unknown', name: '露西亞白金短假髮偽裝', en: 'Tourist Trap disguise', chapter: 1,
      how: ['主線〈遊客陷阱〉中穿的偽裝：白金鮑伯假髮、白背心、深色長褲'],
      source: 'single',
      refs: ['https://framesgames.com/gta-6-lucia-outfits/']
    },
    {
      id: 'outfit-mallrats-gloves', cat: 'outfit', keep: 'save', name: '黑色手套（任務中存套裝）', en: 'Mall Rats gloves', chapter: 3,
      how: [
        'Billy 支線第三個任務「Mall Rats」',
        '跟著 Billy 約 8 秒、他問你要去哪時，進街上的服飾店把目前穿著存成套裝',
        '存完不要放棄或重來任務，穿著打完',
        '這是玩家發現的漏洞，更新 930.087.001 後是否仍有效未確認'
      ],
      source: 'single',
      refs: ['https://gtafits.com/guides/gta-6-glove-glitch']
    },
    {
      id: 'outfit-heist-disguise', cat: 'outfit', keep: 'unknown', name: '露西亞任務限定偽裝服',
      how: [
        '服裝資料庫列為任務限定：販毒集團搶劫裝（Cartel Heist）、BDC 防護衣、Mall Rats 連身服',
        '只查得到名稱，沒有取得步驟與保留方式'
      ],
      source: 'single',
      refs: ['https://gtafits.com/items/lucia/mission-exclusives']
    },
    {
      id: 'outfit-vercetti-shirt', cat: 'outfit', keep: 'unknown', name: '夏威夷衫彩蛋（致敬 Tommy）', en: 'Hawaiian Shirt (Teal Palms)',
      how: [
        '從 Key Lento 的 Badger R&D Tower 開始復古彩蛋',
        '依序啟動 12 座 LPL 變電站，再進哈姆雷特 T.H. Power Station 的傳送門'
      ],
      source: 'single',
      refs: ['https://www.keengamer.com/articles/guides/gta-6-best-outfits-for-lucia-and-jason-and-where-to-get-them/']
    },
    {
      id: 'outfit-edition-bonus', cat: 'outfit', keep: 'auto', name: '版本／預購特典服裝（有買才有）',
      how: [
        'Vintage Vice City Pack：第 3 章完成「Welcome to Vice City」後，到 Ocean Beach 的 Ocean View Hotel 取 \'55 Stanier，衣櫃就會出現',
        'Ultimate Edition 丹寧套裝：第 4 章開始時自動進衣櫃'
      ],
      source: 'multi',
      refs: ['https://howtovideogame.com/gta-6-lucia-outfits/', 'https://framesgames.com/gta-6-lucia-outfits/']
    },

    // ───────── 密碼與據點 ─────────
    {
      id: 'spot-gutterball', cat: 'spot', name: '霸道保齡球館保險箱', en: 'Gutterball Lanes', code: '1205',
      how: ['櫃檯側邊員工門進後方經理辦公室，辦公桌後方牆角儲物櫃旁', '現金 $1,200～$1,800、首飾、收藏卡片'],
      source: 'draft'
    },
    {
      id: 'spot-vamos', cat: 'spot', name: '巴默思偷車任務工具小屋', en: 'Declasse Vamos', code: '2704',
      how: [
        '目標車旁的木造工具小屋／車庫側門（如格雷森鎮東北方棚屋）',
        '其他點位的密碼看屋內掛曆紅圈、白板或後牆粉筆字',
        '屋內有備用車鑰匙，不必砸窗扣分紅'
      ],
      source: 'draft'
    },
    {
      id: 'spot-mc-bar', cat: 'spot', name: '終章幫飛車黨酒吧', en: 'Final Chapter MC', code: '1996',
      how: [
        '吧台右側員工通道進老大辦公室，酒櫃與文件櫃之間牆角',
        '動態事件的密碼看書桌紅帳本或值班白板',
        '現金 $2,000～$3,500、收藏卡片'
      ],
      source: 'draft'
    },
    {
      id: 'spot-nightblade', cat: 'spot', name: '摩西任務：暗夜之刃重機', en: 'Western Nightblade',
      how: [
        '安布羅西亞 Birch Street 終章幫倉庫一樓樓梯正下方（亮橙色重機）',
        '北側綠貨櫃翻牆或西南角爬梯潛入，先開右側大門再騎車',
        '送回蓋爾霍恩港摩西車行，基礎報酬 $6,310；越野性能差，走柏油路'
      ],
      source: 'draft'
    },

    // ───────── 限時事項 ─────────
    {
      id: 'task-errands', cat: 'task', name: '接露西亞前的 5 項差事', chapter: 1, deadline: '出發接露西亞出獄前',
      how: [
        '藍托礁島迷你超市買雜貨放皮卡車斗',
        '海貝理髮店換造型',
        '「海妖寶箱」珠寶店買 $475 項鍊（第 2 章會再用到）',
        '住宅巷子黃棚花攤買玫瑰',
        '「海牛之喜酒吧」找安迪，到旅行車後車廂拿露西亞衣服'
      ],
      source: 'draft'
    },
    {
      id: 'task-repair', cat: 'task', name: '修繕傑森家 3 處', chapter: 1, deadline: '出發接露西亞出獄前',
      how: ['漏水屋頂', '屋外平台欄杆（黃色電動釘槍）', '臥室石膏牆板：鎖螺絲、補接縫、上底漆與油漆'],
      source: 'draft'
    },
    {
      id: 'task-donnie-glasses', cat: 'task', keep: 'auto', name: '唐尼的金屬框墨鏡', chapter: 1, deadline: '處理唐尼的車之前',
      how: ['唐尼拖車內白色層架（另有攻略說在洗手台旁），拿取後戴上，會保留到第 2 章衣櫃'],
      source: 'multi',
      refs: ['https://www.theclick.gg/gta-6-missable-clothing-items/', 'https://gamerant.com/all-missable-content-chapter-1-gta-6/']
    },
    {
      id: 'task-savings', cat: 'task', name: '存滿 $5,000 家庭儲蓄', chapter: 1, deadline: '開始主線〈遊客陷阱〉前',
      how: [
        '第 2 章身上現金、床下藏匿處、支票帳戶全部歸零',
        '先把現金存進紅色 ATM，再轉到灰卡「家庭儲蓄」存滿 $5,000',
        '多的錢拿去買槍改槍（會留在武器櫃），不要改傑森皮卡',
        '衣服：早期有玩家回報過章後消失，有攻略指更新 930.087.001 已修正；保險起見別在第 1 章花大錢買'
      ],
      source: 'draft'
    },
    {
      id: 'task-meditation', cat: 'task', name: '露西亞碼頭冥想邀約', chapter: 1, deadline: '開始主線〈遊客陷阱〉前',
      how: ['某天早上露西亞靠在露台欄杆邀約時當場接受，永久增強專注力'],
      source: 'draft'
    },
    {
      id: 'task-books', cat: 'task', name: '傑森家 5 本書與雜誌', chapter: 1, deadline: '開始主線〈遊客陷阱〉前',
      how: [
        '樓下工具間工作台《釣魚達人》',
        '客廳靠電視餐桌《致命設計 第七章》',
        '客廳靠窗書桌《虎金部隊勇猛回憶錄》',
        '後露台陽傘桌《健身雜誌》',
        '臥室床頭《榮耀與鏡》'
      ],
      source: 'draft'
    },
    {
      id: 'task-lucia-sunglasses', cat: 'task', keep: 'unknown', name: '露西亞的太陽眼鏡', chapter: 1, deadline: '主線〈一日解放〉下樓前',
      how: [
        '上遊艇後先別下樓，沿中層甲板往船頭樓梯旁，與欄杆邊情侶對話',
        '有攻略指出任務結束後不會自動出現在衣櫃，請自行確認'
      ],
      source: 'multi',
      refs: ['https://www.theclick.gg/gta-6-missable-clothing-items/', 'https://gamerant.com/all-missable-content-chapter-1-gta-6/']
    },
    {
      id: 'task-andi-jacket', cat: 'task', keep: 'save', name: '安迪的外套', en: "Don't Trip! jacket", chapter: 1, deadline: '第 1 章結尾逃亡當下',
      how: [
        '不要自己跑或偷車，打電話請安迪接應',
        '躲探照燈上木紋旅行車後座，臨檢時躲毯子下，零曝光抵達醫院',
        '保留方法：穿著外套時到服飾店更衣室存成套裝',
        '存檔時機說法不一：第 2 章初，或「Girls\' Trip」後、回 Starlet Motel 前；建議越早存越好，並留一個手動存檔'
      ],
      source: 'multi',
      refs: ['https://gamesfuze.com/guides/gta-6-how-to-get-and-permanently-keep-lucias-dont-trip-jacket-2/', 'https://www.theclick.gg/gta-6-missable-clothing-items/']
    },

    // ───────── 支線與隨機事件 ─────────
    {
      id: 'side-mangrove', cat: 'side', name: '紅樹林先生隱藏支線', en: 'Mr. Mangrove',
      how: [
        '前置（可略）：過橋往左側沼澤見神秘生物，開專注追上並與雕像互動',
        '銀行帳戶解鎖後在銀行布告欄拿科克電話；晚上 7～8 點後到哈姆雷特旁找他',
        '拿樹枝砸貨車、跟無人機找巢穴，分頭開專注找生物，逃離野豬後領報酬',
        '隔天依簡訊互動 3 尊雕像（第 2 座先清鱷魚），每次回報科克',
        '隔天晚上搭直升機追捕，制伏後經歷幻覺（變青蛙吃蒼蠅 → 變蒼蠅飛向直升機）',
        '麻醉槍只有 1 發：開專注射紅樹林先生脖子，得 $10,000；離開房間前拿《紅心傑克》卡片'
      ],
      source: 'draft'
    },
    {
      id: 'side-breakdown', cat: 'side', name: '拋錨車與藏貨袋', chapter: 1,
      how: ['傑森家正對面直線開出，女車主後車廂有毒品藏貨袋（拿了會敵對）'],
      source: 'draft'
    },
    {
      id: 'side-captain', cat: 'side', keep: 'save', name:'醉酒老船長：魚槍與船長帽', chapter: 1,
      how: [
        '在服飾店旁鯨魚雕像幫人拍照後觸發',
        '到梅杜莎酒吧附近，拒絕全額改給 $5，尾隨到河邊撿魚槍（要存車庫）',
        '跟到船上擊倒拿船長帽（要回衣櫃儲存）'
      ],
      source: 'draft'
    },
    {
      id: 'side-tiger', cat: 'side', name: '泥地推車與後車廂老虎', chapter: 1,
      how: ['找科克路上幫忙推車可得腎上腺素', '打開後車廂會衝出老虎，可調查登錄動物圖鑑'],
      source: 'draft'
    }
  ],

  // 純參考資訊，不需要打勾
  tips: [
    {
      title: '車輛登記方式',
      list: [
        '摩西（第 2 章開放，蓋爾霍恩港僅 1 處）：第 1 次免費，只收無追蹤器車輛',
        'Pay \'n\' Spray（第 3 章才開放，全圖 19 間）：$2,500～$20,000 以上',
        '無追蹤器車直接開進室內車庫即免費儲存，但無保險、不能叫車',
        '分工：實用／防彈車花錢登記，收藏超跑直接停車庫'
      ]
    },
    {
      title: '蘭迪快速偷車法',
      list: [
        '傑森與露西亞一起上目標車，先別開上大馬路',
        '長按十字鍵右讓搭檔「留在原地等候」，自己下車',
        '用 RydeMe 或計程車設目的地蘭迪車庫，上車後切回「跟隨我」再快速旅行',
        '搭檔會連車一起傳送過來，直接交車'
      ]
    },
    {
      title: '無聲開鎖',
      list: [
        '開鎖槍：第 3 章〈安全詞 Safe Word〉取得',
        '傳統開鎖器：小海地或蓋爾霍恩港黑市購買（$250～$350）',
        '靠近後門別按 ○ 踹門；電子刷卡門用電擊槍打配電箱'
      ]
    },
    {
      title: '掃描點尋找',
      list: [
        '異常訊號用手機訊號掃描器 App；埋藏金屬用金屬探測器（L1 切換）',
        '常見位置：木棧道下方、礁石縫、廢棄漁船、灌木後小石堆',
        '訊號最強處短按 L3 + R3 可讓道具浮現輪廓'
      ]
    },
    {
      title: '服裝保存',
      list: [
        '任務服裝多半在任務結束後換回原本穿著，不代表永久解鎖',
        '可在衣櫃或服飾店更衣室把造型存成套裝（上限 10 或 15 組，說法不一）',
        '個人載具後車廂可放 5 套備用服裝'
      ]
    },
    {
      title: '支線提醒',
      list: [
        '有問號或人物縮寫的支線暫時不理不會永久消失',
        '露西亞閨蜜「安蒂」的入會費不是詐騙，後續報酬高於入會費'
      ]
    }
  ]
};
