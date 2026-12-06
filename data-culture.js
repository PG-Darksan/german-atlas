/* ==========================================================================
   ドイツ語＆ドイツ文化アトラス（Deutsch Atlas）— 文化・主要12都市・クイズデータ
   ========================================================================== */

window.DEUTSCH_CULTURE_DATA = {
  /* ------------------------------------------------------------------------
     1. ドイツの文化・暮らし・習慣ガイド（8大テーマ）
     ------------------------------------------------------------------------ */
  cultureTopics: [
    {
      id: "food",
      cat: "food",
      catLabel: "食文化",
      title: "パン・ビール・冷たい夕食（Abendbrot）",
      deSub: "Brotkultur, Bier & Abendbrot",
      summary:
        "ドイツは3,000種類以上のパンを誇る世界有数のパン大国で、その職人文化はユネスコ無形文化遺産に登録されている。ライ麦配合のずっしりしたサワードウ（Sauerteigbrot）や、塩が効いたラウゲンプレッツェル（Laugenbrezel）は毎日パン屋で買うのが定番。1516年の「ビール純粋令（Reinheitsgebot）」以来、水・麦芽・ホップ・酵母だけで造る地域ビールが各地に根付いている。",
      detail:
        "家庭では温かい食事を昼にとり、夜は火を使わず黒パン・チーズ・ハム・ピクルスを並べる「アーベントブロート（Abendbrot＝夜のパン）」が習慣。午後3〜4時頃の「コーヒーとケーキ（Kaffee und Kuchen）」も大切な団らんの時間",
      tip: "レストランで水を頼むとデフォルトで「炭酸水（mit Gas）」が出ることが多い。普通の水は「stilles Wasser（シュティレス ヴァッサー）」と伝える",
      terms: [
        { de: "das Abendbrot", jp: "冷たい夕食（夜のパン）" },
        { de: "das Reinheitsgebot", jp: "ビール純粋令（1516年）" },
        { de: "Kaffee und Kuchen", jp: "午後のコーヒーとケーキ" }
      ]
    },
    {
      id: "sunday",
      cat: "life",
      catLabel: "生活ルール",
      title: "日曜の静寂法（Sonntagsruhe）とプファント（Pfand）",
      deSub: "Ruhezeit & Pfandsystem",
      summary:
        "日曜・祝日はスーパーもデパートも原則すべて休業（閉店法・日曜休息権）。開いているのは駅構内の店舗・レストラン・一部のパン屋やガソリンスタンドだけ。日曜や夜間（22時〜翌6時）は「静寂時間（Ruhezeit）」とされ、掃除機・芝刈り・ガラス瓶リサイクル投函などの騒音も控えるのがマナー。",
      detail:
        "環境先進国ならではの容器デポジット制度「プファント（Pfand）」。ペットボトルや缶を買うと0.25ユーロ（瓶は0.08〜0.15ユーロ）が上乗せされ、スーパーの回収機（Pfandautomat）に入れると現金や買い物に使えるレシートが返ってくる",
      tip: "土曜の夕方までに日曜分の食材・飲み物を買っておくのが鉄則。飲み終わったペットボトルは潰さずに（バーコードを読ませるため）スーパーの回収機へ持っていく",
      terms: [
        { de: "die Ruhezeit", jp: "静寂時間（騒音厳禁）" },
        { de: "das Pfand", jp: "容器デポジット制度" },
        { de: "der Flohmarkt", jp: "日曜の定番・蚤の市" }
      ]
    },
    {
      id: "rail",
      cat: "life",
      catLabel: "移動と交通",
      title: "改札のない信用乗車とドイツ鉄道（DB）・アウトバーン",
      deSub: "Deutsche Bahn, ICE & Autobahn",
      summary:
        "ドイツの鉄道・地下鉄（Uバーン）・トラム・バスには自動改札がない。切符を買ってそのままホームへ入る「信用乗車方式」で、車内では私服の検札員が不意にチェックに来る。紙の切符はホームの打刻機で日時を刻印（entwerten）しないと無賃乗車扱いとなり、60ユーロ以上の罰金が科される。",
      detail:
        "都市間高速鉄道 ICE は最高時速300kmで主要都市を直結。月額定額で全国の普通列車・バス・地下鉄が乗り放題の「Deutschlandticket（ドイツチケット）」も人気。高速道路アウトバーン（Autobahn）は一部区間で速度無制限（推奨130km/h）として有名だが、追い越し車線の厳格なルールが徹底されている。",
      tip: "歩道脇に赤や石畳の色違いで設けられた「自転車専用レーン（Radweg）」に入ると、猛スピードの自転車にベルを鳴らされる。歩く位置に注意",
      terms: [
        { de: "entwerten", jp: "切符に打刻（刻印）する" },
        { de: "die Verspätung", jp: "列車の遅延" },
        { de: "die Autobahn", jp: "高速道路（アウトバーン）" }
      ]
    },
    {
      id: "festivals",
      cat: "season",
      catLabel: "四季の祭り",
      title: "クリスマスマーケット・オクトーバーフェスト・カーニバル",
      deSub: "Weihnachtsmarkt, Oktoberfest & Karneval",
      summary:
        "長く暗い冬を温かい光で彩る、11月下旬〜12月24日頃に全国2,500か所以上で開かれるクリスマスマーケット（Weihnachtsmarkt）。スパイス香るホットワイン「グリューワイン（Glühwein）」を都市ごとの限定陶器マグで飲み、焼きソーセージや焼きアーモンドを楽しむ",
      detail:
        "秋にはミュンヘンで世界最大のビール祭り「オクトーバーフェスト（Oktoberfest）」が開かれ、民族衣装ディアンドルやレーダーホーゼン姿の人々で賑わう。冬〜早春にはケルンやマインツで「第5の季節」と呼ばれるカーニバル（Karneval / Fasching）が街全体を仮装パレードで包む",
      tip: "グリューワインにはマグカップ代（Pfand 3〜5ユーロ前後）が含まれる。返却すれば返金され、気に入ればそのまま土産に持ち帰れる",
      terms: [
        { de: "der Weihnachtsmarkt", jp: "クリスマスマーケット" },
        { de: "der Glühwein", jp: "スパイス入りホットワイン" },
        { de: "der Karneval", jp: "カーニバル（謝肉祭）" }
      ]
    },
    {
      id: "arts",
      cat: "arts",
      catLabel: "芸術・思想",
      title: "「詩人と思想家の国」— 音楽・哲学・バウハウス",
      deSub: "Dichter, Denker, Musik & Bauhaus",
      summary:
        "ドイツは「詩人と思想家の国（Das Land der Dichter und Denker）」と称される。バッハ、ベートーヴェン、シューマン、ブラームス、ワーグナーといったクラシック音楽の巨匠、ゲーテやシラーの文学、カント・ヘーゲル・ニーチェらの哲学は世界の教養の土台となった",
      detail:
        "20世紀にはワイマールとデッサウを拠点とした総合造形学校「バウハウス（Bauhaus）」が誕生。「形態は機能に従う」という理念は現代のミニマルデザイン・建築・タイポグラフィ・プロダクトデザインに決定的な影響を与えた。国内には80以上の常設オーケストラや歌劇場があり、市民が普段着で気軽に芸術を楽しむ。",
      tip: "美術館・博物館は月曜休館が多い一方、日曜に入場料が1ユーロになったり無料開放日を設ける都市もある。事前に公式サイトで開館曜日を確認するとお得",
      terms: [
        { de: "das Bauhaus", jp: "バウハウス（近代デザイン運動）" },
        { de: "die Philharmonie", jp: "フィルハーモニー（コンサートホール）" },
        { de: "die Romantik", jp: "ドイツ・ロマン主義" }
      ]
    },
    {
      id: "work",
      cat: "society",
      catLabel: "仕事と人間関係",
      title: "定時後の自由（Feierabend）と率直なコミュニケーション",
      deSub: "Feierabend, Urlaub & Direktheit",
      summary:
        "ドイツの労働文化は「仕事と私生活の明確な切り分け」が特徴。法律で有給休暇が保障され、夏に2〜3週間まとめて長期休暇（Urlaub）を取ることも一般的。仕事が終われば「Feierabend!」と切り替え、家族や趣味の時間を大切にする。",
      detail:
        "人間関係では遠回しな表現より、事実と意見をストレートに伝える「率直さ（Direktheit）」が誠実さの証とされる。はっきりした物言いに驚く日本人も多いが、個人への攻撃ではなく「本音を尊重するフェアな対話」と理解すると付き合いやすい。飲食店では合計額の5〜10%程度のチップ（Trinkgeld）を払うのが習慣。",
      tip: "相手の呼び方には丁寧な「Sie（あなた）」と親しい「du（君）」の2種類がある。初対面の大人には必ず Sie を使い、相手から「du で話そう（Wir können uns duzen）」と提案されてから切り替えるのが礼儀",
      terms: [
        { de: "der Feierabend", jp: "退勤後の自由時間" },
        { de: "das Trinkgeld", jp: "チップ（5〜10%が目安）" },
        { de: "duzen / siezen", jp: "duで呼ぶ / Sieで呼ぶ" }
      ]
    },
    {
      id: "craft",
      cat: "society",
      catLabel: "職人・環境",
      title: "マイスター制度と徹底した環境・ゴミ分別文化",
      deSub: "Meisterbrief & Mülltrennung",
      summary:
        "ドイツのものづくりを支えるのが国家資格「マイスター制度（Meister）」。パン職人、時計職人、自動車整備士、楽器製作家、靴職人まで、徒弟（Azubi）→職人（Geselle）→親方（Meister）という教育ルートが確立され、職人が高い社会的尊敬を受けている",
      detail:
        "環境意識も高く、家庭のゴミは「包装プラ（黄）」「紙（青）」「生ゴミ（茶）」「その他（黒）」、街角のガラス瓶コンテナも「白・緑・茶」と色別に分別する。ドラッグストア（dm や Rossmann）やオーガニック専門スーパー（Bio-Markt）の充実もドイツ生活の魅力",
      tip: "土産探しならドラッグストア「dm」や「Rossmann」が便利。ドイツ発のオーガニックコスメ、ハーブティー、発泡ビタミンタブレット、ニベア限定品が手頃な価格で揃う",
      terms: [
        { de: "der Meister", jp: "国家資格の親方・熟練職人" },
        { de: "die Mülltrennung", jp: "ゴミの徹底分別" },
        { de: "Bio", jp: "オーガニック（有機栽培認証）" }
      ]
    },
    {
      id: "regions",
      cat: "history",
      catLabel: "歴史と地域性",
      title: "16連邦州の多中心国家 — 方言と挨拶のグラデーション",
      deSub: "16 Bundesländer & Regionale Vielfalt",
      summary:
        "ドイツは1871年の統一まで多数の王国・公国・自由都市に分かれていた（神聖ローマ帝国）ため、首都ベルリンへの一極集中がなく、金融はフランクフルト、港湾貿易はハンブルク、ハイテク＆文化はミュンヘン、自動車はシュトゥットガルトと機能が分散している",
      detail:
        "この歴史ゆえに16の連邦州（Bundesländer）ごとに料理・ビール・気質・挨拶が大きく異なる。1989年のベルリンの壁崩壊と1990年の東西再統一を経て、現在はヨーロッパ連合（EU）の中心国として多様性と歴史的記憶（Erinnerungskultur）に向き合い続けている",
      tip: "地域別の挨拶を覚えると現地で喜ばれる。北部（ハンブルク・ブレーメン）は一日中「Moin!（モイン）」、南部（ミュンヘンなどバイエルン）は「Grüß Gott!（グリュース ゴット）」や「Servus!（ゼルヴス）」",
      terms: [
        { de: "das Bundesland", jp: "連邦州（全16州）" },
        { de: "Moin! / Servus!", jp: "北部の挨拶 / 南部の挨拶" },
        { de: "die Wiedervereinigung", jp: "東西ドイツ再統一（1990年）" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     2. 日本とドイツの文化比較テーブル
     ------------------------------------------------------------------------ */
  jpDeComparison: [
    {
      axis: "時間の正確さ・約束",
      jp: "分単位の厳密な定時運行と「5分前行動」が美徳。",
      de: "約束やビジネスでは「Pünktlichkeit（時間厳守）」を重んじる。ただし長距離鉄道（DB）は近年遅延が多めなので余裕を持った乗換計画が大切。"
    },
    {
      axis: "コミュニケーション",
      jp: "空気を読み、遠回しに配慮するハイコンテキスト文化。",
      de: "結論と理由を明確に述べるローコンテキスト文化（Direktheit）。「Nein（いいえ）」をはっきり伝えても失礼にならない。"
    },
    {
      axis: "日曜・祝日の過ごし方",
      jp: "商業施設やコンビニが年中無休で営業し、買い物が便利。",
      de: "スーパーや商業施設は原則休業（Sonntagsruhe）。公園の散歩、カフェ、家族との食事、蚤の市など静かな休息日として楽しむ。"
    },
    {
      axis: "飲食店の注文と会計",
      jp: "お冷無料・レジ会計・チップ不要・呼び出しボタンあり。",
      de: "水は有料（炭酸有無を選択）。テーブル会計が基本で、5〜10%のチップを合計額に上乗せして渡す。店員とはアイコンタクトで合図。"
    },
    {
      axis: "ものづくり・職人観",
      jp: "「匠・職人技」や改善（Kaizen）による精緻な品質追求。",
      de: "国家資格「マイスター制度」と堅牢・長寿命な設計思想（Made in Germany）。修理して長く使う文化が根強い。"
    },
    {
      axis: "住居と換気（Lüften）",
      jp: "靴を脱いで上がり、季節に応じてエアコンを活用。",
      de: "断熱・気密性が非常に高く、窓を全開にして短時間で空気を入れ替える「衝撃換気（Stoßlüften）」を毎日欠かさない。室内では靴を脱ぐ家庭が多数派。"
    }
  ],

  /* ------------------------------------------------------------------------
     3. ドイツ主要12都市ガイド（インタラクティブSVG地図座標付き）
        SVG viewBox="0 0 460 560" に合わせた地理的座標 (x, y)
     ------------------------------------------------------------------------ */
  cities: [
    {
      id: "berlin",
      nameJp: "ベルリン",
      nameDe: "Berlin",
      region: "ost",
      regionLabel: "東部・首都（都市州）",
      state: "ベルリン州（都市州）",
      population: "約375万人",
      greeting: "Hallo! / Tach!",
      x: 345,
      y: 193,
      labelDx: 10,
      labelDy: 4,
      anchor: "start",
      tagline: "歴史の記憶と最先端アート・スタートアップが交差する自由の首都",
      overview:
        "プロイセン王国の王都から、第二次世界大戦と東西冷戦の象徴「ベルリンの壁」、1989年の壁崩壊を経て再生したドイツの首都。ヨーロッパ随一の博物館群と、世界中のアーティストや起業家が集う自由でクリエイティブな空気が同居する大都市",
      landmarks: [
        { name: "ブランデンブルク門（Brandenburger Tor）", desc: "東西統一の象徴となった新古典主義の凱旋門。" },
        { name: "博物館島（Museumsinsel）", desc: "世界遺産。ペルガモン博物館や新博物館など5大博物館が集結" },
        { name: "イーストサイド・ギャラリー", desc: "残存するベルリンの壁1.3kmに世界の画家が描いた野外美術館" },
        { name: "連邦議会議事堂（Reichstag）", desc: "ノーマン・フォスター設計のガラスドームから街を一望（要事前予約）" }
      ],
      foods: [
        { name: "カリーヴルスト（Currywurst）", desc: "焼きソーセージに特製トマトソースとカレー粉をかけたベルリン発祥のソウルフード" },
        { name: "ドネルケバブ（Döner Kebap）", desc: "トルコ系移民によってベルリンで現在のサンドスタイルが完成した国民的ファストフード" },
        { name: "ベルリーナー（Pfannkuchen）", desc: "ジャム入りのふわふわ揚げドーナツ（ベルリン地元では Pfannkuchen と呼ぶ）" }
      ],
      travelTip: "市内交通はSバーン・Uバーン・トラム・バスが24時間網羅（ゾーンABでほぼ全域カバー）。ミュンヘンまでICE直通で約4時間、ハンブルクまで約1時間45分"
    },
    {
      id: "munich",
      nameJp: "ミュンヘン",
      nameDe: "München",
      region: "sued",
      regionLabel: "南部・バイエルン",
      state: "バイエルン州",
      population: "約151万人",
      greeting: "Grüß Gott! / Servus!",
      x: 276,
      y: 462,
      labelDx: 10,
      labelDy: 4,
      anchor: "start",
      tagline: "ビアガーデンとアルプスの風、王家の気品が薫る南ドイツの華",
      overview:
        "バイエルン州の州都で、ドイツで最も暮らしやすい都市の一つとして人気の南部の中心地。中世からのビール文化・民族衣装・華麗な王宮建築と、BMW本社をはじめとする最先端テクノロジー産業が調和している",
      landmarks: [
        { name: "マリエン広場＆新市庁舎", desc: "仕掛け時計（Glockenspiel）で有名な旧市街の心臓部" },
        { name: "ニンフェンブルク宮殿", desc: "バイエルン王家ヴィッテルスバッハ家の壮麗な夏の離宮" },
        { name: "イギリス庭園（Englischer Garten）", desc: "ニューヨークのセントラルパークより広大な市民憩いの森と川サーフィン" },
        { name: "アルテ・ピナコテーク", desc: "デューラーやルーベンスの名画を所蔵する世界屈指の古典美術館" }
      ],
      foods: [
        { name: "白ソーセージ（Weißwurst）", desc: "パセリ香る繊細な仔牛肉ソーセージ。甘いマスタードとプレッツェルで午前中に食べるのが伝統" },
        { name: "シュヴァイネハクセ（Schweinshaxe）", desc: "皮をパリッと焼き上げた豪快な豚すね肉ロースト。" },
        { name: "ヘレス＆ヴァイスビア", desc: "ホフブロイハウスなど老舗醸造所の爽やかな黄金色ビールと小麦ビール" }
      ],
      travelTip: "おとぎ話の城「ノイシュヴァンシュタイン城（フュッセン）」への日帰り拠点に最適（列車＋バスで約2時間半）。オクトーバーフェスト（9月下旬〜10月初旬）は早めの宿予約が必須"
    },
    {
      id: "hamburg",
      nameJp: "ハンブルク",
      nameDe: "Hamburg",
      region: "nord",
      regionLabel: "北部・ハンザ都市",
      state: "ハンブルク州（都市州）",
      population: "約190万人",
      greeting: "Moin! / Moin Moin!",
      x: 215,
      y: 129,
      labelDx: 10,
      labelDy: -3,
      anchor: "start",
      tagline: "2,500の橋と赤レンガ倉庫街、エルベ川が紡ぐ「世界への門」",
      overview:
        "ドイツ第2の人口を誇る自由ハンザ都市。中世の商業同盟「ハンザ同盟」で栄えた貿易港で、市内の橋の数は約2,500本とヴェネツィアとアムステルダムを合わせた数より多い。海洋都市ならではの開放感と洗練された音楽・メディア文化が息づく。",
      landmarks: [
        { name: "倉庫街（Speicherstadt）", desc: "運河沿いに連なる世界最大の赤レンガ倉庫群（ユネスコ世界遺産）" },
        { name: "エルプフィルハーモニー", desc: "波打つガラス屋根が象徴的な現代建築の傑作コンサートホール" },
        { name: "ミニチュア・ワンダーランド", desc: "世界最大級の精巧な鉄道模型テーマパーク。大人も夢中になる人気施設" },
        { name: "アルスター湖と市庁舎", desc: "都心に広がる優雅な人造湖とネオルネサンス様式の壮麗な市庁舎" }
      ],
      foods: [
        { name: "フランツブレーチェン（Franzbrötchen）", desc: "シナモンとバターが香る平たいデニッシュ。ハンブルクのパン屋の定番" },
        { name: "フィッシュブレーチェン（Fischbrötchen）", desc: "酢漬けニシンや北洋エビを挟んだ港町名物の魚サンド" },
        { name: "ラプスカウス（Labskaus）", desc: "コンビーフとじゃがいもに目玉焼き・ビーツを添えた船乗りの伝統料理" }
      ],
      travelTip: "挨拶の「Moin!（モイン）」は朝だけでなく昼も夜も使える。市内のフェリー（HVV 62番線など）は通常の地下鉄切符で乗船でき、港の景色を楽しめる"
    },
    {
      id: "frankfurt",
      nameJp: "フランクフルト",
      nameDe: "Frankfurt am Main",
      region: "west",
      regionLabel: "西部・ヘッセン",
      state: "ヘッセン州",
      population: "約77万人",
      greeting: "Gude! / Hallo!",
      x: 165,
      y: 341,
      labelDx: -10,
      labelDy: 3,
      anchor: "end",
      tagline: "欧州中央銀行の高層ビル群と木組み広場、文豪ゲーテの故郷",
      overview:
        "正式名称は「マイン川沿いのフランクフルト」。日本からの直行便が多数就航するドイツ最大の空の玄関口で、欧州中央銀行（ECB）を擁する金融都市。摩天楼の愛称「マインハッタン」のすぐ隣に、中世の木組み広場や文豪ゲーテの生家が残るコントラストが魅力。",
      landmarks: [
        { name: "レーマー広場（Römerberg）", desc: "切妻屋根の市庁舎と美しい木組み建築が並ぶ旧市街の中心" },
        { name: "ゲーテハウス（Goethe-Haus）", desc: "『若きウェルテルの悩み』を生んだ文豪ヨハン・ヴォルフガング・フォン・ゲーテの生家" },
        { name: "マインタワー展望台", desc: "地上200mの屋外展望台から摩天楼とマイン川を一望" },
        { name: "博物館通り（Museumsufer）", desc: "シュテーデル美術館など十数館の美術館・博物館が川沿いに並ぶ文化ゾーン" }
      ],
      foods: [
        { name: "アプフェルヴァイン（Apfelwein）", desc: "地元で「エッベルヴォイ」と呼ばれる爽やかな辛口りんご酒。伝統居酒屋ザクセンハウゼン地区が聖地" },
        { name: "グリューネ・ゾーセ（Grüne Soße）", desc: "7種類の生ハーブを使った爽やかな緑のソース。ゆで卵やじゃがいもと相性抜群" },
        { name: "フランクフルター（Frankfurter Würstchen）", desc: "スモークの香りが上品な、世界的に有名なソーセージの本家" }
      ],
      travelTip: "フランクフルト国際空港から中央駅までSバーンで約11分。ケルンまでICEで約1時間、ハイデルベルクまで約50分とドイツ周遊のハブ拠点"
    },
    {
      id: "cologne",
      nameJp: "ケルン",
      nameDe: "Köln",
      region: "west",
      regionLabel: "西部・ラインラント",
      state: "ノルトライン＝ヴェストファーレン州",
      population: "約109万人",
      greeting: "Hallo! / Kölle Alaaf!",
      x: 99,
      y: 290,
      labelDx: -10,
      labelDy: 4,
      anchor: "end",
      tagline: "天を衝くゴシック大聖堂、ライン川の陽光と陽気なカーニバルの街",
      overview:
        "古代ローマ帝国の植民都市に起源を持つ2,000年以上の歴史都市。中央駅を出た目の前にそびえる世界遺産「ケルン大聖堂」は圧巻。オーデコロン（Eau de Cologne＝ケルンの水）発祥の地で、人懐っこく陽気な気質でも知られる。",
      landmarks: [
        { name: "ケルン大聖堂（Kölner Dom）", desc: "高さ157m、完成まで632年を要したゴシック建築の最高傑作（世界遺産）" },
        { name: "ホーエンツォレルン橋", desc: "無数の愛の南京錠と大聖堂の絶景フォトスポットとして有名なライン川の鉄橋" },
        { name: "ルートヴィヒ美術館", desc: "ピカソやウォーホルなど20世紀モダン＆ポップアートの充実したコレクション" },
        { name: "4711 本店（オーデコロン）", desc: "香水「オーデコロン」の名の由来となった歴史ある老舗ショップ" }
      ],
      foods: [
        { name: "ケルシュ（Kölsch）", desc: "200mlの細長いグラス（Stange）で注ぐ軽快な地ビール。飲み干すと自動で次が運ばれるので、不要なときはコースターをグラスの上に載せて合図する" },
        { name: "ハルヴェ・ハーン（Halve Hahn）", desc: "直訳は「鶏半分」だが、出てくるのは熟成ゴーダチーズとライ麦パン。ケルン名物のユーモア料理" },
        { name: "ヒンメル・ウン・エート", desc: "「天国と大地」を意味する、リンゴの煮込みとマッシュポテト・ブラッドソーセージの郷土料理" }
      ],
      travelTip: "大聖堂の南塔（533段の螺旋階段）に登るとライン川と旧市街を一望できる。近くのデュッセルドルフ（欧州最大の日本人街あり）へも快速列車で約30分"
    },
    {
      id: "dresden",
      nameJp: "ドレスデン",
      nameDe: "Dresden",
      region: "ost",
      regionLabel: "東部・ザクセン",
      state: "ザクセン州",
      population: "約56万人",
      greeting: "Hallo! / Guten Tag!",
      x: 358,
      y: 283,
      labelDx: 10,
      labelDy: 4,
      anchor: "start",
      tagline: "「エルベのフィレンツェ」— 奇跡の復元を遂げたバロック芸術の都",
      overview:
        "ザクセン選帝侯の宮廷文化が花開き、優美なバロック建築群から「エルベのフィレンツェ」と称えられる芸術の都。第二次世界大戦の空襲で壊滅的被害を受けたが、市民の執念と世界中の支援により、瓦礫を一つひとつ組み直して旧市街を蘇らせた",
      landmarks: [
        { name: "フラウエン教会（Frauenkirche）", desc: "2005年に瓦礫から完全復元された和解と平和の象徴。新旧の石の色差が歴史を語る" },
        { name: "ツヴィンガー宮殿", desc: "ラファエロの『システィーナの聖母』やマイセン磁器コレクションを収めるバロック宮殿" },
        { name: "君主の行列（Fürstenzug）", desc: "約2万5,000枚のマイセン磁器タイルで描かれた全長102mの壮大な壁画" },
        { name: "ゼンパー・オーパー", desc: "ワーグナーやR.シュトラウスの名作が初演された屈指の名門歌劇場" }
      ],
      foods: [
        { name: "ドレスナー・クリストシュトレン", desc: "ドイツ最古のクリスマス市「シュトリーツェルマルクト」発祥の本場シュトレン" },
        { name: "アイアーシェッケ（Eierschecke）", desc: "カスタード・クワルクチーズ・生地の3層がとろけるドレスデン名物ケーキ" },
        { name: "ザクセンの白ワイン", desc: "エルベ川沿いの傾斜畑で造られる希少な辛口白ワイン" }
      ],
      travelTip: "白磁で有名な「マイセン（Meißen）」へはSバーンで約35分。チェコのプラハへもエルベ川沿いの景勝路線の列車（EC）で約2時間15分と好アクセス"
    },
    {
      id: "heidelberg",
      nameJp: "ハイデルベルク",
      nameDe: "Heidelberg",
      region: "sued",
      regionLabel: "南西部・ネッカー渓谷",
      state: "バーデン＝ヴュルテンベルク州",
      population: "約16万人",
      greeting: "Hallo! / Grüß Gott!",
      x: 165,
      y: 385,
      labelDx: -10,
      labelDy: 3,
      anchor: "end",
      tagline: "ドイツ最古の大学と赤砂岩の古城、詩人たちが愛した「哲学の道」",
      overview:
        "1386年創立のドイツ最古の大学（ハイデルベルク大学）を擁し、戦火を免れたバロック旧市街が残る学園都市。緑豊かな丘に佇む赤砂岩の古城とネッカー川の石橋の景観は、ゲーテやターナーをはじめ多くの詩人・画家を魅了した",
      landmarks: [
        { name: "ハイデルベルク城（Heidelberger Schloss）", desc: "高台に聳える赤砂岩の古城。22万リットルの大ワイン樽と薬事博物館も必見" },
        { name: "アルテ・ブリュッケ（古橋）", desc: "ネッカー川に架かる18世紀の美しい石橋と2つの白い塔" },
        { name: "哲学の道（Philosophenweg）", desc: "対岸の丘を歩く遊歩道。夕暮れ時の古城と旧市街の眺めは格別" },
        { name: "学生牢（Studentenkarzer）", desc: "かつて悪さをした大学生が入れられ、壁中を落書きで埋めたユーモラスな史跡" }
      ],
      foods: [
        { name: "ハイデルベルガー・シュトゥデンテンクス", desc: "「学生のキス」という名の老舗チョコレート菓子。お土産に大人気" },
        { name: "フラムクーヘン（Flammkuchen）", desc: "極薄生地にサワークリーム・玉ねぎ・ベーコンを載せて焼く南西ドイツ〜アルザス名物" },
        { name: "バーデン地方のワイン", desc: "温暖な気候が育む芳醇な白ワイン（グラウブルグンダー等）" }
      ],
      travelTip: "フランクフルトから電車で約50分と日帰り旅行にも最適。お城へは急坂だが、歴史あるケーブルカー（Bergbahn）で登れる"
    },
    {
      id: "nuremberg",
      nameJp: "ニュルンベルク",
      nameDe: "Nürnberg",
      region: "sued",
      regionLabel: "南部・フランケン地方",
      state: "バイエルン州",
      population: "約52万人",
      greeting: "Grüß Gott! / Servus!",
      x: 257,
      y: 382,
      labelDx: 10,
      labelDy: 5,
      anchor: "start",
      tagline: "5kmの中世城壁と皇帝の城、世界一有名なクリスマスマーケットの都",
      overview:
        "神聖ローマ帝国の帝国議会が開かれた自由帝国都市。旧市街を囲む約5kmの城壁とカイザーブルク城が中世の威厳を伝える。画家デューラーや玩具職人の街として栄え、戦後の国際軍事裁判の舞台として現代史を学ぶ拠点でもある。",
      landmarks: [
        { name: "カイザーブルク（皇帝城）", desc: "旧市街の赤レンガ屋根を一望する神聖ローマ帝国皇帝ゆかりの城塞" },
        { name: "中央広場＆美しの泉（Schöner Brunnen）", desc: "柵の金の輪を回すと願いが叶うと言われるゴシックの塔。冬は世界屈指のクリスマス市会場" },
        { name: "職人広場（Handwerkerhof）", desc: "中央駅すぐそば、中世の城壁内に伝統工芸ショップと居酒屋が集う小さな職人街" },
        { name: "アルブレヒト・デューラーの家", desc: "ドイツ・ルネサンスの巨匠が暮らした見事な木組みの邸宅" }
      ],
      foods: [
        { name: "ニュルンベルガー・ロストブラートヴルスト", desc: "小指サイズのハーブ香る名物焼きソーセージ。パンに3本挟む「Drei im Weggla」が定番" },
        { name: "エリーゼン・レープクーヘン", desc: "ナッツとスパイスがたっぷり詰まった最高級の焼き菓子（クリスマス時期は必食）" },
        { name: "ロートビア（Rotbier）", desc: "中世から続く赤褐色のまろやかな地ビール。" }
      ],
      travelTip: "ミュンヘンからICEで約1時間、フランクフルトから約2時間。有名な「クリストキントレスマルクト」は毎年11月末〜12月24日に開催"
    },
    {
      id: "stuttgart",
      nameJp: "シュトゥットガルト",
      nameDe: "Stuttgart",
      region: "sued",
      regionLabel: "南西部・シュヴァーベン",
      state: "バーデン＝ヴュルテンベルク州",
      population: "約63万人",
      greeting: "Grüß Gott!",
      x: 184,
      y: 423,
      labelDx: -10,
      labelDy: 10,
      anchor: "end",
      tagline: "メルセデスとポルシェの聖地、ブドウ畑の丘に抱かれた技術の都",
      overview:
        "1886年にカール・ベンツとゴットリープ・ダイムラーが世界初のガソリン自動車を生み出した「自動車発祥の地」。メルセデス・ベンツとポルシェの本社・博物館が並ぶ工業の中心地だが、すり鉢状の盆地をブドウ畑と森が取り囲む緑あふれる街",
      landmarks: [
        { name: "メルセデス・ベンツ博物館", desc: "二重螺旋構造の近未来建築の中で130年以上の自動車史を辿る圧巻のミュージアム" },
        { name: "ポルシェ・ミュージアム", desc: "伝説のスポーツカー80台以上が並ぶ白亜のギャラリー" },
        { name: "シュトゥットガルト市立図書館", desc: "真っ白な立方体と吹き抜けの階段がSNSでも話題を呼ぶ現代建築の名所" },
        { name: "宮殿広場（Schlossplatz）", desc: "バロック様式の旧・新宮殿に囲まれた市民のオアシス" }
      ],
      foods: [
        { name: "マウルタッシェン（Maultaschen）", desc: "ひき肉とほうれん草をパスタ生地で包んだシュヴァーベン風巨大ラビオリ" },
        { name: "ケーゼシュペッツレ（Käsespätzle）", desc: "もちもちの手打ち卵麺にとろけるチーズと揚げ玉ねぎを絡めた絶品郷土料理" },
        { name: "トロリンガー（Trollinger）", desc: "市内の丘でも栽培される軽やかで飲みやすい地元の赤ワイン" }
      ],
      travelTip: "シュヴァーベン地方は「勤勉で節約上手、家事・掃除好き（Kehrwoche＝階段掃除当番文化）」として知られる気質。黒い森（Schwarzwald）観光の拠点にも便利"
    },
    {
      id: "leipzig",
      nameJp: "ライプツィヒ",
      nameDe: "Leipzig",
      region: "ost",
      regionLabel: "東部・ザクセン",
      state: "ザクセン州",
      population: "約62万人",
      greeting: "Hallo! / Guten Tag!",
      x: 306,
      y: 265,
      labelDx: -10,
      labelDy: -4,
      anchor: "end",
      tagline: "バッハの旋律、書籍とメッセの伝統、平和革命を生んだ若き文化都市",
      overview:
        "ヨハン・ゼバスティアン・バッハが晩年の27年間を過ごし、メンデルスゾーンやシューマン、ワーグナーも活躍した「音楽の都」。1989年にベルリンの壁崩壊へつながった非暴力の「月曜デモ（平和革命）」の発火点でもあり、近年は若いアーティストや学生が集まる活気ある街として注目される",
      landmarks: [
        { name: "聖トーマス教会（Thomaskirche）", desc: "バッハがカントル（音楽監督）を務め、現在も眠る音楽ファンの聖地。少年合唱団の歌声は必聴" },
        { name: "ゲヴァントハウス（Gewandhaus）", desc: "世界最古級の民間オーケストラ「ライプツィヒ・ゲヴァントハウス管弦楽団」の本拠地" },
        { name: "聖ニコライ教会（Nikolaikirche）", desc: "1989年の平和革命の舞台となった、ヤシの柱が美しい歴史的教会" },
        { name: "メードラー・パッサージュ＆アウアーバッハス・ケラー", desc: "ゲーテ『ファウスト』の舞台にもなった老舗地下ワインレストラン" }
      ],
      foods: [
        { name: "ライプツィガー・レルヒェ（Leipziger Lerche）", desc: "アーモンドペーストとジャムを詰めた可愛らしい伝統タルト菓子" },
        { name: "ゴーゼ（Gose）", desc: "コリアンダーと微かな塩気・酸味が癖になるライプツィヒ伝統のクラフトビール" },
        { name: "老舗カフェのコーヒー", desc: "欧州最古級の喫茶店「ツム・アラビッシェン・コッフェ・バウム」など豊かなカフェ文化" }
      ],
      travelTip: "ベルリンからICEで約1時間15分、ドレスデンから約1時間と好立地。中央駅はヨーロッパ最大級の頭端式駅舎で、内部のショッピングモールも見応えがある"
    },
    {
      id: "rothenburg",
      nameJp: "ローテンブルク",
      nameDe: "Rothenburg ob der Tauber",
      region: "sued",
      regionLabel: "南部・ロマンチック街道",
      state: "バイエルン州",
      population: "約1.1万人",
      greeting: "Grüß Gott!",
      x: 222,
      y: 386,
      labelDx: 0,
      labelDy: -14,
      anchor: "middle",
      tagline: "「中世の宝石箱」— 城壁と石畳が時を止めたロマンチック街道のハイライト",
      overview:
        "正式名は「タウバー川の上のローテンブルク」。17世紀からほとんど姿を変えていない木組みの家々、パステルカラーの壁、塔と城壁に囲まれた旧市街は、日本人旅行者にも人気のドイツ随一のおとぎ話の町",
      landmarks: [
        { name: "プレーンライン（Plönlein）", desc: "黄色い木組みの家と2つの塔がY字路に並ぶ、ドイツで最も有名な絵葉書スポット" },
        { name: "市庁舎の塔とマルクト広場", desc: "塔の上から見下ろす赤い屋根の海とタウバー渓谷の絶景" },
        { name: "城壁の遊歩道（Stadtmauer）", desc: "旧市街をぐるりと囲む屋根付きの木造城壁の上を散策できます" },
        { name: "ケーテ・ウォルファルト（クリスマス村）", desc: "一年中ドイツ伝統の木工芸オーナメントやくるみ割り人形に出会える本店" }
      ],
      foods: [
        { name: "シュネーバル（Schneeball）", desc: "「雪玉」の名の通り、帯状のクッキー生地を丸く揚げて粉砂糖やチョコをまぶした名物菓子" },
        { name: "フランケンワイン（Bocksbeutel）", desc: "平たい丸瓶「ボックスボイテル」に入った辛口白ワイン（ジルヴァーナー種）" },
        { name: "シェウフェレ（Schäufele）", desc: "皮がカリカリ、肉はホロホロのフランケン名物ローストポーク" }
      ],
      travelTip: "夕方の「夜警ツアー（Nachtwächterführung）」は中世衣装の案内人がランタン片手に街を巡る名物イベント。宿泊すれば、日帰り客が去った朝夕の静かな中世の街を独り占めできる"
    },
    {
      id: "bremen",
      nameJp: "ブレーメン",
      nameDe: "Bremen",
      region: "nord",
      regionLabel: "北部・自由ハンザ都市",
      state: "ブレーメン州（都市州）",
      population: "約57万人",
      greeting: "Moin!",
      x: 170,
      y: 158,
      labelDx: -10,
      labelDy: 3,
      anchor: "end",
      tagline: "音楽隊の童話と世界遺産の市庁舎、小さな路地が愛おしい港町",
      overview:
        "グリム童話『ブレーメンの音楽隊』で知られる、ヴェーザー川沿いの自由ハンザ都市。コンパクトで歩きやすい旧市街に、世界遺産のルネサンス市庁舎や中世の漁師街「シュノーア地区」が詰まっている",
      landmarks: [
        { name: "市庁舎＆ローラント像（世界遺産）", desc: "市民の自由と自治権を象徴する600年以上の歴史を持つ広場" },
        { name: "ブレーメンの音楽隊の銅像", desc: "ロバ・犬・猫・鶏のブロンズ像。ロバの前足を両手で掴んで願い事をすると叶うという言い伝え" },
        { name: "シュノーア地区（Schnoorviertel）", desc: "15〜16世紀の極小の木組み家屋が連なる迷路のような可愛らしい旧漁師街" },
        { name: "ベトヒャー通り（Böttcherstraße）", desc: "表現主義レンガ建築とマイセン磁器のカリヨンが響く芸術的な路地" }
      ],
      foods: [
        { name: "ベックス（Beck's）ビール", desc: "世界120か国以上に輸出されるブレーメン発祥のキレのあるピルスナー" },
        { name: "コール・ウント・ピンケル（Kohl und Pinkel）", desc: "冬の名物、ケール（緑キャベツ）の煮込みと燻製ソーセージの郷土料理" },
        { name: "ブレーマー・クラーベン", desc: "ドライフルーツとスパイスの風味が豊かな北部版シュトレン" }
      ],
      travelTip: "ハンブルクから電車で約1時間。音楽隊の銅像のロバの前足は「片手ではなく必ず両手で握る」のが地元のルール（片手だと「ロバ同士が握手している」と冗談を言われる）"
    }
  ],

  /* ------------------------------------------------------------------------
     4. 総合チャレンジクイズ（24問：vocab / grammar / culture 各8問）
     ------------------------------------------------------------------------ */
  quizQuestions: [
    // Vocab & Pronunciation (8)
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "ドイツ語で「Wein（ワイン）」と「Wien（ウィーン）」の正しい発音の組み合わせはどれ？",
      speak: "Wein, Wien",
      options: [
        "Wein＝ヴァイン ／ Wien＝ヴィーン",
        "Wein＝ヴィーン ／ Wien＝ヴァイン",
        "Wein＝ウェイン ／ Wien＝ウィエン",
        "Wein＝ファイン ／ Wien＝フィーン"
      ],
      answer: 0,
      explanation: "超重要ルール：ei は常に「アイ」、ie は常に長い「イー」、W は「ヴ [v]」と発音する。Wein はヴァイン、Wien はヴィーン"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "ドイツ語の「ß（エスツェット）」はどの音を表す文字でしょう？（例：Straße）",
      speak: "Straße",
      options: [
        "濁らない「ス [s]」（長母音・二重母音の後ろ）",
        "強い「ブ [b]」",
        "巻き舌の「ル [r]」",
        "「ツ [ts]」"
      ],
      answer: 0,
      explanation: "見た目は B に似ているが、ß（エスツェット）は濁らない「ス [s]」。Straße は「シュトラーセ（通り）」と読む"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "日本語の「アルバイト」の語源になったドイツ語「die Arbeit」の、本国での本来の意味は？",
      speak: "die Arbeit",
      options: [
        "非正規に限らない「労働・仕事全般」",
        "学生の短期パートタイムのみ",
        "休日の趣味・ボランティア",
        "お小遣い・給料袋"
      ],
      answer: 0,
      explanation: "ドイツ語の Arbeit は正社員の仕事も含む「労働・仕事・研究論文」全般を指す。学生アルバイトは Nebenjob や Studentenjob と言う"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "次のうち、定冠詞が中性名詞「das」になる単語はどれ？（語尾の法則に注目！）",
      speak: "das Mädchen",
      options: [
        "Mädchen（少女）",
        "Zeitung（新聞）",
        "Freiheit（自由）",
        "Bäcker（パン屋）"
      ],
      answer: 0,
      explanation: "語尾が -chen / -lein（縮小辞）の名詞は意味にかかわらず100%中性名詞「das」。-ung や -heit で終わる名詞はほぼ100%女性名詞「die」"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "ドイツ語で「Zug（列車）」の正しいカタカナ発音はどれ？",
      speak: "der Zug",
      options: [
        "ツーク",
        "ズーグ",
        "ジューク",
        "チューグ"
      ],
      answer: 0,
      explanation: "ドイツ語の Z は常に「ツ [ts]」、語末の g は無声化して「ク [k]」になる。合わせて「ツーク」"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "「Fernweh（フェルンヴェー）」というドイツ語が表す感情はどれ？",
      speak: "das Fernweh",
      options: [
        "遠くへ旅立ちたい切ない憧れ（ホームシックの反対）",
        "故郷が恋しくなるホームシック",
        "仕事終わりの開放感",
        "耳から離れないメロディ"
      ],
      answer: 0,
      explanation: "Fern（遠い）＋ Weh（痛み）で、まだ見ぬ遠い土地へ旅立ちたい切ない憧れを表す。ホームシックは Heimweh"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "語尾が「-ung」「-heit」「-keit」「-tion」で終わるドイツ語名詞の性は？",
      speak: "die Zeitung, die Freiheit",
      options: [
        "ほぼ100% 女性名詞（die）",
        "ほぼ100% 男性名詞（der）",
        "ほぼ100% 中性名詞（das）",
        "ルールはなく毎回ランダム"
      ],
      answer: 0,
      explanation: "Zeitung（新聞）、Freiheit（自由）、Möglichkeit（可能性）、Station（駅）など、これらの語尾はすべて女性名詞（die）。暗記の負担を一気に減らせるルール"
    },
    {
      cat: "vocab",
      catLabel: "発音・単語",
      question: "「Vater（父）」の語頭の V はドイツ語ではどのように発音する？",
      speak: "der Vater",
      options: [
        "「フ [f]」（ファーター）",
        "「ヴ [v]」（ヴァーター）",
        "「ブ [b]」（バーター）",
        "「ウ [w]」（ウォーター）"
      ],
      answer: 0,
      explanation: "ドイツ語本来の単語にある V（Vater, vier, viel, Volk など）は「フ [f]」と発音する。「ヴ [v]」と発音するのは W"
    },

    // Grammar & Phrases (8)
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "「私はそのコーヒーを飲みます」をドイツ語にするとき、空欄に入る正しい定冠詞は？\nIch trinke ( ___ ) Kaffee. （※ Kaffee は男性名詞 der Kaffee）",
      speak: "Ich trinke den Kaffee.",
      options: [
        "den（男性4格）",
        "der（男性1格）",
        "dem（男性3格）",
        "das（中性4格）"
      ],
      answer: 0,
      explanation: "「〜を」にあたる4格（Akkusativ）で形が変わるのは男性名詞だけ。der → den になるため「Ich trinke den Kaffee.」が正解"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "「今日、私はドイツ語を勉強します」と Heute（今日）を文頭に置いたときの正しい語順は？",
      speak: "Heute lerne ich Deutsch.",
      options: [
        "Heute lerne ich Deutsch.",
        "Heute ich lerne Deutsch.",
        "Heute Deutsch lerne ich.",
        "Heute lernen ich Deutsch."
      ],
      answer: 0,
      explanation: "平叙文では人称変化した動詞（lerne）が必ず「第2位（V2）」に座る。Heute が第1位に来たら、主語 ich は第3位に回る倒置が起きる"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "ドイツのレストランでテーブル会計をお願いするときの自然な一言は？",
      speak: "Zahlen, bitte!",
      options: [
        "Zahlen, bitte!（ツァーレン ビッテ）",
        "Guten Appetit!（グーテン アペティート）",
        "Gute Reise!（グーテ ライゼ）",
        "Auf Wiedersehen!（アウフ ヴィーダーゼーエン）"
      ],
      answer: 0,
      explanation: "zahlen は「支払う」。「Zahlen, bitte!」または「Die Rechnung, bitte!（お会計をお願いします）」が定番"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "動詞「sprechen（話す）」の er（彼）に対する正しい現在形はどれ？",
      speak: "Er spricht sehr gut Deutsch.",
      options: [
        "er spricht（幹母音が e → i に変化）",
        "er sprecht",
        "er spreche",
        "er sprichst"
      ],
      answer: 0,
      explanation: "sprechen は du と er/sie/es のときだけ語幹の e が i に変わる（du sprichst / er spricht）"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "「ドイツが好きなので、ドイツ語を勉強します」の従属接続詞 weil の後ろの語順として正しいのは？",
      speak: "Ich lerne Deutsch, weil ich Deutschland mag.",
      options: [
        "... weil ich Deutschland mag.（動詞が文末へ）",
        "... weil mag ich Deutschland.",
        "... weil ich mag Deutschland.",
        "... weil Deutschland mag ich."
      ],
      answer: 0,
      explanation: "weil（〜なので）などの従属接続詞が導く副文では、定動詞（mag）が一番後ろへ移動する"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "「ミュンヘンに住みたいです」を話法助動詞 möchten で表すとき、正しい枠構造の文は？",
      speak: "Ich möchte in München wohnen.",
      options: [
        "Ich möchte in München wohnen.",
        "Ich möchte wohnen in München.",
        "Ich wohnen möchte in München.",
        "Ich in München möchte wohnen."
      ],
      answer: 0,
      explanation: "第2位に助動詞（möchte）、最後に本動詞の原形（wohnen）を置いて文の中身を挟む「枠構造（Satzklammer）」を作る"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "カフェやパン屋で店員さんから「Zum Mitnehmen?」と聞かれました。どんな意味？",
      speak: "Zum Mitnehmen, bitte.",
      options: [
        "お持ち帰り（テイクアウト）ですか？",
        "現金でお支払いですか？",
        "砂糖とミルクはいりますか？",
        "もう1杯おかわりしますか？"
      ],
      answer: 0,
      explanation: "mitnehmen は「持って行く」。「Hier essen oder zum Mitnehmen?（店内でお召し上がりですか、お持ち帰りですか？）」は旅先で毎日聞く表現"
    },
    {
      cat: "grammar",
      catLabel: "文法・表現",
      question: "初対面の目上の大人に対して使うべき丁寧な「あなた」の代名詞は？",
      speak: "Wie geht es Ihnen?",
      options: [
        "Sie（常に大文字で書く）",
        "du（親称）",
        "ihr（君たち）",
        "es（それ）"
      ],
      answer: 0,
      explanation: "ビジネスや初対面の大人・お店では必ず敬称「Sie（ジー）」を使う。文中でも必ず大文字の S で書く"
    },

    // Culture & Cities (8)
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "ドイツの多くの都市で「日曜日」に気をつけるべき生活ルールはどれ？",
      speak: "Sonntagsruhe",
      options: [
        "スーパーやデパートは原則休業し、騒音も控える（静寂法）",
        "公共交通機関がすべて運休する",
        "美術館や公園がすべて閉鎖される",
        "レストランの料金が2倍になる"
      ],
      answer: 0,
      explanation: "ドイツの日曜日は「Sonntagsruhe（日曜休息）」として小売店が原則休業する。買い物は土曜までに済ませ、日曜は散歩・美術館・カフェを楽しむ"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "ハンブルクやブレーメンなど「北ドイツ」で朝昼晩いつでも使える地元の挨拶はどれ？",
      speak: "Moin!",
      options: [
        "Moin!（モイン）",
        "Servus!（ゼルヴス）",
        "Grüß Gott!（グリュース ゴット）",
        "Alaaf!（アラーフ）"
      ],
      answer: 0,
      explanation: "北ドイツでは一日中「Moin!（モイン）」が使われる。Servus! や Grüß Gott! はミュンヘンなど南ドイツ・オーストリアの挨拶"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "ドイツで乾杯（Prost!）をするとき、現地でとても大切にされるマナーは？",
      speak: "Prost!",
      options: [
        "相手の目をしっかり見ながらグラスを合わせる",
        "グラスを絶対に合わせてはいけない",
        "全員が立ち上がって一気飲みする",
        "必ず左手でグラスを持つ"
      ],
      answer: 0,
      explanation: "ドイツでは乾杯時にアイコンタクトを取るのが鉄則。「目を逸らすと7年間運が悪くなる」というジョークがあるほど大切にされる"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "世界遺産の赤レンガ倉庫街と「エルプフィルハーモニー」を擁するドイツ第2の都市は？",
      speak: "Hamburg",
      options: [
        "ハンブルク（Hamburg）",
        "フランクフルト（Frankfurt）",
        "ドレスデン（Dresden）",
        "シュトゥットガルト（Stuttgart）"
      ],
      answer: 0,
      explanation: "ハンブルクはエルベ川沿いに発展した自由ハンザ都市。倉庫街（Speicherstadt）と現代建築エルプフィルハーモニーが街の象徴"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "1516年に制定され、ビールの原料を「水・麦芽・ホップ（後に酵母）」に定めたドイツの歴史的法令は？",
      speak: "das Reinheitsgebot",
      options: [
        "ビール純粋令（Reinheitsgebot）",
        "ハンザ商業法（Hanserecht）",
        "マイスター憲章（Meisterbrief）",
        "プファント法（Pfandgesetz）"
      ],
      answer: 0,
      explanation: "1516年にバイエルン公ヴィルヘルム4世が公布した「ビール純粋令（Reinheitsgebot）」は、現存する世界最古級の食品品質規定として知られる"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "メルセデス・ベンツ博物館とポルシェ・ミュージアムがあり「自動車発祥の地」と呼ばれる都市は？",
      speak: "Stuttgart",
      options: [
        "シュトゥットガルト（Stuttgart）",
        "ライプツィヒ（Leipzig）",
        "ケルン（Köln）",
        "ブレーメン（Bremen）"
      ],
      answer: 0,
      explanation: "バーデン＝ヴュルテンベルク州の州都シュトゥットガルトは、ベンツ＆ダイムラーがガソリン自動車を発明したドイツ自動車産業の聖地"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "ケルンの伝統ビアホールで「ケルシュ（Kölsch）」をもうおかわりしたくないときの合図は？",
      speak: "Kölsch",
      options: [
        "コースターを空のグラスの上に載せる",
        "グラスを逆さまに伏せる",
        "手を頭の上で交差させる",
        "スプーンをグラスの中に入れる"
      ],
      answer: 0,
      explanation: "ケルンではグラスが空くと店員（Köbes）が次々と新しいケルシュを運んでくる。止めたいときはコースターでグラスにフタをするのがルール"
    },
    {
      cat: "culture",
      catLabel: "文化・都市",
      question: "バッハが晩年の27年間を過ごし、1989年の「平和革命（月曜デモ）」の舞台ともなった東部の音楽都市は？",
      speak: "Leipzig",
      options: [
        "ライプツィヒ（Leipzig）",
        "ハイデルベルク（Heidelberg）",
        "ローテンブルク（Rothenburg）",
        "ニュルンベルク（Nürnberg）"
      ],
      answer: 0,
      explanation: "ライプツィヒの聖トーマス教会はバッハゆかりの聖地、聖ニコライ教会は1989年の平和革命（月曜デモ）の発祥地として歴史に刻まれている"
    }
  ]
};
