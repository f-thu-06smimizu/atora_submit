/**
 * Atora - Route Database (Ancient & Modern Sages)
 * カテゴリー:
 * - Existence: 自己の在り方（縄文・仏教・孤独）
 * - Relation: 他者との繋がり（民俗学・神話・伝承）
 * - Labor: 生業と社会（芸術・民藝・理想郷）
 */
const routes = [
  // --- Existence (自己の在り方) ---
  {
    category: "Existence",
    name: "空海",
    location_name: "和歌山・高野山",
    experience_type: "ESOTERIC BUDDHISM",
    lat: 34.212,
    lng: 135.586,
    description:
      "真言密教の聖地。宇宙と自分が一体となる感覚を求めて。静寂の奥之院で、何千年も続く祈りの気配に触れ、自己の深淵を見つめます。",
    route_tips:
      "推奨：奥之院の早朝参拝 ＞ 宿坊での精進料理 ＞ 壇上伽藍での瞑想体験。",
  },
  {
    category: "Existence",
    name: "種田山頭火",
    location_name: "愛媛・道後温泉",
    experience_type: "SPA & ZEN",
    lat: 33.849,
    lng: 132.786,
    description:
      "「分け入っても分け入っても青い山」。放浪の俳人・山頭火が最後に辿り着いた松山の地。道後温泉の湯に浸かり、名もなき自分に戻る時間を。",
    route_tips:
      "推奨：道後温泉本館での湯治 ＞ 石手寺への散策 ＞ 郷土料理「鯛めし」で生命を養う。",
  },
  {
    category: "Existence",
    name: "南方熊楠",
    location_name: "和歌山・田辺",
    experience_type: "BIOLOGY & ECOLOGY",
    lat: 33.729,
    lng: 135.377,
    description:
      "粘菌のように境界のない世界を生きた天才。複雑な悩みも、大きな生命の循環（エコロジー）の中では小さな一部だと気づかされます。",
    route_tips:
      "推奨：南方熊楠顕彰館 ➔ 闘鶏神社参拝 ➔ 紀伊田辺の居酒屋で「知の交流」。",
  },
  {
    category: "Existence",
    name: "岡本太郎（縄文探求）",
    location_name: "長野・井戸尻考古館",
    experience_type: "JOMON SPIRIT",
    lat: 35.885,
    lng: 138.283,
    description:
      "縄文土器に生命の爆発を見出した太郎。教科書的な歴史ではなく、身体の奥底が震えるような縄文のエネルギーと対峙し、己の生命を再定義する旅。",
    route_tips:
      "推奨：井戸尻考古館で土器と対峙 ＞ 八ヶ岳の麓を歩く ＞ 尖石縄文考古館での「縄文のビーナス」拝観。",
  },

  // --- Relation (他者との繋がり) ---
  {
    category: "Relation",
    name: "柳田國男",
    location_name: "岩手・遠野",
    experience_type: "FOLKLORE",
    lat: 39.329,
    lng: 141.535,
    description:
      "『遠野物語』の舞台。目に見えない存在や、遠い祖先との繋がりを感じる地。孤独を感じた時、この地の深い静寂が根源的な繋がりを思い出させます。",
    route_tips:
      "推奨：カッパ淵での思索 ＞ 伝承園での昔話体験 ＞ ジンギスカンを囲む直会（なおらい）。",
  },
  {
    category: "Relation",
    name: "松尾芭蕉",
    location_name: "山形・立石寺（山寺）",
    experience_type: "HAIKU JOURNEY",
    lat: 38.312,
    lng: 140.437,
    description:
      "「閑さや岩にしみ入る蝉の声」。厳しい階段を登りきった先に見える景色は、余計な執着を削ぎ落とし、魂を透明にしてくれます。",
    route_tips:
      "推奨：1015段の階段登拝 ＞ 五大堂からの絶景 ＞ 門前での「力餅」で活力を得る。",
  },
  {
    category: "Relation",
    name: "折口信夫",
    location_name: "石川・能登（羽咋）",
    experience_type: "ANCIENT MYTH",
    lat: 36.891,
    lng: 136.786,
    description:
      "「マレビト」の思想を説いた学者。海のかなたから訪れる霊的な存在を待ちわびる海岸線で、現代人が忘れてしまった「異界との境界」を感じる。",
    route_tips:
      "推奨：気多大社への参拝 ＞ 折口信夫の歌碑巡り ＞ 能登の荒波を望む海岸での沈思黙考。",
  },
  {
    category: "Relation",
    name: "中沢新一",
    location_name: "山梨・大月",
    experience_type: "PHILOSOPHICAL HIKE",
    lat: 35.613,
    lng: 138.943,
    description:
      "地形に刻まれた人類の記憶を辿る。日常の背後に隠された「野生の思考」を取り戻し、人間以上のネットワークの中に自分を置き直す旅。",
    route_tips: "推奨：古道散策 ➔ 地元の神社参拝 ➔ 焚き火を囲んでの思索。",
  },

  // --- Labor (生業と社会) ---
  {
    category: "Labor",
    name: "岡本太郎（芸術）",
    location_name: "神奈川・川崎",
    experience_type: "ART & EXPLOSION",
    lat: 35.614,
    lng: 139.307,
    description:
      "「芸術は爆発だ」。社会の枠組みに疲れ、自分自身の「生」を爆発させたい時に。太郎のエネルギーが漲る空間で創造性を再点火します。",
    route_tips:
      "推奨：岡本太郎美術館 ＞ 宿河原の散策 ＞ 箱根 彫刻の森美術館への足を伸ばす。",
  },
  {
    category: "Labor",
    name: "北大路魯山人",
    location_name: "石川・山代温泉",
    experience_type: "CRAFT & GASTRONOMY",
    lat: 36.284,
    lng: 136.363,
    description:
      "自らの「生業」を極めたい時。器と食、そして温泉が織りなす「美の調和」が、仕事への妥協なき姿勢と愉しみを教えてくれます。",
    route_tips:
      "推奨：魯山人寓居跡「いろは草庵」 ＞ 九谷焼の窯元巡り ＞ 加賀の旬を味わう食事。",
  },
  {
    category: "Labor",
    name: "宮沢賢治",
    location_name: "岩手・花巻",
    experience_type: "COSMIC AGRICULTURE",
    lat: 39.386,
    lng: 141.107,
    description:
      "理想と現実の間で、農作業と詩作に生きた賢治。イーハトーブの風景が、社会の中で働くことの切なさと崇高さを教えてくれます。",
    route_tips:
      "推奨：宮沢賢治童話村 ➔ イギリス海岸での化石探し ➔ 山猫軒での食事。",
  },
];
