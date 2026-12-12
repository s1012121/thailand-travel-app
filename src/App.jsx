import {
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  Luggage,
  Maximize2,
  Plane,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Star,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const CATEGORIES = [
  { id: 'all', label: '全部詞彙', emoji: '📚' },
  { id: 'dishes', label: '必吃美食(有圖)', emoji: '🍲' },
  { id: 'cafe', label: '泰奶手搖(有圖)', emoji: '🧋' },
  { id: 'pronouns', label: '稱謂禮貌語尾', emoji: '🙏' },
  { id: 'numbers', label: '數字與泰銖', emoji: '🔢' },
  { id: 'basic', label: '基本救急', emoji: '👋' },
  { id: 'places', label: '入門地點', emoji: '🛕' },
  { id: 'spices', label: '辣度與調味', emoji: '🌶️' },
  { id: 'food', label: '點餐結帳', emoji: '🍜' },
  { id: 'spa', label: '泰式按摩美甲', emoji: '💆' },
  { id: 'transport', label: '機場與叫車', emoji: '🛺' },
  { id: 'shop', label: '購物殺價飯店', emoji: '🛍️' },
]

const INITIAL_WORDS = [
  // 🍲 必吃美食（含實拍圖片）
  {
    id: 'td1',
    category: 'dishes',
    zh: '泰式炒河粉',
    th: 'ผัดไทย',
    roman: 'Pad Thai',
    kk: '/pʰɑt tʰɑɪ/',
    homophone: '怕 泰',
    toneTip: '國民經典炒河粉，加蝦仁叫 Pad Thai Goong（怕泰貢）',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pad_thai.jpg?width=600',
  },
  {
    id: 'td2',
    category: 'dishes',
    zh: '冬蔭功（泰式酸辣蝦湯）',
    th: 'ต้มยำกุ้ง',
    roman: 'Tom Yum Goong',
    kk: '/tom jɑm kuŋ/',
    homophone: '東 陰 貢',
    toneTip: '加椰奶的濃郁版叫 Nam Khon（南空），清湯版叫 Nam Sai',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tom_yam_kung_maenam.jpg?width=600',
  },
  {
    id: 'td3',
    category: 'dishes',
    zh: '綠咖哩雞',
    th: 'แกงเขียวหวานไก่',
    roman: 'Gaeng Keow Wan Gai',
    kk: '/kɛŋ kʰiːəw wɑːn kɑɪ/',
    homophone: '根 橋 碗 改',
    toneTip: '雖帶甜味但後勁偏辣，配白飯（Khao Suay）最對味',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kaeng_khiao_wan_kai.jpg?width=600',
  },
  {
    id: 'td4',
    category: 'dishes',
    zh: '打拋豬肉飯',
    th: 'ผัดกะเพราหมูสับ',
    roman: 'Pad Kra Pao Moo Sap',
    kk: '/pʰɑt krɑ pʰrɑʊ muː sɑp/',
    homophone: '怕 嘎 拋 母 撒',
    toneTip: '加一顆炸荷包蛋請說「Kai Dao（改 刀）」',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phat_kaphrao_mu_sap.jpg?width=600',
  },
  {
    id: 'td5',
    category: 'dishes',
    zh: '泰北咖哩金麵（清邁必吃）',
    th: 'ข้าวซอยไก่',
    roman: 'Khao Soi Gai',
    kk: '/kʰɑːw sɔːɪ kɑɪ/',
    homophone: '靠 搜伊 改',
    toneTip: '清邁第一名招牌麵！濃郁椰奶咖哩配炸脆麵與酸菜',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Khao_soi_kai.jpg?width=600',
  },
  {
    id: 'td6',
    category: 'dishes',
    zh: '芒果糯米飯',
    th: 'ข้าวเหนียวมะม่วง',
    roman: 'Khao Niao Mamuang',
    kk: '/kʰɑːw niːəw mɑ muːəŋ/',
    homophone: '靠 鳥 媽 夢',
    toneTip: '香甜椰漿糯米配熟成芒果，夜市必吃甜點',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mango_Sticky_Rice_(9152382652).jpg?width=600',
  },
  {
    id: 'td7',
    category: 'dishes',
    zh: '涼拌青木瓜絲',
    th: 'ส้มตำไทย',
    roman: 'Som Tam Thai',
    kk: '/som tɑm tʰɑɪ/',
    homophone: '宋 丹 泰',
    toneTip: '點 Som Tam Thai 是花生蝦米版；若點 Som Tam Pla Ra 會加生醃魚露味道較重',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Som_tam_thai.JPG?width=600',
  },
  {
    id: 'td8',
    category: 'dishes',
    zh: '泰式海南雞飯',
    th: 'ข้าวมันไก่',
    roman: 'Khao Man Gai',
    kk: '/kʰɑːw mɑn kɑɪ/',
    homophone: '靠 曼 改',
    toneTip: '雞油香飯配嫩雞肉與特製豆瓣薑辣醬，不辣首選',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Khao_man_gai.jpg?width=600',
  },
  {
    id: 'td9',
    category: 'dishes',
    zh: '泰式船麵',
    th: 'ก๋วยเตี๋ยวเรือ',
    roman: 'Kuay Teow Reua',
    kk: '/kuːəɪ tiːəw rɯːə/',
    homophone: '軌 條 樂阿',
    toneTip: '湯頭濃郁帶五香與豬血香氣，碗小份量精緻常一次點兩三碗',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kuaitiao_ruea.jpg?width=600',
  },
  {
    id: 'td10',
    category: 'dishes',
    zh: '南薑椰奶雞湯（不辣酸甜湯）',
    th: 'ต้มข่าไก่',
    roman: 'Tom Kha Gai',
    kk: '/tom kʰɑː kɑɪ/',
    homophone: '東 卡 改',
    toneTip: '怕冬蔭功太辣的話，這道椰奶香茅雞湯溫潤超好喝',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tom_kha_kai.jpg?width=600',
  },

  // 🧋 泰奶手搖
  {
    id: 'tc1',
    category: 'cafe',
    zh: '泰式奶茶（冰）',
    th: 'ชาไทยเย็น',
    roman: 'Cha Thai Yen',
    kk: '/tʃʰɑː tʰɑɪ jen/',
    homophone: '茶 泰 煙',
    toneTip: '手標牌 ChaTraMue 必點！Yen 是冰、Ron 是熱',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thai_iced_tea.jpg?width=600',
  },
  {
    id: 'tc2',
    category: 'cafe',
    zh: '泰式檸檬紅茶',
    th: 'ชามะนาว',
    roman: 'Cha Manao',
    kk: '/tʃʰɑː mɑ nɑːw/',
    homophone: '茶 媽 鬧',
    toneTip: '酸甜清爽超解膩，不加奶的紅茶加新鮮青檸',
  },
  {
    id: 'tc3',
    category: 'cafe',
    zh: '新鮮椰子水',
    th: 'น้ำมะพร้าว',
    roman: 'Nam Maphrao',
    kk: '/nɑm mɑ pʰrɑːw/',
    homophone: '南 媽 拋',
    toneTip: '泰國香水椰子超甜，現剖一顆約 40～60 泰銖',
  },
  {
    id: 'tc4',
    category: 'cafe',
    zh: '少糖 / 微糖（手搖必備）',
    th: 'หวานน้อย',
    roman: 'Wan Noi',
    kk: '/wɑːn nɔːɪ/',
    homophone: '碗 諾伊',
    toneTip: '泰國飲料正常甜度非常甜，點飲料必加「Wan Noi」',
  },
  {
    id: 'tc5',
    category: 'cafe',
    zh: '少冰',
    th: 'น้ำแข็งน้อย',
    roman: 'Nam Khaeng Noi',
    kk: '/nɑm kʰɛŋ nɔːɪ/',
    homophone: '南 肯 諾伊',
    toneTip: '泰國冰塊通常裝滿整杯，想少冰就說這句',
  },

  // 🙏 稱謂與禮貌語尾
  {
    id: 'tp1',
    category: 'pronouns',
    zh: '禮貌語尾（女生說 / 男生說）',
    th: 'ค่ะ / ครับ',
    roman: 'Kha / Khrap',
    kk: '/kʰɑ̂ / kʰrɑ́p/',
    homophone: '卡（降調） / 卡布',
    toneTip: '泰語靈魂！女生句尾加 Kha、男生加 Khrap，禮貌度立刻滿分',
  },
  {
    id: 'tp2',
    category: 'pronouns',
    zh: '哥 / 姐（呼叫店員或略年長者）',
    th: 'พี่ครับ / พี่คะ',
    roman: 'Phi Khrap / Phi Kha',
    kk: '/pʰiː kʰrɑ́p / pʰiː kʰɑ̂/',
    homophone: '屁 卡布 / 屁 卡',
    toneTip: '在餐廳或市場叫店員，喊一聲「Phi（屁）」最道地親切',
  },
  {
    id: 'tp3',
    category: 'pronouns',
    zh: '弟弟 / 妹妹（呼叫較年輕店員）',
    th: 'น้อง',
    roman: 'Nong',
    kk: '/nɔːŋ/',
    homophone: '農',
    toneTip: '叫年輕服務生時用，語氣溫和友善',
  },
  {
    id: 'tp4',
    category: 'pronouns',
    zh: '沒關係 / 不用客氣',
    th: 'ไม่เป็นไร',
    roman: 'Mai Pen Rai',
    kk: '/mɑɪ pen rɑɪ/',
    homophone: '買 邊 來',
    toneTip: '泰國人最常講的口頭禪，代表隨和、放輕鬆',
  },
  {
    id: 'tp5',
    category: 'pronouns',
    zh: '好的 / 是的 / 對',
    th: 'ใช่ / ได้ค่ะ',
    roman: 'Chai / Dai Kha',
    kk: '/tʃʰɑɪ / dɑɪ kʰɑ̂/',
    homophone: '菜 / 戴 卡',
    toneTip: '同意或答應對方請求時說「Dai Kha（戴卡）」',
  },
  {
    id: 'tp6',
    category: 'pronouns',
    zh: '不是 / 不對',
    th: 'ไม่ใช่',
    roman: 'Mai Chai',
    kk: '/mɑɪ tʃʰɑɪ/',
    homophone: '買 菜',
    toneTip: '發現找錯錢或送錯餐時使用',
  },
  {
    id: 'tp7',
    category: 'pronouns',
    zh: '非常好吃！',
    th: 'อร่อยมาก',
    roman: 'Aroy Mak',
    kk: '/ɑ rɔːɪ mɑːk/',
    homophone: '阿 洛伊 罵',
    toneTip: '稱讚老闆料理好吃，對方會超開心',
  },
  {
    id: 'tp8',
    category: 'pronouns',
    zh: '賣完了（聽懂老闆說這句）',
    th: 'หมดแล้ว',
    roman: 'Mot Laew',
    kk: '/mot lɛːw/',
    homophone: '莫 了',
    toneTip: '排隊名店下午去聽到「Mot Laew」就是賣光啦',
  },

  // 🔢 數字與泰銖
  {
    id: 'tn1',
    category: 'numbers',
    zh: '1（一）',
    th: 'หนึ่ง',
    roman: 'Nueng',
    kk: '/nɯŋ/',
    homophone: '能',
    toneTip: '點一份通常會把 Nueng 放名詞後面，例如 Pad Thai nueng',
  },
  {
    id: 'tn2',
    category: 'numbers',
    zh: '2（二）',
    th: 'สอง',
    roman: 'Song',
    kk: '/sɔːŋ/',
    homophone: '松',
    toneTip: '兩份就說 Song（松）',
  },
  {
    id: 'tn3',
    category: 'numbers',
    zh: '3（三）',
    th: 'สาม',
    roman: 'Sam',
    kk: '/sɑːm/',
    homophone: '三（閉唇）',
    toneTip: '跟中文「三」發音幾乎一樣',
  },
  {
    id: 'tn4',
    category: 'numbers',
    zh: '4（四）',
    th: 'สี่',
    roman: 'Si',
    kk: '/siː/',
    homophone: '洗',
    toneTip: '音調低沉',
  },
  {
    id: 'tn5',
    category: 'numbers',
    zh: '5（五）',
    th: 'ห้า',
    roman: 'Ha',
    kk: '/hɑː/',
    homophone: '哈',
    toneTip: '泰文 555 寫作 ฮ่าๆๆ 就是哈哈哈大笑的意思',
  },
  {
    id: 'tn6',
    category: 'numbers',
    zh: '6（六）',
    th: 'หก',
    roman: 'Hok',
    kk: '/hok/',
    homophone: '齁（短促）',
    toneTip: '短促低音',
  },
  {
    id: 'tn7',
    category: 'numbers',
    zh: '7（七）',
    th: 'เจ็ด',
    roman: 'Chet',
    kk: '/tʃet/',
    homophone: '傑',
    toneTip: '類似英文 Jet 的發音',
  },
  {
    id: 'tn8',
    category: 'numbers',
    zh: '8（八）',
    th: 'แปด',
    roman: 'Paet',
    kk: '/pɛːt/',
    homophone: '北',
    toneTip: '低沉短音',
  },
  {
    id: 'tn9',
    category: 'numbers',
    zh: '9（九）',
    th: 'เก้า',
    roman: 'Kao',
    kk: '/kɑːw/',
    homophone: '告',
    toneTip: '9 在泰國是吉祥數字，代表步步高升',
  },
  {
    id: 'tn10',
    category: 'numbers',
    zh: '10（十）',
    th: 'สิบ',
    roman: 'Sip',
    kk: '/sip/',
    homophone: '洗（閉唇）',
    toneTip: '20 是 Yi-sip、30 是 Sam-sip',
  },
  {
    id: 'tn11',
    category: 'numbers',
    zh: '百（100 = Nueng Roi）',
    th: 'ร้อย',
    roman: 'Roi',
    kk: '/rɔːɪ/',
    homophone: '洛伊',
    toneTip: '100 泰銖約等於台幣 92～95 元，換算超直覺',
  },
  {
    id: 'tn12',
    category: 'numbers',
    zh: '千（1,000 = Nueng Phan）',
    th: 'พัน',
    roman: 'Phan',
    kk: '/pʰɑn/',
    homophone: '潘',
    toneTip: '買伴手禮或算大筆金額時使用',
  },

  // 👋 基本救急
  {
    id: 'tb1',
    category: 'basic',
    zh: '你好（萬用問候）',
    th: 'สวัสดีค่ะ / ครับ',
    roman: 'Sawasdee Kha / Khrap',
    kk: '/sɑ wɑt diː/',
    homophone: '薩 瓦 迪 卡 / 卡布',
    toneTip: '雙手合十點頭說這句，全泰國通用',
  },
  {
    id: 'tb2',
    category: 'basic',
    zh: '謝謝',
    th: 'ขอบคุณค่ะ / ครับ',
    roman: 'Khop Khun Kha / Khrap',
    kk: '/kʰɔːp kʰun/',
    homophone: '口 坤 卡 / 卡布',
    toneTip: '表達感謝必備',
  },
  {
    id: 'tb3',
    category: 'basic',
    zh: '不好意思 / 對不起',
    th: 'ขอโทษค่ะ / ครับ',
    roman: 'Khor Thot Kha / Khrap',
    kk: '/kʰɔː tʰoːt/',
    homophone: '口 偷 卡 / 卡布',
    toneTip: '借過、叫店員或道歉都用這句',
  },
  {
    id: 'tb4',
    category: 'basic',
    zh: '多少錢？',
    th: 'เท่าไหร่คะ / ครับ',
    roman: 'Tao Rai Kha / Khrap',
    kk: '/tʰɑʊ rɑɪ/',
    homophone: '套 來 卡 / 卡布',
    toneTip: '逛夜市問價錢第一句',
  },
  {
    id: 'tb5',
    category: 'basic',
    zh: '我聽不懂',
    th: 'ไม่เข้าใจ',
    roman: 'Mai Khao Jai',
    kk: '/mɑɪ kʰɑʊ tʃɑɪ/',
    homophone: '買 靠 ใจ（宰）',
    toneTip: '聽不懂對方講泰文時微笑說這句',
  },
  {
    id: 'tb6',
    category: 'basic',
    zh: '廁所在哪裡？',
    th: 'ห้องน้ำอยู่ที่ไหน',
    roman: 'Hong Nam Yu Thi Nai',
    kk: '/hɔŋ nɑm juː tʰiː nɑɪ/',
    homophone: '哄 南 優 替 乃',
    toneTip: '直接問「Hong Nam（哄南）」店員就會指方向',
  },
  {
    id: 'tb7',
    category: 'basic',
    zh: '不要了，謝謝（婉拒推銷）',
    th: 'ไม่เอา ขอบคุณค่ะ',
    roman: 'Mai Ao, Khop Khun Kha',
    kk: '/mɑɪ ɑʊ kʰɔːp kʰun/',
    homophone: '買 凹，口 坤 卡',
    toneTip: '遇到嘟嘟車或路邊推銷時，擺手微笑說這句',
  },

  // 🛕 入門地點
  {
    id: 'tpl1',
    category: 'places',
    zh: '餐廳 / 飯店',
    th: 'ร้านอาหาร / โรงแรม',
    roman: 'Ran Ahan / Rong Raem',
    kk: '/rɑːn ɑː hɑːn / roŋ rɛːm/',
    homophone: '藍 阿 韓 / 隆 蘭',
    toneTip: '跟司機說回飯店：Klap rong raem',
  },
  {
    id: 'tpl2',
    category: 'places',
    zh: '夜市 / 市場',
    th: 'ตลาดนัด / ตลาด',
    roman: 'Talat Nat / Talat',
    kk: '/tɑ lɑːt nɑt/',
    homophone: '打 辣 納',
    toneTip: '洽圖洽週末市集叫 Talat Chatuchak',
  },
  {
    id: 'tpl3',
    category: 'places',
    zh: '寺廟',
    th: 'วัด',
    roman: 'Wat',
    kk: '/wɑt/',
    homophone: '瓦',
    toneTip: '泰國寺廟開頭都是 Wat，例如 Wat Arun（鄭王廟）',
  },
  {
    id: 'tpl4',
    category: 'places',
    zh: '機場',
    th: 'สนามบิน',
    roman: 'Sanam Bin',
    kk: '/sɑ nɑːm bin/',
    homophone: '薩 南 賓',
    toneTip: '去機場叫車時跟司機確認：Pai Sanam Bin',
  },

  // 🌶️ 辣度與調味
  {
    id: 'ts1',
    category: 'spices',
    zh: '不要辣',
    th: 'ไม่เผ็ด',
    roman: 'Mai Phed',
    kk: '/mɑɪ pʰet/',
    homophone: '買 佩',
    toneTip: '泰國「小辣」就非常辣，完全不吃辣必說 Mai Phed',
  },
  {
    id: 'ts2',
    category: 'spices',
    zh: '微辣（一點點辣就好）',
    th: 'เผ็ดนิดหน่อย',
    roman: 'Phed Nid Noi',
    kk: '/pʰet nit nɔːɪ/',
    homophone: '佩 尼 諾伊',
    toneTip: '敢吃一點辣但不想噴火時說這句',
  },
  {
    id: 'ts3',
    category: 'spices',
    zh: '不要香菜（避雷必背！）',
    th: 'ไม่ใส่ผักชี',
    roman: 'Mai Sai Phak Chi',
    kk: '/mɑɪ sɑɪ pʰɑk tʃʰiː/',
    homophone: '買 賽 怕 奇',
    toneTip: '不吃香菜的人這句一定要按星號收藏！',
  },
  {
    id: 'ts4',
    category: 'spices',
    zh: '不要大蒜 / 不要蔥',
    th: 'ไม่ใส่กระเทียม / ต้นหอม',
    roman: 'Mai Sai Krathiam / Ton Hom',
    kk: '/mɑɪ sɑɪ krɑ tʰiːəm/',
    homophone: '買 賽 嘎 踢安 / 東 紅',
    toneTip: 'Mai Sai（買賽）就是「不要放……」的萬用句型',
  },

  // 🍜 點餐結帳
  {
    id: 'tf1',
    category: 'food',
    zh: '我要這個（指菜單點餐）',
    th: 'เอาอันนี้',
    roman: 'Ao An Ni',
    kk: '/ɑʊ ɑn niː/',
    homophone: '凹 安 尼',
    toneTip: '手指菜單圖片再說「Ao An Ni Kha」就能點完一桌菜',
  },
  {
    id: 'tf2',
    category: 'food',
    zh: '買單（結帳）！',
    th: 'เช็คบิล / เก็บตังค์',
    roman: 'Check Bin / Kep Tang',
    kk: '/tʃʰek bin / kep tɑŋ/',
    homophone: 'Check Bin / 給  당（當）',
    toneTip: '在曼谷或清邁餐廳舉手喊「Check Bin Kha」店員立刻就懂',
  },
  {
    id: 'tf3',
    category: 'food',
    zh: '外帶 / 內用',
    th: 'กลับบ้าน / ทานที่นี่',
    roman: 'Klap Ban / Than Thi Ni',
    kk: '/klɑp bɑːn / tʰɑːn tʰiː niː/',
    homophone: '嘎 辦 / 探 替 尼',
    toneTip: '夜市或小吃攤買東西時店員常會問這兩句',
  },

  // 💆 泰式按摩美甲
  {
    id: 'tsp1',
    category: 'spa',
    zh: '力道輕一點',
    th: 'เบาๆ หน่อย',
    roman: 'Bao Bao Noi',
    kk: '/bɑʊ bɑʊ nɔːɪ/',
    homophone: '包 包 諾伊',
    toneTip: '泰式按摩師折骨頭太大力時趕快喊這句！',
  },
  {
    id: 'tsp2',
    category: 'spa',
    zh: '力道重一點',
    th: 'หนักๆ หน่อย',
    roman: 'Nak Nak Noi',
    kk: '/nɑk nɑk nɔːɪ/',
    homophone: '納 納 諾伊',
    toneTip: '覺得按太輕沒感覺時說這句',
  },
  {
    id: 'tsp3',
    category: 'spa',
    zh: '好痛！ / 好舒服！',
    th: 'เจ็บ / สบายมาก',
    roman: 'Jeb / Sabaay Mak',
    kk: '/tʃep / sɑ bɑːɪ mɑːk/',
    homophone: '傑 / 薩 拜 罵',
    toneTip: '按到痛點喊「Jeb!」、按完稱讚師傅說「Sabaay Mak!」',
  },

  // 🚕 機場與叫車
  {
    id: 'ttr1',
    category: 'transport',
    zh: '請載我去……',
    th: 'ไป...',
    roman: 'Pai...',
    kk: '/pɑɪ/',
    homophone: '拜……',
    toneTip: '後面直接接地點名稱或指手機地圖給司機看',
  },
  {
    id: 'ttr2',
    category: 'transport',
    zh: '直走 / 左轉 / 右轉',
    th: 'ตรงไป / เลี้ยวซ้าย / เลี้ยวขวา',
    roman: 'Trong Pai / Liao Sai / Liao Khwa',
    kk: '/troŋ pɑɪ / liːəw sɑːɪ / liːəw kʰwɑː/',
    homophone: '東 拜 / 聊 賽 / 聊 誇',
    toneTip: '指揮計程車或雙條車司機方向超實用',
  },
  {
    id: 'ttr3',
    category: 'transport',
    zh: '停在這裡就可以了',
    th: 'จอดตรงนี้ครับ / ค่ะ',
    roman: 'Jot Trong Ni',
    kk: '/tʃɔːt troŋ niː/',
    homophone: '揪 東 尼',
    toneTip: '快到飯店或夜市門口想下車時說',
  },

  // 🛍️ 購物殺價飯店
  {
    id: 'tsh1',
    category: 'shop',
    zh: '算便宜一點可以嗎？（殺價神句）',
    th: 'ลดหน่อยได้ไหม',
    roman: 'Lot Noi Dai Mai',
    kk: '/lot nɔːɪ dɑɪ mɑɪ/',
    homophone: '洛 諾伊 戴 買',
    toneTip: '逛洽圖洽或夜市殺價必用，面帶微笑講成功率超高',
  },
  {
    id: 'tsh2',
    category: 'shop',
    zh: '可以刷卡嗎？',
    th: 'รับบัตรเครดิตไหม',
    roman: 'Rap Bat Credit Mai',
    kk: '/rɑp bɑt kʰreː dit mɑɪ/',
    homophone: '拉 巴 Credit 買',
    toneTip: '詢問店家能不能刷信用卡',
  },
  {
    id: 'tsh3',
    category: 'shop',
    zh: '我要辦理入住 / 可以寄放行李嗎？',
    th: 'เช็คอิน / ฝากกระเป๋าได้ไหม',
    roman: 'Check-in / Fak Krapao Dai Mai',
    kk: '/fɑːk krɑ pɑʊ dɑɪ mɑɪ/',
    homophone: '法 嘎 包 戴 買',
    toneTip: '飯店櫃檯寄放行李超好用',
  },
]

const PACKING_ITEMS = [
  { id: 'tpk1', icon: '🛂', title: '護照與 TDAC 泰國數位入境卡', note: '護照效期 6 個月以上；出發前 3 天內線上填報 TDAC 存截圖' },
  { id: 'tpk2', icon: '💵', title: '泰銖現鈔（含 20 / 50 銖小鈔）', note: '泰國常給 20～100 銖小費，換匯時記得多換幾張小面額' },
  { id: 'tpk3', icon: '📱', title: '手機綁定 Grab 與 Bolt 叫車', note: '曼谷用 Grab 最穩，清邁與芭達雅搭配 Bolt 叫車更划算' },
  { id: 'tpk4', icon: '📶', title: '泰國 eSIM 或實體網卡（AIS / True）', note: 'AIS 電信在市區與山區收訊最穩定' },
  { id: 'tpk5', icon: '👗', title: '過膝長裙／長褲與薄外套', note: '進大皇宮與寺廟嚴格規定不可露肩、不可穿短褲短裙' },
  { id: 'tpk6', icon: '💊', title: '腸胃藥、暈車藥與防蚊液', note: '吃路邊攤冰塊、搭雙條車或逛夜市防蚊必備' },
  { id: 'tpk7', icon: '🔌', title: '兩孔扁圓通用插座（電壓 220V）', note: '台灣手機與筆電充電器通常支援 100-240V，可直接插' },
  { id: 'tpk8', icon: '🕶️', title: '高係數防曬乳與墨鏡', note: '泰國全年日照強，戶外行程防曬必備' },
]

function LotusCorner() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 -right-2 h-24 w-24 text-[#C6A25E]/30"
    >
      <path
        d="M92 20C82 32 78 46 80 60C92 52 100 38 92 20Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M72 30C68 44 70 56 78 66C84 54 82 40 72 30Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M106 38C94 42 84 50 80 62C92 62 102 52 106 38Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="80" cy="68" r="3" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ThaiCultureIllustration({ type }) {
  if (type === 'wai') {
    return (
      <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
        <circle cx="40" cy="18" r="8" fill="#EBD9BC" stroke="#162A3A" strokeWidth="2" />
        <path d="M22 52C22 41 29 35 40 35C51 35 58 41 58 52" fill="#2A5878" stroke="#162A3A" strokeWidth="2" />
        <path
          d="M40 27L35 39L40 43L45 39L40 27Z"
          fill="#E0B463"
          stroke="#162A3A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (type === 'royal') {
    return (
      <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
        <path
          d="M22 42L26 24L34 32L40 18L46 32L54 24L58 42H22Z"
          fill="#E0B463"
          stroke="#162A3A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="22" y="42" width="36" height="6" rx="2" fill="#1D384C" stroke="#162A3A" strokeWidth="1.8" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
      <path d="M24 48L40 16L56 48H24Z" fill="#E8D8BE" stroke="#162A3A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 48L40 29L49 48" stroke="#C88A3B" strokeWidth="2" />
      <path d="M40 10V16" stroke="#162A3A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

const STORAGE_WORDS = 'thaigo_words_v1'
const STORAGE_STARS = 'thaigo_stars_v1'
const STORAGE_PACKING = 'thaigo_packing_v1'

export default function App() {
  const [activeTab, setActiveTab] = useState('words')

  const [words, setWords] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_WORDS)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_WORDS
    } catch {
      return INITIAL_WORDS
    }
  })

  const [starredIds, setStarredIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_STARS)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : ['tp1', 'tp2', 'ts1', 'ts3', 'tc1', 'td1', 'td5']
    } catch {
      return ['tp1', 'tp2', 'ts1', 'ts3', 'tc1', 'td1', 'td5']
    }
  })

  const [checkedPacking, setCheckedPacking] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_PACKING)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : ['tpk1', 'tpk3']
    } catch {
      return ['tpk1', 'tpk3']
    }
  })

  const [category, setCategory] = useState('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [query, setQuery] = useState('')
  const [speakingId, setSpeakingId] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [previewItem, setPreviewItem] = useState(null)
  const [failedImages, setFailedImages] = useState({})
  const [toast, setToast] = useState('')
  const audioRef = useRef(null)

  const [draft, setDraft] = useState({
    category: 'dishes',
    zh: '',
    th: '',
    roman: '',
    kk: '',
    homophone: '',
    toneTip: '',
    image: '',
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WORDS, JSON.stringify(words))
    } catch {
      // ignore
    }
  }, [words])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STARS, JSON.stringify(starredIds))
    } catch {
      // ignore
    }
  }, [starredIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PACKING, JSON.stringify(checkedPacking))
    } catch {
      // ignore
    }
  }, [checkedPacking])

  function notify(msg) {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2500)
  }

  function fallbackDeviceThai(cleanText, itemId) {
    if (!('speechSynthesis' in window)) {
      setSpeakingId(null)
      notify('連線忙碌，請點卡片右下「Google 翻譯」聽發音')
      return
    }
    const voices = window.speechSynthesis.getVoices()
    const thVoice = voices.find((v) => v.lang.toLowerCase().includes('th'))
    if (!thVoice) {
      setSpeakingId(null)
      notify('網路語音暫時忙碌，請點「Google 翻譯」聽發音')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.voice = thVoice
    utterance.lang = 'th-TH'
    utterance.rate = 0.85
    utterance.onend = () => setSpeakingId(null)
    utterance.onerror = () => setSpeakingId(null)
    setSpeakingId(itemId)
    window.speechSynthesis.speak(utterance)
  }

  function speakThai(item) {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    const cleanText = item.th.replace(/\.\.\./g, '').replace(/\//g, ' ')
    const audio = new Audio(`/api/tts?text=${encodeURIComponent(cleanText)}`)
    audioRef.current = audio
    setSpeakingId(item.id)

    audio.onended = () => setSpeakingId(null)
    audio.onerror = () => fallbackDeviceThai(cleanText, item.id)

    audio.play().catch(() => {
      fallbackDeviceThai(cleanText, item.id)
    })
  }

  function googleTranslateUrl(thText) {
    const cleanText = thText.replace(/\.\.\./g, '').replace(/\//g, ' ')
    return `https://translate.google.com/?sl=th&tl=zh-TW&text=${encodeURIComponent(cleanText)}&op=translate`
  }

  function toggleStar(id) {
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function togglePacking(id) {
    setCheckedPacking((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function handleAddWord(e) {
    e.preventDefault()
    if (!draft.zh.trim() || !draft.th.trim()) return
    const newItem = {
      id: `custom-${crypto.randomUUID().slice(0, 8)}`,
      category: draft.category,
      zh: draft.zh.trim(),
      th: draft.th.trim(),
      roman: draft.roman.trim() || '自訂拼讀',
      kk: draft.kk.trim() || '/自訂音標/',
      homophone: draft.homophone.trim() || '點擊右側聽發音',
      toneTip: draft.toneTip.trim() || '自訂筆記單字',
      image: draft.image.trim() || undefined,
      isCustom: true,
    }
    setWords((prev) => [newItem, ...prev])
    setStarredIds((prev) => [newItem.id, ...prev])
    setDraft({ category: 'dishes', zh: '', th: '', roman: '', kk: '', homophone: '', toneTip: '', image: '' })
    setShowAdd(false)
    notify(`已新增並加入必背：${newItem.zh}`)
  }

  function deleteWord(id) {
    setWords((prev) => prev.filter((w) => w.id !== id))
    setStarredIds((prev) => prev.filter((s) => s !== id))
    notify('已刪除該筆自訂單字')
  }

  function resetAll() {
    setWords(INITIAL_WORDS)
    setFailedImages({})
    setStarredIds(['tp1', 'tp2', 'ts1', 'ts3', 'tc1', 'td1', 'td5'])
    notify('已恢復預設泰語旅遊單字庫')
  }

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase()
    return words.filter((item) => {
      if (onlyStarred && !starredIds.includes(item.id)) return false
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return (
        item.zh.toLowerCase().includes(q) ||
        item.th.toLowerCase().includes(q) ||
        item.roman.toLowerCase().includes(q) ||
        item.homophone.toLowerCase().includes(q)
      )
    })
  }, [words, category, onlyStarred, starredIds, query])

  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-[#F7F2E8] pb-24 text-[#1E2933] shadow-2xl">
      {/* 頂部暹羅皇家藍綠畫報看板 */}
      <header className="sticky top-0 z-30 shadow-md">
        <div className="bg-gradient-to-r from-[#132533] via-[#1B364A] to-[#234760] px-4 pt-4 pb-3.5 text-white">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-serif text-xl font-bold tracking-wide text-[#E5BE73]">ThaiGo</span>
              <h1 className="mt-0.5 text-lg font-bold tracking-tight text-[#FAF6EE]">
                {activeTab === 'words' ? '泰語旅遊隨身卡' : '泰國隨身指南・避雷與行前'}
              </h1>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1.5">
                {activeTab === 'words' ? (
                  <button
                    type="button"
                    onClick={() => setShowAdd((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E5BE73]/50 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#F6DFB0] transition active:scale-95"
                  >
                    <Plus size={12} />
                    新增單字
                  </button>
                ) : null}
                <Plane size={19} className="text-[#E5BE73]" />
              </div>
              <span className="rounded-full bg-gradient-to-r from-[#E5BE73] to-[#C89643] px-2.5 py-0.5 text-[11px] font-bold text-[#132533] shadow-sm">
                曼谷・清邁自由行
              </span>
            </div>
          </div>
        </div>

        {/* 暖杏色詞庫狀態列 */}
        <div className="flex items-center justify-between border-b border-[#E3D9C7] bg-[#EFE7D8] px-4 py-2 text-xs font-semibold text-[#4E463D]">
          <span>
            🎯 {words.length} 個泰語實用詞｜已背 {starredIds.length} 詞
          </span>
          <span className="rounded-full bg-[#FCF9F3] px-2.5 py-0.5 text-[11px] font-bold text-[#1B364A] ring-1 ring-[#DDD2BE]">
            Google 泰語真人發音
          </span>
        </div>

        {/* 單字分頁專用搜尋與分類條 */}
        {activeTab === 'words' ? (
          <div className="border-b border-[#E5DCCD] bg-[#F7F2E8]/95 px-4 pt-2.5 pb-2.5 backdrop-blur-md">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8173]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋：炒河粉、不要香菜、泰奶、買單..."
                  className="w-full rounded-xl border border-[#DDD2C0] bg-[#FCF9F3] py-2 pr-3 pl-8 text-xs text-[#1E2933] placeholder-[#8C8173] shadow-sm outline-none focus:border-[#C89643]"
                />
              </div>
              <button
                type="button"
                onClick={() => setOnlyStarred((prev) => !prev)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold shadow-sm transition ${
                  onlyStarred
                    ? 'border-[#C89643] bg-[#E5BE73] text-[#132533]'
                    : 'border-[#DDD2C0] bg-[#FCF9F3] text-[#5C5349]'
                }`}
              >
                <Star size={13} className={onlyStarred ? 'fill-[#132533] text-[#132533]' : 'text-[#C89643]'} />
                必背
              </button>
            </div>

            <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-[#C87A45] to-[#D69B56] text-white shadow-sm'
                        : 'border border-[#E2D8C7] bg-[#FCF9F3] text-[#4F473E] hover:bg-[#EFE7D8]'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
      </header>

      {/* 分頁一：單字卡片列表 */}
      {activeTab === 'words' ? (
        <>
          {showAdd ? (
            <form
              onSubmit={handleAddWord}
              className="m-4 space-y-2.5 rounded-2xl border border-[#DFD3C1] bg-[#FCF9F3] p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#1B364A]">新增泰語單字卡</p>
                <button type="button" onClick={() => setShowAdd(false)} className="text-[#8A8178]">
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none"
                >
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.label}
                    </option>
                  ))}
                </select>
                <input
                  required
                  value={draft.zh}
                  onChange={(e) => setDraft({ ...draft, zh: e.target.value })}
                  placeholder="中文意思（必填）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#1B364A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={draft.th}
                  onChange={(e) => setDraft({ ...draft, th: e.target.value })}
                  placeholder="泰文（必填，如：ผัดไทย）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#1B364A]"
                />
                <input
                  value={draft.roman}
                  onChange={(e) => setDraft({ ...draft, roman: e.target.value })}
                  placeholder="英文拼音（如：Pad Thai）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#1B364A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={draft.kk}
                  onChange={(e) => setDraft({ ...draft, kk: e.target.value })}
                  placeholder="KK 音標（選填）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#1B364A]"
                />
                <input
                  value={draft.homophone}
                  onChange={(e) => setDraft({ ...draft, homophone: e.target.value })}
                  placeholder="中文諧音（選填）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#1B364A]"
                />
              </div>
              <input
                value={draft.image}
                onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                placeholder="美食圖片網址（選填）"
                className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-xs outline-none focus:border-[#1B364A]"
              />
              <input
                value={draft.toneTip}
                onChange={(e) => setDraft({ ...draft, toneTip: e.target.value })}
                placeholder="使用場景提醒（選填）"
                className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-xs outline-none focus:border-[#1B364A]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#1B364A] py-2.5 text-xs font-bold text-[#F6DFB0] hover:bg-[#132533]"
              >
                儲存並加入必背
              </button>
            </form>
          ) : null}

          <main className="space-y-3.5 px-4 pt-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#756B5E]">
              <span>目前顯示 {filteredWords.length} 張單字卡（美食圖可點擊放大）</span>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-full bg-[#FCF9F3] px-2.5 py-0.5 text-[#6B6256] ring-1 ring-[#E2D8C7]"
              >
                <RotateCcw size={10} />
                重置詞庫
              </button>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DCCD] bg-[#FCF9F3] px-5 py-12 text-center shadow-sm">
                <BookOpen size={24} className="mx-auto text-[#8C8173]" />
                <p className="mt-2 text-sm text-[#5C5349]">沒有符合條件的單字卡</p>
              </div>
            ) : (
              filteredWords.map((item) => {
                const isStarred = starredIds.includes(item.id)
                const isSpeaking = speakingId === item.id
                const catMeta = CATEGORIES.find((c) => c.id === item.category)
                const hasImage = Boolean(item.image) && !failedImages[item.id]

                return (
                  <article
                    key={item.id}
                    className="relative overflow-hidden rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-4 shadow-[0_6px_18px_rgba(27,54,74,0.06)] transition"
                  >
                    <LotusCorner />

                    <div className="relative flex items-center justify-between gap-3">
                      {/* 美食實拍縮圖（可點擊放大給老闆看） */}
                      {hasImage ? (
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          aria-label={`放大查看 ${item.zh} 照片`}
                          className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#DFD3C1] bg-[#EFE7D8] shadow-sm transition active:scale-95"
                        >
                          <img
                            src={item.image}
                            alt={item.zh}
                            loading="lazy"
                            onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <span className="absolute right-1 bottom-1 grid h-5 w-5 place-items-center rounded-full bg-[#132533]/80 text-white backdrop-blur-xs">
                            <Maximize2 size={10} />
                          </span>
                        </button>
                      ) : null}

                      {/* 中間主要文字資訊區 */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-md bg-[#EFE7D8] px-2 py-0.5 text-[10px] font-bold text-[#5C5349]">
                            {catMeta?.emoji} {catMeta?.label}
                          </span>
                          {item.isCustom ? (
                            <button
                              type="button"
                              onClick={() => deleteWord(item.id)}
                              className="rounded p-0.5 text-[#A63A3A] hover:bg-[#FDECEC]"
                              aria-label="刪除自訂單字"
                            >
                              <Trash2 size={12} />
                            </button>
                          ) : null}
                        </div>

                        <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#132533]">{item.th}</h2>
                        <p className="text-xs font-bold text-[#2B5876]">{item.roman}</p>

                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-mono text-[11px] text-[#73685B]">{item.kk}</span>
                          <span className="rounded bg-[#E6EFF5] px-1.5 py-0.5 text-[11px] font-bold text-[#1B364A]">
                            {item.homophone}
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-bold text-[#1E2933]">{item.zh}</p>
                      </div>

                      {/* 右側金色音波發音圓鈕 ＋ 必背標籤 */}
                      <div className="flex shrink-0 flex-col items-center gap-2">
                        <div className="flex items-center gap-1">
                          {!hasImage ? (
                            <div className="flex h-6 items-center gap-0.5" aria-hidden="true">
                              <span
                                className={`w-0.5 rounded-full bg-[#C89643] transition-all ${
                                  isSpeaking ? 'h-4 animate-pulse' : 'h-2 opacity-60'
                                }`}
                              />
                              <span
                                className={`w-0.5 rounded-full bg-[#C89643] transition-all ${
                                  isSpeaking ? 'h-6 animate-pulse' : 'h-3.5 opacity-80'
                                }`}
                              />
                              <span
                                className={`w-0.5 rounded-full bg-[#C89643] transition-all ${
                                  isSpeaking ? 'h-3 animate-pulse' : 'h-2 opacity-60'
                                }`}
                              />
                            </div>
                          ) : null}

                          <button
                            type="button"
                            onClick={() => speakThai(item)}
                            aria-label={`播放 ${item.roman} 發音`}
                            className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#E5BE73] to-[#C69343] text-white shadow-md ring-4 ring-[#F3E9D6] transition active:scale-90 ${
                              isSpeaking ? 'scale-105 ring-[#E5BE73]/50' : ''
                            }`}
                          >
                            <Volume2 size={20} strokeWidth={2.3} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleStar(item.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                            isStarred
                              ? 'bg-[#F3E6CE] text-[#9A6B21] ring-1 ring-[#E5BE73]'
                              : 'bg-[#F1ECE2] text-[#8C8173]'
                          }`}
                        >
                          <Star
                            size={11}
                            className={isStarred ? 'fill-[#D49635] text-[#D49635]' : 'text-[#B3A899]'}
                          />
                          必背
                        </button>
                      </div>
                    </div>

                    {/* 底部小撇步與 Google 翻譯直連 */}
                    <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-[#EDE5D7] pt-2.5 text-[11px]">
                      <span className="line-clamp-1 rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[#5E5448]">
                        💡 {item.toneTip}
                      </span>
                      <a
                        href={googleTranslateUrl(item.th)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-bold text-[#1B364A] hover:underline"
                      >
                        Google 翻譯
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </article>
                )
              })
            )}
          </main>
        </>
      ) : (
        /* 分頁二：泰國文化禁忌與打包清單 */
        <main className="space-y-5 px-4 pt-4">
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert size={18} className="text-[#C87A45]" />
              <h2 className="text-base font-bold text-[#132533]">泰國文化與旅遊避雷須知</h2>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-2.5 text-center shadow-sm">
                <ThaiCultureIllustration type="wai" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  合十禮與句尾加 Kha / Khrap
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-2.5 text-center shadow-sm">
                <ThaiCultureIllustration type="royal" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  尊重皇室：不踩掉落的泰銖鈔票
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-2.5 text-center shadow-sm">
                <ThaiCultureIllustration type="temple" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  進寺廟脫鞋、裙褲過膝不露肩
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-4 text-xs leading-6 text-[#4F473E] shadow-sm">
              <p>
                <strong className="text-[#132533]">• 頭為神聖、腳為低賤：</strong>
                切勿隨意摸當地小孩的頭；坐著時腳底不要對著佛像或他人，也不要用腳指東西。
              </p>
              <p>
                <strong className="text-[#132533]">• 僧侶禮儀：</strong>
                泰國僧侶嚴守戒律，女性在路上或大眾運輸上切勿碰觸到僧侶的身體與袈裟。
              </p>
              <p>
                <strong className="text-[#132533]">• 小費給鈔票不給硬幣：</strong>
                泰國習慣把硬幣給乞討者，給按摩師、行李員或床頭小費時請給紙鈔（20～100 泰銖）。
              </p>
            </div>
          </section>

          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Luggage size={18} className="text-[#C87A45]" />
                <h2 className="text-base font-bold text-[#132533]">
                  泰國行前打包清單（已完成 {checkedPacking.length}/{PACKING_ITEMS.length}）
                </h2>
              </div>
            </div>

            <div className="space-y-2">
              {PACKING_ITEMS.map((item) => {
                const checked = checkedPacking.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePacking(item.id)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] px-3.5 py-3 text-left shadow-sm transition active:scale-[0.99]"
                  >
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                        checked
                          ? 'border-[#1B364A] bg-[#1B364A] text-white'
                          : 'border-[#C7B9A5] bg-white text-transparent'
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-bold ${
                          checked ? 'text-[#8C8173] line-through' : 'text-[#1E2933]'
                        }`}
                      >
                        {item.icon} {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#756B5E]">{item.note}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        </main>
      )}

      {/* 美食大圖點餐彈窗 */}
      {previewItem ? (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overflow-hidden rounded-3xl border border-[#DFD3C1] bg-[#FCF9F3] shadow-2xl"
          >
            <div className="relative h-64 w-full bg-[#EFE7D8]">
              <img src={previewItem.image} alt={previewItem.zh} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="關閉大圖"
                className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 text-center">
              <p className="text-xs font-semibold text-[#756B5E]">{previewItem.zh}</p>
              <h3 className="mt-1 text-3xl font-extrabold text-[#132533]">{previewItem.th}</h3>
              <p className="mt-0.5 text-sm font-bold text-[#2B5876]">{previewItem.roman}</p>
              <p className="mt-1 text-sm font-bold text-[#C87A45]">諧音：{previewItem.homophone}</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => speakThai(previewItem)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B364A] py-3 text-xs font-bold text-[#F6DFB0] active:scale-95"
                >
                  <Volume2 size={16} />
                  播放給老闆聽
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-xl border border-[#DDD2C0] bg-white py-3 text-xs font-bold text-[#1E2933]"
                >
                  關閉視窗
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 底部原生 App 感導覽列 */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 mx-auto max-w-md border-t border-[#E2D8C7] bg-[#FCF9F3]/95 px-6 py-2.5 backdrop-blur-md">
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('words')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
              activeTab === 'words' ? 'text-[#132533]' : 'text-[#8C8173]'
            }`}
          >
            <BookOpen size={18} className={activeTab === 'words' ? 'text-[#1B364A]' : 'text-[#A69B8D]'} />
            <span>泰語單字卡</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
              activeTab === 'guide' ? 'text-[#132533]' : 'text-[#8C8173]'
            }`}
          >
            <Compass size={18} className={activeTab === 'guide' ? 'text-[#C89643]' : 'text-[#A69B8D]'} />
            <span>禁忌與行前</span>
          </button>
        </div>
      </nav>

      {toast ? (
        <div className="fixed bottom-18 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#132533] px-4 py-2 text-xs font-medium text-[#F6DFB0] shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
