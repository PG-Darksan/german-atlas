/* ==========================================================================
   ドイツ語＆ドイツ文化アトラス（Deutsch Atlas）— 言語学習データモジュール
   発音・アルファベット・文法ラボ・実践フレーズ・基本単語帳
   ========================================================================== */

window.DEUTSCH_LANG_DATA = {
  /* ------------------------------------------------------------------------
     1. 今日のドイツ語（Wort des Tages）
     ------------------------------------------------------------------------ */
  wordsOfDay: [
    {
      article: "das",
      word: "Fernweh",
      kana: "フェルンヴェー",
      ipa: "[ˈfɛʁnveː]",
      meaning: "遠くへ旅立ちたい切ない憧れ（ホームシックの反対）",
      note: "Fern（遠い）＋ Weh（痛み・切なさ）。Heimweh（ホームシック）の対義語として生まれた、ドイツ語らしい美しい複合語です。"
    },
    {
      article: "der",
      word: "Feierabend",
      kana: "ファイアーアーベント",
      ipa: "[ˈfaɪ̯ɐˌʔaːbn̩t]",
      meaning: "仕事終わりの自由な夕方・退勤後の開放感",
      note: "Feier（祝祭・休息）＋ Abend（夕方）。退勤時の挨拶「Schönen Feierabend!（よいアフターファイブを！）」はドイツの日常の定番です。"
    },
    {
      article: "die",
      word: "Gemütlichkeit",
      kana: "ゲミュートリヒカイト",
      ipa: "[ɡəˈmyːtlɪçkaɪ̯t]",
      meaning: "居心地のよさ・ほっとくつろげる温かな雰囲気",
      note: "カフェや暖炉のある部屋、ビアガーデンで仲間と過ごす穏やかな心地よさを表す、ドイツ文化を象徴するキーワードです。"
    },
    {
      article: "die",
      word: "Vorfreude",
      kana: "フォアフロイデ",
      ipa: "[ˈfoːɐ̯ˌfʁɔɪ̯də]",
      meaning: "これから起こる良いことを心待ちにするワクワク感",
      note: "「Vorfreude ist die schönste Freude（待ちわびる喜びこそ最高の喜び）」ということわざがあるほど大切にされる感情です。"
    },
    {
      article: "der",
      word: "Ohrwurm",
      kana: "オアヴルム",
      ipa: "[ˈoːɐ̯vʊʁm]",
      meaning: "耳から離れないメロディ（直訳：耳の虫）",
      note: "Ohr（耳）＋ Wurm（虫）。英語の earworm の語源になったドイツ語で、つい口ずさんでしまう曲を指します。"
    },
    {
      article: "der",
      word: "Zeitgeist",
      kana: "ツァイトガイスト",
      ipa: "[ˈtsaɪ̯tɡaɪ̯st]",
      meaning: "時代精神（その時代特有の空気・思想傾向）",
      note: "Zeit（時間・時代）＋ Geist（精神）。哲学や文化論で世界中の言語にそのまま取り入れられたドイツ語です。"
    },
    {
      article: "die",
      word: "Wanderlust",
      kana: "ヴァンダールスト",
      ipa: "[ˈvandɐlʊst]",
      meaning: "旅に出たい・歩き回りたい強い衝動",
      note: "wandern（ハイキングする・放浪する）＋ Lust（欲求・楽しみ）。ドイツの森林散策文化やロマン主義と深く結びついています。"
    },
    {
      article: "die",
      word: "Heimat",
      kana: "ハイマート",
      ipa: "[ˈhaɪ̯maːt]",
      meaning: "心のふるさと・自分が帰属できる居場所",
      note: "単なる出生地ではなく、匂い・言葉・風景・人とのつながりを含めた「心が安らぐ故郷」を意味します。"
    },
    {
      article: "das",
      word: "Fingerspitzengefühl",
      kana: "フィンガーシュピッツェンゲフュール",
      ipa: "[ˈfɪŋɐʃpɪtsn̩ɡəˌfyːl]",
      meaning: "繊細な気配り・絶妙なさじ加減（直訳：指先の感覚）",
      note: "ドイツ語が得意とする長い複合語の好例。微妙な空気を読み取って適切に対処する感覚を表します。"
    },
    {
      article: "die",
      word: "Waldeinsamkeit",
      kana: "ヴァルトアインザームカイト",
      ipa: "[ˈvaltʔaɪ̯nzaːmkaɪ̯t]",
      meaning: "深い森の中に一人でいるときの静謐な孤独感",
      note: "ドイツ・ロマン派の文学で愛された言葉。寂しさよりも、自然の中で心が澄み渡る穏やかな感覚を帯びています。"
    }
  ],

  /* ------------------------------------------------------------------------
     2. ドイツ語アルファベット 30文字（A–Z + Ä, Ö, Ü, ß）
     ------------------------------------------------------------------------ */
  alphabet: [
    { glyph: "A a", name: "アー", ipa: "[aː]", special: false, exArt: "der", exWord: "Apfel", exKana: "アプフェル", exJp: "りんご", tip: "日本語の「ア」より少し大きく口を開けてはっきり発音します。長母音は「アー」、短母音は「ア」。" },
    { glyph: "B b", name: "ベー", ipa: "[beː]", special: false, exArt: "das", exWord: "Brot", exKana: "ブロート", exJp: "パン", tip: "語頭・語中では「ブ」ですが、語末や音節末では無声化して「プ」の音になります（例：ab [アップ]）。" },
    { glyph: "C c", name: "ツェー", ipa: "[tseː]", special: false, exArt: "das", exWord: "Café", exKana: "カフェ", exJp: "カフェ", tip: "単独では外来語に多く、ドイツ語本来の語では ch / ck / sch の組み合わせで頻出します。" },
    { glyph: "D d", name: "デー", ipa: "[deː]", special: false, exArt: "das", exWord: "Dorf", exKana: "ドルフ", exJp: "村", tip: "語末・音節末では無声化して「ト」と発音します（例：Hund [フント]＝犬、Kind [キント]＝子ども）。" },
    { glyph: "E e", name: "エー", ipa: "[eː]", special: false, exArt: "die", exWord: "Erde", exKana: "エアデ", exJp: "地球・大地", tip: "語末の -e は力を抜いた曖昧母音 [ə]（例：Danke [ダンケ]）。アクセントがあるときははっきり「エ／エー」。" },
    { glyph: "F f", name: "エフ", ipa: "[ɛf]", special: false, exArt: "der", exWord: "Freund", exKana: "フロイント", exJp: "友人", tip: "上の歯で下唇を軽く噛んで息を押し出す [f] の音。日本語の「フ」より摩擦を強くします。" },
    { glyph: "G g", name: "ゲー", ipa: "[ɡeː]", special: false, exArt: "der", exWord: "Garten", exKana: "ガルテン", exJp: "庭", tip: "基本は「グ」ですが、語末では「ク」（Tag [ターク]）、語末の -ig は標準発音で「イヒ」（wichtig [ヴィヒティヒ]）になります。" },
    { glyph: "H h", name: "ハー", ipa: "[haː]", special: false, exArt: "das", exWord: "Haus", exKana: "ハウス", exJp: "家", tip: "語頭では息を吐く「ハ」ですが、母音の後ろの h は発音せず直前の母音を長く伸ばします（例：fahren [ファーレン]）。" },
    { glyph: "I i", name: "イー", ipa: "[iː]", special: false, exArt: "die", exWord: "Insel", exKana: "インゼル", exJp: "島", tip: "日本語の「イ」に近い音。ie と書くと常に長い「イー」（例：Liebe [リーベ]＝愛）になります。" },
    { glyph: "J j", name: "ヨット", ipa: "[jɔt]", special: false, exArt: "das", exWord: "Jahr", exKana: "ヤーア", exJp: "年", tip: "英語の「ジェイ」ではなく日本語の「ヤ行 [j]」！Ja（ヤー＝はい）、Japan（ヤーパン＝日本）に注意。" },
    { glyph: "K k", name: "カー", ipa: "[kaː]", special: false, exArt: "der", exWord: "Kaffee", exKana: "カフェ", exJp: "コーヒー", tip: "息をしっかり伴う明瞭な「ク」。Kultur（クルトゥーア＝文化）のように力強く発音します。" },
    { glyph: "L l", name: "エル", ipa: "[ɛl]", special: false, exArt: "das", exWord: "Licht", exKana: "リヒﾄ", exJp: "光", tip: "舌先を上の前歯の裏の歯茎に軽くつけて発音します。英語ほどこもらないクリアな L です。" },
    { glyph: "M m", name: "エム", ipa: "[ɛm]", special: false, exArt: "die", exWord: "Musik", exKana: "ムジーク", exJp: "音楽", tip: "上下の唇をしっかり閉じて鼻に抜く音。日本語のマ行とほぼ同じ感覚で発音できます。" },
    { glyph: "N n", name: "エン", ipa: "[ɛn]", special: false, exArt: "die", exWord: "Nacht", exKana: "ナハト", exJp: "夜", tip: "舌先を上の歯茎につけて鼻に抜く音。ng は「ング」ではなく鼻濁音 [ŋ]（例：lang [ラングではなくラン]）。" },
    { glyph: "O o", name: "オー", ipa: "[oː]", special: false, exArt: "der", exWord: "Ort", exKana: "オルト", exJp: "場所", tip: "日本語の「オ」より唇を丸く前に突き出して発音すると、ドイツ語らしい響きになります。" },
    { glyph: "P p", name: "ペー", ipa: "[peː]", special: false, exArt: "der", exWord: "Platz", exKana: "プラッツ", exJp: "広場・席", tip: "唇を閉じてから息を弾くように発音。pf は「プフ」を素早くひと息で（例：Apfel, Pferd）。" },
    { glyph: "Q q", name: "クー", ipa: "[kuː]", special: false, exArt: "die", exWord: "Quelle", exKana: "クヴェレ", exJp: "泉・情報源", tip: "必ず qu のペアで使われ、「クヴ [kv]」と発音します（例：Qualität [クヴァリテート]）。" },
    { glyph: "R r", name: "エア", ipa: "[ɛʁ]", special: false, exArt: "die", exWord: "Reise", exKana: "ライゼ", exJp: "旅", tip: "語頭・母音前では喉の奥（口蓋垂）を軽く震わせる音。語末や母音の後ろでは「ア」に近い母音化します（例：Bier [ビーア]）。" },
    { glyph: "S s", name: "エス", ipa: "[ɛs]", special: false, exArt: "die", exWord: "Sonne", exKana: "ゾネ", exJp: "太陽", tip: "母音の前の単独 s は濁って「ザ行 [z]」（Sonne [ゾネ]）。ss / ß / 語末の s は濁らない「ス [s]」です。" },
    { glyph: "T t", name: "テー", ipa: "[teː]", special: false, exArt: "der", exWord: "Tag", exKana: "ターク", exJp: "日・昼", tip: "英語の t と同じく息を伴う明瞭な音。-tion は「ツィオーン」（Station [シュタツィオーン]）と読みます。" },
    { glyph: "U u", name: "ウー", ipa: "[uː]", special: false, exArt: "die", exWord: "Uhr", exKana: "ウーア", exJp: "時計・〜時", tip: "日本語の「ウ」と違い、口笛を吹くように唇をしっかり丸めて前に突き出します。" },
    { glyph: "V v", name: "ファウ", ipa: "[faʊ̯]", special: false, exArt: "der", exWord: "Vater", exKana: "ファーター", exJp: "父", tip: "最重要トラップ！ドイツ語本来の語では「ヴ」ではなく「フ [f]」（Vater [ファーター], vier [フィーア]）。外来語のみ「ヴ」（Vase）。" },
    { glyph: "W w", name: "ヴェー", ipa: "[veː]", special: false, exArt: "das", exWord: "Wasser", exKana: "ヴァッサー", exJp: "水", tip: "英語の W ではなく「ヴ [v]」！上の歯で下唇を軽く噛んで声を震わせます（例：Wien [ヴィーン], Wein [ヴァイン]）。" },
    { glyph: "X x", name: "イクス", ipa: "[ɪks]", special: false, exArt: "das", exWord: "Taxi", exKana: "タクシ", exJp: "タクシー", tip: "常に「クス [ks]」の音で発音されます。使用頻度は高くありません。" },
    { glyph: "Y y", name: "ユプスィロン", ipa: "[ˈʏpsilɔn]", special: false, exArt: "das", exWord: "System", exKana: "ズュステーム", exJp: "システム", tip: "ギリシャ語由来の語では Ü と同じ「ユ [y/ʏ]」の音。英語由来の語では「イ」や「ヤ」になります。" },
    { glyph: "Z z", name: "ツェット", ipa: "[tsɛt]", special: false, exArt: "der", exWord: "Zug", exKana: "ツーク", exJp: "列車", tip: "英語の「ズ」ではなく常に「ツ [ts]」！Zeit（ツァイト＝時間）、zwei（ツヴァイ＝2）、Zug（ツーク＝列車）。" },
    { glyph: "Ä ä", name: "アー・ウムラウト", ipa: "[ɛː]", special: true, exArt: "der", exWord: "Bäcker", exKana: "ベッカー", exJp: "パン屋", tip: "A に点々（ウムラウト）がついた文字。基本は日本語の「エ／エー」とほぼ同じ音です。入力できないときは ae で代用可能。" },
    { glyph: "Ö ö", name: "オー・ウムラウト", ipa: "[øː]", special: true, exArt: "die", exWord: "Öffnung", exKana: "エフヌング", exJp: "開くこと・開店", tip: "コツは「オ」の口（唇を丸く突き出した形）をキープしたまま「エ」と言うこと！Köln（ケルン）、schön（シェーン＝美しい）。代用綴りは oe。" },
    { glyph: "Ü ü", name: "ウー・ウムラウト", ipa: "[yː]", special: true, exArt: "die", exWord: "Übung", exKana: "ユーブング", exJp: "練習", tip: "コツは「ウ」の口（口笛の形）をキープしたまま「イ」と言うこと！München（ミュンヘン）、Tür（テュア＝ドア）。代用綴りは ue。" },
    { glyph: "ß", name: "エスツェット", ipa: "[ɛsˈtsɛt]", special: true, exArt: "die", exWord: "Straße", exKana: "シュトラーセ", exJp: "通り・道", tip: "B ではありません！長い母音や二重母音の後ろに置かれる、濁らない「ス [s]」です（例：Straße, groß [グロース], heiß [ハイス]）。代用綴りは ss。" }
  ],

  /* ------------------------------------------------------------------------
     3. 日本人学習者がつまずきやすい発音ルール 10選
     ------------------------------------------------------------------------ */
  pronRules: [
    {
      pattern: "ei / ai  vs  ie",
      sound: "「アイ」vs「イー」",
      desc: "英語学習者が最も混同しやすい最重要ルール。ei は必ず「アイ」、ie は必ず長い「イー」と読みます。",
      examples: [
        { de: "Wein", kana: "ヴァイン（ワイン）" },
        { de: "Wien", kana: "ヴィーン（ウィーン）" },
        { de: "drei", kana: "ドライ（3）" },
        { de: "Liebe", kana: "リーベ（愛）" }
      ]
    },
    {
      pattern: "eu / äu",
      sound: "「オイ」 [ɔɪ̯]",
      desc: "eu と äu はどちらも同じ「オイ」の音になります。ドイツ（Deutschland）やユーロ（Euro）もこのルール！",
      examples: [
        { de: "Deutsch", kana: "ドイチュ（ドイツ語）" },
        { de: "Euro", kana: "オイロ（ユーロ）" },
        { de: "Freund", kana: "フロイント（友人）" },
        { de: "Häuser", kana: "ホイザー（家々）" }
      ]
    },
    {
      pattern: "ch（2つの音）",
      sound: "「ヒ」[ç] / 「ハ」[x]",
      desc: "直前が a, o, u, au のときは喉の奥をこする強い「ハ」[x]、それ以外（i, e, ä, ö, ü など）は日本語の「ヒ」に近い [ç] です。",
      examples: [
        { de: "ich", kana: "イヒ（私）" },
        { de: "Buch", kana: "ブーフ（本）" },
        { de: "Nacht", kana: "ナハト（夜）" },
        { de: "Küche", kana: "キュヒェ（台所）" }
      ]
    },
    {
      pattern: "sch / sp- / st-",
      sound: "「シュ / シュプ / シュト」",
      desc: "sch は常に「シュ」。さらに語頭・音節頭の sp / st も「ス」ではなく「シュプ / シュト」と発音します。",
      examples: [
        { de: "Schule", kana: "シューレ（学校）" },
        { de: "Sprache", kana: "シュプラーヘ（言語）" },
        { de: "Straße", kana: "シュトラーセ（通り）" },
        { de: "Bahnhof", kana: "バーンホーフ（駅）" }
      ]
    },
    {
      pattern: "V vs W vs Z",
      sound: "V=フ / W=ヴ / Z=ツ",
      desc: "ローマ字や英語のクセを最初にリセットする3文字。Vater は「ファーター」、Wasser は「ヴァッサー」、Zug は「ツーク」。",
      examples: [
        { de: "vier", kana: "フィーア（4）" },
        { de: "Wasser", kana: "ヴァッサー（水）" },
        { de: "Zug", kana: "ツーク（列車）" },
        { de: "zwei", kana: "ツヴァイ（2）" }
      ]
    },
    {
      pattern: "S（語頭・母音前）",
      sound: "濁る「ザ行」[z]",
      desc: "母音の前の単独 s は日本語の「サ行」ではなく濁った「ザ行」になります。濁らないのは ss / ß / 語末。",
      examples: [
        { de: "Sonne", kana: "ゾネ（太陽）" },
        { de: "Suppe", kana: "ズッペ（スープ）" },
        { de: "sehen", kana: "ゼーエン（見る）" },
        { de: "groß", kana: "グロース（大きい）" }
      ]
    },
    {
      pattern: "語末の b / d / g",
      sound: "無声化（p / t / k）",
      desc: "音節や単語の最後に来る b, d, g は濁らず p, t, k の音になります（ドイツ語特有の「末音無声化」）。",
      examples: [
        { de: "Tag", kana: "ターク（日）" },
        { de: "Kind", kana: "キント（子ども）" },
        { de: "gelb", kana: "ゲルプ（黄色）" },
        { de: "Abend", kana: "アーベント（夕方）" }
      ]
    },
    {
      pattern: "母音＋h（長音記号）",
      sound: "hを読まずに伸ばす",
      desc: "母音の後ろに置かれた h は「ハ」と読まず、直前の母音を長く伸ばすサイン（Dehnungs-h）として働きます。",
      examples: [
        { de: "gehen", kana: "ゲーエン（行く）" },
        { de: "fahren", kana: "ファーレン（乗って行く）" },
        { de: "Uhr", kana: "ウーア（時計）" },
        { de: "mehr", kana: "メーア（もっと）" }
      ]
    },
    {
      pattern: "語末の -er / -r",
      sound: "軽い「ア」[ɐ]",
      desc: "語尾の -er は巻き舌にせず、力を抜いた軽い「ア」のように響きます。カタカナの「〜アー」に近いです。",
      examples: [
        { de: "Bier", kana: "ビーア（ビール）" },
        { de: "Mutter", kana: "ムッター（母）" },
        { de: "Zimmer", kana: "ツィマー（部屋）" },
        { de: "Sommer", kana: "ゾマー（夏）" }
      ]
    },
    {
      pattern: "語末の -ig",
      sound: "「イヒ」[ɪç]",
      desc: "標準ドイツ語では、語尾の -ig は「イク」ではなく ich と同じ「イヒ」と発音されます（南部方言では「イク」もあり）。",
      examples: [
        { de: "wichtig", kana: "ヴィヒティヒ（重要）" },
        { de: "richtig", kana: "リヒティヒ（正しい）" },
        { de: "fertig", kana: "フェルティヒ（完了）" },
        { de: "König", kana: "ケーニヒ（王）" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     4. 4つの格変化シミュレーター（Kasus-Simulator）
     ------------------------------------------------------------------------ */
  caseTypes: {
    def: {
      label: "定冠詞 (der / die / das)",
      desc: "英語の the に相当。「その〜」と特定の名詞を指します。冠詞の語尾で格（は・の・に・を）をはっきり見分けるのがドイツ語の肝です。",
      rows: [
        { k: "nom", name: "1格 (Nominativ)", jp: "〜は・〜が（主語）", m: "d[er]", f: "d[ie]", n: "d[as]", p: "d[ie]" },
        { k: "gen", name: "2格 (Genitiv)", jp: "〜の（所有）", m: "d[es] +(e)s", f: "d[er]", n: "d[es] +(e)s", p: "d[er]" },
        { k: "dat", name: "3格 (Dativ)", jp: "〜に（間接目的語）", m: "d[em]", f: "d[er]", n: "d[em]", p: "d[en] +n" },
        { k: "akk", name: "4格 (Akkusativ)", jp: "〜を（直接目的語）", m: "d[en]", f: "d[ie]", n: "d[as]", p: "d[ie]" }
      ]
    },
    indef: {
      label: "不定冠詞 (ein / eine)",
      desc: "英語の a / an に相当。「ある1つの〜」。複数形には不定冠詞がつきません（無冠詞）。男性1格・中性1/4格は語尾なしの ein です。",
      rows: [
        { k: "nom", name: "1格 (Nominativ)", jp: "〜は・〜が（主語）", m: "ein", f: "ein[e]", n: "ein", p: "（無冠詞）" },
        { k: "gen", name: "2格 (Genitiv)", jp: "〜の（所有）", m: "ein[es] +(e)s", f: "ein[er]", n: "ein[es] +(e)s", p: "（無冠詞）" },
        { k: "dat", name: "3格 (Dativ)", jp: "〜に（間接目的語）", m: "ein[em]", f: "ein[er]", n: "ein[em]", p: "（無冠詞 +n）" },
        { k: "akk", name: "4格 (Akkusativ)", jp: "〜を（直接目的語）", m: "ein[en]", f: "ein[e]", n: "ein", p: "（無冠詞）" }
      ]
    },
    kein: {
      label: "否定冠詞 (kein / keine)",
      desc: "「〜がない / 1つも〜ない」（英語の no に相当）。単数は ein と同じ変化、複数は定冠詞 die の語尾と同じ変化をします。",
      rows: [
        { k: "nom", name: "1格 (Nominativ)", jp: "〜は（ない）", m: "kein", f: "kein[e]", n: "kein", p: "kein[e]" },
        { k: "gen", name: "2格 (Genitiv)", jp: "〜の（ない）", m: "kein[es] +(e)s", f: "kein[er]", n: "kein[es] +(e)s", p: "kein[er]" },
        { k: "dat", name: "3格 (Dativ)", jp: "〜に（ない）", m: "kein[em]", f: "kein[er]", n: "kein[em]", p: "kein[en] +n" },
        { k: "akk", name: "4格 (Akkusativ)", jp: "〜を（ない）", m: "kein[en]", f: "kein[e]", n: "kein", p: "kein[e]" }
      ]
    },
    mein: {
      label: "所有冠詞 (mein / meine)",
      desc: "「私の〜」（英語の my）。dein（君の）、sein（彼の）、ihr（彼女の）、unser（私たちの）もまったく同じ語尾変化です！",
      rows: [
        { k: "nom", name: "1格 (Nominativ)", jp: "私の〜は", m: "mein", f: "mein[e]", n: "mein", p: "mein[e]" },
        { k: "gen", name: "2格 (Genitiv)", jp: "私の〜の", m: "mein[es] +(e)s", f: "mein[er]", n: "mein[es] +(e)s", p: "mein[er]" },
        { k: "dat", name: "3格 (Dativ)", jp: "私の〜に", m: "mein[em]", f: "mein[er]", n: "mein[em]", p: "mein[en] +n" },
        { k: "akk", name: "4格 (Akkusativ)", jp: "私の〜を", m: "mein[en]", f: "mein[e]", n: "mein", p: "mein[e]" }
      ]
    }
  },

  caseExamples: {
    nom: {
      title: "1格（Nominativ）＝ 日本語の「〜は・〜が」",
      dePlain: "Der Zug nach München ist pünktlich.",
      deHtml: "<mark>Der Zug</mark> nach München ist pünktlich.",
      kana: "デア ツーク ナーハ ミュンヘン イスト ピュンクトリヒ",
      jp: "ミュンヘン行きの<strong>その列車は</strong>定刻どおりです。",
      note: "文の主語（〜は・〜が）は常に1格。名詞は辞書に載っている基本の冠詞（der / die / das）のまま使います。"
    },
    gen: {
      title: "2格（Genitiv）＝ 日本語の「〜の」",
      dePlain: "Das ist das Schloss des Königs.",
      deHtml: "Das ist das Schloss <mark>des Königs</mark>.",
      kana: "ダス イスト ダス シュロス デス ケーニヒス",
      jp: "あれは<strong>その王の</strong>お城です。",
      note: "「〜の」を表す所有の格。男性・中性名詞の2格では冠詞が des になり、名詞の後ろにも -(e)s がつきます（日常会話では von + 3格で言い換えることも多いです）。"
    },
    dat: {
      title: "3格（Dativ）＝ 日本語の「〜に」",
      dePlain: "Ich gebe dem Freund ein Buch.",
      deHtml: "Ich gebe <mark>dem Freund</mark> ein Buch.",
      kana: "イヒ ゲーベ デム フロイント アイン ブーフ",
      jp: "私は<strong>その友人に</strong>本を1冊あげます。",
      note: "「誰に・何に」を表すのが3格。男性 der → dem、女性 die → der、中性 das → dem、複数 die → den (+名詞にn) へと変化します。前置詞 mit（〜と一緒に）の後ろも常に3格！"
    },
    akk: {
      title: "4格（Akkusativ）＝ 日本語の「〜を」",
      dePlain: "Ich trinke den Kaffee ohne Zucker.",
      deHtml: "Ich trinke <mark>den Kaffee</mark> ohne Zucker.",
      kana: "イヒ トリンケ デン カフェ オーネ ツッカー",
      jp: "私は<strong>そのコーヒーを</strong>砂糖なしで飲みます。",
      note: "嬉しい法則！4格で形が変わるのは実は「男性名詞だけ」（der → den / ein → einen）。女性・中性・複数は1格とまったく同じ形なので、まず男性4格の -n を覚えるだけで一気に楽になります。"
    }
  },

  /* ------------------------------------------------------------------------
     5. 重要動詞 12選（現在人称変化 ＆ 完了形）
     ------------------------------------------------------------------------ */
  verbs: [
    {
      inf: "lernen",
      jp: "学ぶ・勉強する",
      type: "規則動詞（基本型）",
      perfekt: "hat gelernt",
      tip: "ドイツ語動詞の最も素直なお手本。語幹 lern- に -e / -st / -t / -en / -t / -en をつけるだけ！",
      forms: [
        { p: "ich（私）", stem: "lern", end: "e" },
        { p: "du（君）", stem: "lern", end: "st" },
        { p: "er / sie / es（彼・彼女・それ）", stem: "lern", end: "t" },
        { p: "wir（私たち）", stem: "lern", end: "en" },
        { p: "ihr（君たち）", stem: "lern", end: "t" },
        { p: "sie / Sie（彼ら・あなた）", stem: "lern", end: "en" }
      ],
      exampleDe: "Ich lerne jeden Tag ein bisschen Deutsch.",
      exampleJp: "私は毎日少しずつドイツ語を勉強しています。"
    },
    {
      inf: "sein",
      jp: "〜である・〜にいる（英語の be）",
      type: "最重要・不規則動詞",
      perfekt: "ist gewesen",
      tip: "英語の am / is / are と同様、最も頻繁に使うため丸暗記が必須です。ich bin / du bist / er ist。",
      forms: [
        { p: "ich（私）", stem: "", end: "bin" },
        { p: "du（君）", stem: "", end: "bist" },
        { p: "er / sie / es", stem: "", end: "ist" },
        { p: "wir（私たち）", stem: "", end: "sind" },
        { p: "ihr（君たち）", stem: "", end: "seid" },
        { p: "sie / Sie", stem: "", end: "sind" }
      ],
      exampleDe: "Berlin ist sehr lebendig und international.",
      exampleJp: "ベルリンはとても活気があり国際的です。"
    },
    {
      inf: "haben",
      jp: "持っている（英語の have）",
      type: "重要・一部不規則",
      perfekt: "hat gehabt",
      tip: "du と er/sie/es で b が落ちる（hast / hat）のがポイント。現在完了形の助動詞としても大活躍します。",
      forms: [
        { p: "ich（私）", stem: "hab", end: "e" },
        { p: "du（君）", stem: "ha", end: "st" },
        { p: "er / sie / es", stem: "ha", end: "t" },
        { p: "wir（私たち）", stem: "hab", end: "en" },
        { p: "ihr（君たち）", stem: "hab", end: "t" },
        { p: "sie / Sie", stem: "hab", end: "en" }
      ],
      exampleDe: "Haben Sie heute Nachmittag Zeit?",
      exampleJp: "今日の午後、お時間はありますか？"
    },
    {
      inf: "machen",
      jp: "する・作る（英語の make/do）",
      type: "規則動詞",
      perfekt: "hat gemacht",
      tip: "「写真を撮る (Fotos machen)」「旅行する (eine Reise machen)」など、万能に使える超頻出動詞です。",
      forms: [
        { p: "ich（私）", stem: "mach", end: "e" },
        { p: "du（君）", stem: "mach", end: "st" },
        { p: "er / sie / es", stem: "mach", end: "t" },
        { p: "wir（私たち）", stem: "mach", end: "en" },
        { p: "ihr（君たち）", stem: "mach", end: "t" },
        { p: "sie / Sie", stem: "mach", end: "en" }
      ],
      exampleDe: "Wir machen im Sommer eine Reise nach Bayern.",
      exampleJp: "私たちは夏にバイエルンへ旅行します。"
    },
    {
      inf: "wohnen",
      jp: "住んでいる",
      type: "規則動詞",
      perfekt: "hat gewohnt",
      tip: "自己紹介の定番動詞。「Wo wohnen Sie?（どこにお住まいですか？）」に対して「Ich wohne in Tokio.」と答えます。",
      forms: [
        { p: "ich（私）", stem: "wohn", end: "e" },
        { p: "du（君）", stem: "wohn", end: "st" },
        { p: "er / sie / es", stem: "wohn", end: "t" },
        { p: "wir（私たち）", stem: "wohn", end: "en" },
        { p: "ihr（君たち）", stem: "wohn", end: "t" },
        { p: "sie / Sie", stem: "wohn", end: "en" }
      ],
      exampleDe: "Meine Freundin wohnt seit drei Jahren in Hamburg.",
      exampleJp: "私の友人は3年前からハンブルクに住んでいます。"
    },
    {
      inf: "sprechen",
      jp: "話す（言語を話す）",
      type: "幹母音変化（e → i）",
      perfekt: "hat gesprochen",
      tip: "du と er/sie/es のときだけ語幹の e が i に変わります（sprichst / spricht）。他の人称は規則どおり！",
      forms: [
        { p: "ich（私）", stem: "sprech", end: "e" },
        { p: "du（君）", stem: "sprich", end: "st" },
        { p: "er / sie / es", stem: "sprich", end: "t" },
        { p: "wir（私たち）", stem: "sprech", end: "en" },
        { p: "ihr（君たち）", stem: "sprech", end: "t" },
        { p: "sie / Sie", stem: "sprech", end: "en" }
      ],
      exampleDe: "Sprechen Sie Japanisch oder Englisch?",
      exampleJp: "日本語か英語を話されますか？"
    },
    {
      inf: "fahren",
      jp: "（乗り物で）行く・運転する",
      type: "幹母音変化（a → ä）",
      perfekt: "ist gefahren",
      tip: "du と er/sie/es で a にウムラウトがつき ä になります（fährst / fährt）。移動を表すので完了形は sein を使用。",
      forms: [
        { p: "ich（私）", stem: "fahr", end: "e" },
        { p: "du（君）", stem: "fähr", end: "st" },
        { p: "er / sie / es", stem: "fähr", end: "t" },
        { p: "wir（私たち）", stem: "fahr", end: "en" },
        { p: "ihr（君たち）", stem: "fahr", end: "t" },
        { p: "sie / Sie", stem: "fahr", end: "en" }
      ],
      exampleDe: "Der ICE fährt in vier Stunden von Berlin nach München.",
      exampleJp: "ICE（高速鉄道）はベルリンからミュンヘンまで4時間で走ります。"
    },
    {
      inf: "lesen",
      jp: "読む",
      type: "幹母音変化（e → ie）",
      perfekt: "hat gelesen",
      tip: "du と er/sie/es で e → ie に変化し、語幹が s で終わるため du の語尾は -t だけ（liest）になります。",
      forms: [
        { p: "ich（私）", stem: "les", end: "e" },
        { p: "du（君）", stem: "lies", end: "t" },
        { p: "er / sie / es", stem: "lies", end: "t" },
        { p: "wir（私たち）", stem: "les", end: "en" },
        { p: "ihr（君たち）", stem: "les", end: "t" },
        { p: "sie / Sie", stem: "les", end: "en" }
      ],
      exampleDe: "Sie liest gern deutsche Romane im Café.",
      exampleJp: "彼女はカフェでドイツの小説を読むのが好きです。"
    },
    {
      inf: "werden",
      jp: "〜になる（未来・受動の助動詞）",
      type: "重要・不規則変化",
      perfekt: "ist geworden",
      tip: "「〜になる」だけでなく、未来形（wird + 不定詞）や受動態を作る超重要動詞。du wirst / er wird。",
      forms: [
        { p: "ich（私）", stem: "werd", end: "e" },
        { p: "du（君）", stem: "wir", end: "st" },
        { p: "er / sie / es", stem: "wir", end: "d" },
        { p: "wir（私たち）", stem: "werd", end: "en" },
        { p: "ihr（君たち）", stem: "werd", end: "et" },
        { p: "sie / Sie", stem: "werd", end: "en" }
      ],
      exampleDe: "Im Dezember wird es in Deutschland früh dunkel.",
      exampleJp: "12月のドイツは早く暗くなります。"
    },
    {
      inf: "können",
      jp: "〜できる（英語の can）",
      type: "話法助動詞（単数語尾なし）",
      perfekt: "hat gekonnt",
      tip: "話法助動詞は ich と er/sie/es が「同じ形（語尾ゼロ）」になるのが鉄則！本動詞の原形は文末に置きます。",
      forms: [
        { p: "ich（私）", stem: "kann", end: "" },
        { p: "du（君）", stem: "kann", end: "st" },
        { p: "er / sie / es", stem: "kann", end: "" },
        { p: "wir（私たち）", stem: "könn", end: "en" },
        { p: "ihr（君たち）", stem: "könn", end: "t" },
        { p: "sie / Sie", stem: "könn", end: "en" }
      ],
      exampleDe: "Können Sie das bitte noch einmal langsam sagen?",
      exampleJp: "もう一度ゆっくり言っていただけますか？"
    },
    {
      inf: "möchten",
      jp: "〜したい・〜をいただきたい（丁寧）",
      type: "話法助動詞的表現（mögen接続法II式）",
      perfekt: "—（主に現在形で使用）",
      tip: "カフェやレストランの注文で最強の丁寧表現。「Ich möchte einen Kaffee, bitte.（コーヒーを1つお願いします）」。",
      forms: [
        { p: "ich（私）", stem: "möcht", end: "e" },
        { p: "du（君）", stem: "möcht", end: "est" },
        { p: "er / sie / es", stem: "möcht", end: "e" },
        { p: "wir（私たち）", stem: "möcht", end: "en" },
        { p: "ihr（君たち）", stem: "möcht", end: "et" },
        { p: "sie / Sie", stem: "möcht", end: "en" }
      ],
      exampleDe: "Ich möchte gern eine Brezel und einen Apfelsaft.",
      exampleJp: "プレッツェルを1つとリンゴジュースをお願いします。"
    },
    {
      inf: "müssen",
      jp: "〜しなければならない（英語の must）",
      type: "話法助動詞",
      perfekt: "hat gemusst",
      tip: "「muss / musst / muss」と単数でウムラウトが消えます。否定の nicht müssen は「〜しなくてよい（禁止ではない）」。",
      forms: [
        { p: "ich（私）", stem: "muss", end: "" },
        { p: "du（君）", stem: "muss", end: "t" },
        { p: "er / sie / es", stem: "muss", end: "" },
        { p: "wir（私たち）", stem: "müss", end: "en" },
        { p: "ihr（君たち）", stem: "müss", end: "t" },
        { p: "sie / Sie", stem: "müss", end: "en" }
      ],
      exampleDe: "Ich muss morgen früh zum Hauptbahnhof gehen.",
      exampleJp: "明日の朝、中央駅へ行かなければなりません。"
    }
  ],

  /* ------------------------------------------------------------------------
     6. 語順＆枠構造ビジュアルモデル（Wortstellung & Satzklammer）
     ------------------------------------------------------------------------ */
  wordOrderModels: [
    {
      id: "v2-basic",
      label: "基本の平叙文 (V2)",
      sentence: "Ich lerne heute Deutsch.",
      jp: "私は今日、ドイツ語を勉強します。",
      rule: "ドイツ語の平叙文では、人称変化した動詞（定動詞）が必ず「第2位（V2）」に座ります。",
      slots: [
        { pos: "第1位（主語）", token: "Ich", role: "normal" },
        { pos: "第2位 ★定動詞", token: "lerne", role: "v2" },
        { pos: "第3位（時）", token: "heute", role: "normal" },
        { pos: "第4位（目的語）", token: "Deutsch.", role: "normal" }
      ]
    },
    {
      id: "v2-invert",
      label: "時を先頭に置くと倒置",
      sentence: "Heute lerne ich Deutsch.",
      jp: "今日、私はドイツ語を勉強します。",
      rule: "「Heute（今日）」を第1位に置いても、動詞は第2位から一歩も動きません！そのため主語 ich が第3位に回ります（主語と動詞の倒置）。",
      slots: [
        { pos: "第1位（時・強調）", token: "Heute", role: "normal" },
        { pos: "第2位 ★定動詞", token: "lerne", role: "v2" },
        { pos: "第3位（主語）", token: "ich", role: "normal" },
        { pos: "第4位（目的語）", token: "Deutsch.", role: "normal" }
      ]
    },
    {
      id: "modal-bracket",
      label: "枠構造（助動詞＋文末原形）",
      sentence: "Ich möchte in München wohnen.",
      jp: "私はミュンヘンに住みたいです。",
      rule: "助動詞が第2位、本動詞の原形が文末に置かれ、2つの動詞で文の中身をサンドイッチする「枠構造（Satzklammer）」を作ります。",
      slots: [
        { pos: "第1位（主語）", token: "Ich", role: "normal" },
        { pos: "第2位 ★助動詞", token: "möchte", role: "v2" },
        { pos: "枠の中（場所）", token: "in München", role: "normal" },
        { pos: "文末 ★本動詞原形", token: "wohnen.", role: "end" }
      ]
    },
    {
      id: "separable",
      label: "分離動詞の枠構造",
      sentence: "Der Zug kommt um neun Uhr an.",
      jp: "その列車は9時に到着します。",
      rule: "ankommen（到着する）のような分離動詞は、現在形では前つづり an が切り離されて文末へ飛びます！最後まで聞き逃さないのがドイツ語リスニングのコツ。",
      slots: [
        { pos: "第1位（主語）", token: "Der Zug", role: "normal" },
        { pos: "第2位 ★動詞本体", token: "kommt", role: "v2" },
        { pos: "枠の中（時刻）", token: "um neun Uhr", role: "normal" },
        { pos: "文末 ★分離前綴り", token: "an.", role: "end" }
      ]
    },
    {
      id: "subordinate",
      label: "副文（weil の動詞後置）",
      sentence: "Ich lerne Deutsch, weil ich Deutschland mag.",
      jp: "ドイツが好きなので、ドイツ語を勉強しています。",
      rule: "weil（〜なので）、dass（〜ということ）、wenn（〜のとき）などの従属接続詞が導く副文では、定動詞が「一番最後」へ移動します（日本語の語順にそっくり！）。",
      slots: [
        { pos: "主文", token: "Ich lerne Deutsch,", role: "normal" },
        { pos: "従属接続詞", token: "weil", role: "normal" },
        { pos: "主語＋目的語", token: "ich Deutschland", role: "normal" },
        { pos: "文末 ★定動詞", token: "mag.", role: "end" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     7. 日本語に溶け込んだドイツ語 ＆ 英語との姉妹関係
     ------------------------------------------------------------------------ */
  loanwords: [
    { jp: "アルバイト", de: "die Arbeit", kana: "アルバイト", note: "ドイツ語では非正規に限らず「労働・仕事全般」を意味します（学生バイトは Nebenjob / Studentenjob）。" },
    { jp: "リュックサック", de: "der Rucksack", kana: "リュックザック", note: "Rücken（背中）＋ Sack（袋）。そのまま英語圏でも使われるドイツ語です。" },
    { jp: "バウムクーヘン", de: "der Baumkuchen", kana: "バウムクーヘン", note: "Baum（木）＋ Kuchen（ケーキ）。実は日本の方がドイツ本国より圧倒的に普及しているお菓子です！" },
    { jp: "エネルギー", de: "die Energie", kana: "エネルギ―", note: "英語エナジーではなくドイツ語読みが定着。日本の近代科学・医学がドイツから学んだ名残です。" },
    { jp: "アレルギー", de: "die Allergie", kana: "アレルギ―", note: "オーストリアの小児科医ピルケが1906年に命名した医学用語がそのまま日本語に入りました。" },
    { jp: "カルテ", de: "die Karte", kana: "カルテ", note: "原義は「カード・地図・メニュー」。日本の医療現場では診療録（Krankenkarte）の略として定着。" },
    { jp: "グミ", de: "der Gummi", kana: "グミ", note: "本来は「ゴム」。ドイツのハリボー社（ボン発祥）のグミベア（Gummibärchen）が世界中で大ヒット。" },
    { jp: "メルヘン", de: "das Märchen", kana: "メーアヒェン", note: "グリム童話（Grimms Märchen）でおなじみ「童話・おとぎ話」。-chen がつくので中性名詞 das！" },
    { jp: "ヒュッテ", de: "die Hütte", kana: "ヒュッテ", note: "山小屋。日本の登山文化にはアイゼン（Steigeisen）、ザイル（Seil）、ゲレンデ（Gelände）などドイツ語が満載です。" },
    { jp: "テーマ", de: "das Thema", kana: "テーマ", note: "ギリシャ語由来ですが、英語のシーム（theme）ではなくドイツ語読みの「テーマ」が定着しました。" },
    { jp: "ノイローゼ", de: "die Neurose", kana: "ノイローゼ", note: "神経症を指すドイツ医学由来の言葉。現代ドイツでは一般的な日常語より専門用語として使われます。" },
    { jp: "シュラフ", de: "der Schlafsack", kana: "シュラーフザック", note: "Schlaf（睡眠）＋ Sack（袋）で寝袋。登山用語では略して「シュラフ」と呼ばれます。" }
  ],

  cognates: [
    { de: "das Wasser", en: "water", jp: "水", shift: "英語 t ↔ ドイツ語 ss / z" },
    { de: "der Apfel", en: "apple", jp: "りんご", shift: "英語 p ↔ ドイツ語 pf / f" },
    { de: "das Buch", en: "book", jp: "本", shift: "英語 k ↔ ドイツ語 ch" },
    { de: "der Tag", en: "day", jp: "日", shift: "英語 d ↔ ドイツ語 t" },
    { de: "gut", en: "good", jp: "良い", shift: "英語 d ↔ ドイツ語 t" },
    { de: "das Haus", en: "house", jp: "家", shift: "語彙の核が共通（西ゲルマン語派）" },
    { de: "der Freund", en: "friend", jp: "友人", shift: "英語 ie ↔ ドイツ語 eu" },
    { de: "trinken", en: "drink", jp: "飲む", shift: "基本動詞の多くが英語とそっくり" }
  ],

  /* ------------------------------------------------------------------------
     8. 実践シーン別フレーズ帳（30フレーズ / 6カテゴリー）
     ------------------------------------------------------------------------ */
  phrases: [
    // あいさつ・基本
    { cat: "greet", catLabel: "あいさつ・基本", de: "Guten Tag!", kana: "グーテン ターク", jp: "こんにちは！", tip: "昼間の最も標準的で丁寧な挨拶。朝は Guten Morgen!、夕方は Guten Abend!、カジュアルには Hallo! を使います。" },
    { cat: "greet", catLabel: "あいさつ・基本", de: "Vielen Dank! / Danke schön!", kana: "フィーレン ダンク / ダンケ シェーン", jp: "ありがとうございます！", tip: "返答は「Bitte schön!（どういたしまして）」や「Gern geschehen!（喜んで）」が自然です。" },
    { cat: "greet", catLabel: "あいさつ・基本", de: "Entschuldigung!", kana: "エントシュルディグング", jp: "すみません / 失礼します", tip: "店員さんを呼ぶとき、人混みを通るとき、軽く謝るときまで万能に使える最重要フレーズです。" },
    { cat: "greet", catLabel: "あいさつ・基本", de: "Auf Wiedersehen! / Tschüss!", kana: "アウフ ヴィーダーゼーエン / チュース", jp: "さようなら / またね！", tip: "お店や目上の人には Auf Wiedersehen!、友人やカジュアルな場面では Tschüss!（北部〜全国で広く通用）を使います。" },
    { cat: "greet", catLabel: "あいさつ・基本", de: "Wie geht es Ihnen?", kana: "ヴィー ゲート エス イーネン", jp: "お元気ですか？（丁寧）", tip: "親しい間柄なら「Wie geht's?（ヴィー ゲーツ）」。返事は「Gut, danke! Und Ihnen?（元気です、あなたは？）」が定番。" },

    // カフェ・レストラン
    { cat: "cafe", catLabel: "カフェ・レストラン", de: "Ich möchte einen Kaffee, bitte.", kana: "イヒ メヒテ アイネン カフェ ビッテ", jp: "コーヒーを1つお願いします。", tip: "注文の黄金パターン「Ich möchte + 4格 + bitte」。ビールなら ein Bier、炭酸なしの水なら ein stilles Wasser。" },
    { cat: "cafe", catLabel: "カフェ・レストラン", de: "Die Speisekarte, bitte.", kana: "ディ シュパイゼカルテ ビッテ", jp: "メニューをお願いします。", tip: "ドイツのレストランでは好きな席に座り、店員さんと目を合わせて注文するのが一般的です。" },
    { cat: "cafe", catLabel: "カフェ・レストラン", de: "Zahlen, bitte!", kana: "ツァーレン ビッテ", jp: "お会計をお願いします！", tip: "レジではなくテーブル会計が基本。「Zusammen oder getrennt?（ご一緒ですか、別々ですか？）」と聞かれます。" },
    { cat: "cafe", catLabel: "カフェ・レストラン", de: "Getrennt, bitte. / Stimmt so.", kana: "ゲトレント ビッテ / シュティムト ゾー", jp: "別々でお願いします / お釣りは結構です。", tip: "チップ込みの切りのいい金額を伝えて「Stimmt so!（それで合っています＝お釣り不要）」と言うとスマートです。" },
    { cat: "cafe", catLabel: "カフェ・レストラン", de: "Es schmeckt sehr gut!", kana: "エス シュメクト ゼーア グート", jp: "とても美味しいです！", tip: "食事中に店員さんから「Schmeckt es Ihnen?（お味はどうですか？）」とよく聞かれます。笑顔で「Sehr gut!」と返しましょう。" },
    { cat: "cafe", catLabel: "カフェ・レストラン", de: "Zum Mitnehmen, bitte.", kana: "ツム ミットネーメン ビッテ", jp: "テイクアウト（持ち帰り）でお願いします。", tip: "パン屋やカフェで「Hier essen oder zum Mitnehmen?（店内ですか持ち帰りですか？）」と聞かれたときの定番回答。" },

    // 鉄道・移動
    { cat: "rail", catLabel: "鉄道・移動", de: "Wo ist der Hauptbahnhof?", kana: "ヴォー イスト デア ハウプトバーンホーフ", jp: "中央駅はどこですか？", tip: "主要都市の中央駅は Hbf (Hauptbahnhof) と略記されます。Sバーン（近郊電車）やUバーン（地下鉄）との乗換拠点です。" },
    { cat: "rail", catLabel: "鉄道・移動", de: "Eine Fahrkarte nach München, bitte.", kana: "アイネ ファールカルテ ナーハ ミュンヘン ビッテ", jp: "ミュンヘン行きの切符を1枚お願いします。", tip: "往復なら hin und zurück（ヒン ウント ツリュク）。券売機は英語表示にも切り替えられます。" },
    { cat: "rail", catLabel: "鉄道・移動", de: "Von welchem Gleis fährt der Zug ab?", kana: "フォン ヴェルヒェム グライス フェーアト デア ツーク アップ", jp: "その列車は何番線から出発しますか？", tip: "ドイツ鉄道（DB）は直前のホーム変更（Gleiswechsel）が珍しくないため、電光掲示板の Gleis 表示を要チェック！" },
    { cat: "rail", catLabel: "鉄道・移動", de: "Ist dieser Platz noch frei?", kana: "イスト ディーザー プラッツ ノッホ フライ", jp: "この席はまだ空いていますか？", tip: "ICEなど長距離列車で指定席表示（ggf. freigeben 等）がない席に座る前のマナーとして必ず一言かけます。" },
    { cat: "rail", catLabel: "鉄道・移動", de: "Muss ich hier umsteigen?", kana: "ムス イヒ ヒーア ウムシュタイゲン", jp: "ここで乗り換える必要がありますか？", tip: "umsteigen は分離動詞。「Wo muss ich aussteigen?（どこで降りればいいですか？）」も合わせて覚えると安心です。" },

    // 買い物・ホテル
    { cat: "shop", catLabel: "買い物・ホテル", de: "Wie viel kostet das?", kana: "ヴィー フィール コステット ダス", jp: "これはいくらですか？", tip: "クリスマスマーケットや市場で大活躍。値段を言われたら数字（ユーロ Euro / セント Cent）を聞き取ります。" },
    { cat: "shop", catLabel: "買い物・ホテル", de: "Kann ich mit Karte bezahlen?", kana: "カン イヒ ミット カルテ ベツァーレン", jp: "カードで支払えますか？", tip: "ドイツは近年キャッシュレスが進みましたが、小規模なパン屋や屋台は現金（Bargeld）のみの場合もあるため確認が安心。" },
    { cat: "shop", catLabel: "買い物・ホテル", de: "Ich habe ein Zimmer reserviert.", kana: "イヒ ハーベ アイン ツィマー レゼルヴィーアト", jp: "部屋を予約しています。", tip: "ホテルチェックインの基本フレーズ。続けて「Mein Name ist ...（私の名前は〜です）」と伝えます。" },
    { cat: "shop", catLabel: "買い物・ホテル", de: "Ich schaue mich nur um, danke.", kana: "イヒ シャウエ ミヒ ヌーア ウム ダンケ", jp: "見ているだけです、ありがとう。", tip: "お店で「Kann ich Ihnen helfen?（何かお探しですか？）」と声をかけられたときの丁寧な返し方。" },
    { cat: "shop", catLabel: "買い物・ホテル", de: "Brauche ich eine Tüte? Nein, danke.", kana: "ブラウヒェ イヒ アイネ テューテ？ナイン ダンケ", jp: "袋はいりますか？いいえ、結構です。", tip: "スーパーのレジは超高速！エコバッグ（Stofftasche）を持参し、商品のバーコードが通ったらすぐ袋へ詰めるのがドイツ流。" },

    // 困ったとき・学習中
    { cat: "help", catLabel: "困ったとき", de: "Sprechen Sie Englisch?", kana: "シュプレヒェン ジー エングリシュ", jp: "英語を話されますか？", tip: "都市部や若い世代は高い英語力を持ちますが、最初にドイツ語で一言尋ねるとぐっと親切に対応してもらえます。" },
    { cat: "help", catLabel: "困ったとき", de: "Können Sie das bitte langsamer sagen?", kana: "ケネン ジー ダス ビッテ ラングザーマー ザーゲン", jp: "もう少しゆっくり言っていただけますか？", tip: "学習中の最強フレーズ。「Ich lerne noch Deutsch.（まだドイツ語を勉強中です）」を添えると大抵ほほ笑んでもらえます。" },
    { cat: "help", catLabel: "困ったとき", de: "Ich verstehe das leider nicht.", kana: "イヒ フェアシュテーエ ダス ライダー ニヒト", jp: "すみません、それが分かりません。", tip: "leider（残念ながら）を入れると、ぶっきらぼうにならず柔らかい丁寧表現になります。" },
    { cat: "help", catLabel: "困ったとき", de: "Wo ist die Toilette, bitte?", kana: "ヴォー イスト ディ トイレッテ ビッテ", jp: "お手洗いはどこですか？", tip: "駅や商業施設のトイレは有料（0.5〜1ユーロ）が多いので、小銭やタッチ決済カードを用意しておくと安心です。" },
    { cat: "help", catLabel: "困ったとき", de: "Hilfe! Ich brauche einen Arzt.", kana: "ヒルフェ！イヒ ブラウヒェ アイネン アルツト", jp: "助けて！医者が必要です。", tip: "ドイツの緊急通報は警察 110、救急・消防 112（EU共通）。薬局は赤い A マークの Apotheke です。" },

    // 交流・褒める
    { cat: "social", catLabel: "交流・褒める", de: "Ich komme aus Japan.", kana: "イヒ コメ アウス ヤーパン", jp: "日本から来ました。", tip: "親日家が多く、アニメ・食・伝統文化・鉄道など会話が弾みやすい一言です。" },
    { cat: "social", catLabel: "交流・褒める", de: "Diese Stadt ist wunderschön!", kana: "ディーゼ シュタット イスト ヴンダーシェーン", jp: "この街は本当に美しいですね！", tip: "wunderschön（息を呑むほど美しい）は地元の人に喜ばれる最高の褒め言葉です。" },
    { cat: "social", catLabel: "交流・褒める", de: "Prost! / Zum Wohl!", kana: "プロースト / ツム ヴォール", jp: "乾杯！", tip: "ドイツの乾杯マナーは「相手の目を見てグラスを合わせる」こと！目を逸らすと『7年間運が悪くなる』というジョークがあります。" },
    { cat: "social", catLabel: "交流・褒める", de: "Schönes Wochenende!", kana: "シェーネス ヴォッヘンエンデ", jp: "よい週末を！", tip: "金曜の午後、お店・職場・駅の売店まで街中で飛び交う温かい挨拶。返事は「Gleichfalls!（あなたもね！）」。" }
  ],

  /* ------------------------------------------------------------------------
     9. 基本単語フラッシュカード（36語 / 5カテゴリー）
     ------------------------------------------------------------------------ */
  vocabCards: [
    // 基本名詞
    { id: "v01", cat: "noun", article: "der", word: "Tag", plural: "die Tage", kana: "ターク", jp: "日・昼間", ex: "Guten Tag!（こんにちは）" },
    { id: "v02", cat: "noun", article: "die", word: "Zeit", plural: "die Zeiten", kana: "ツァイト", jp: "時間・時代", ex: "Ich habe heute Zeit.（今日は時間がある）" },
    { id: "v03", cat: "noun", article: "das", word: "Buch", plural: "die Bücher", kana: "ブーフ", jp: "本", ex: "Das Buch ist spannend.（その本は面白い）" },
    { id: "v04", cat: "noun", article: "der", word: "Freund", plural: "die Freunde", kana: "フロイント", jp: "友人（男性）", ex: "Er ist mein bester Freund.（彼は私の親友だ）" },
    { id: "v05", cat: "noun", article: "die", word: "Sprache", plural: "die Sprachen", kana: "シュプラーヘ", jp: "言語・言葉", ex: "Deutsch ist eine schöne Sprache.（ドイツ語は美しい言語だ）" },
    { id: "v06", cat: "noun", article: "das", word: "Haus", plural: "die Häuser", kana: "ハウス", jp: "家・建物", ex: "Wir bleiben zu Hause.（私たちは家にいる）" },
    { id: "v07", cat: "noun", article: "die", word: "Musik", plural: "—（不可算）", kana: "ムジーク", jp: "音楽", ex: "Ich höre gern klassische Musik.（クラシック音楽をよく聴く）" },
    { id: "v08", cat: "noun", article: "das", word: "Wetter", plural: "—（不可算）", kana: "ヴェッター", jp: "天気", ex: "Heute ist das Wetter wunderbar.（今日は素晴らしい天気だ）" },

    // 動詞
    { id: "v09", cat: "verb", article: "", word: "sprechen", plural: "spricht / hat gesprochen", kana: "シュプレヒェン", jp: "話す", ex: "Ich spreche ein wenig Deutsch.（少しドイツ語を話します）" },
    { id: "v10", cat: "verb", article: "", word: "verstehen", plural: "versteht / hat verstanden", kana: "フェアシュテーエン", jp: "理解する・分かる", ex: "Jetzt verstehe ich!（今わかりました！）" },
    { id: "v11", cat: "verb", article: "", word: "reisen", plural: "reist / ist gereist", kana: "ライゼン", jp: "旅をする", ex: "Ich reise gern mit dem Zug.（列車で旅するのが好きです）" },
    { id: "v12", cat: "verb", article: "", word: "essen", plural: "isst / hat gegessen", kana: "エッセン", jp: "食べる", ex: "Was möchtest du essen?（何を食べたい？）" },
    { id: "v13", cat: "verb", article: "", word: "trinken", plural: "trinkt / hat getrunken", kana: "トリンケン", jp: "飲む", ex: "Wir trinken Apfelschorle.（リンゴ炭酸割りを飲みます）" },
    { id: "v14", cat: "verb", article: "", word: "kaufen", plural: "kauft / hat gekauft", kana: "カウフェン", jp: "買う", ex: "Ich kaufe frisches Brot.（焼きたてのパンを買います）" },
    { id: "v15", cat: "verb", article: "", word: "besuchen", plural: "besucht / hat besucht", kana: "ベズーヘン", jp: "訪れる・訪問する", ex: "Wir besuchen das Museum.（博物館を訪れます）" },

    // 形容詞
    { id: "v16", cat: "adj", article: "", word: "schön", plural: "schöner / am schönsten", kana: "シェーン", jp: "美しい・素敵な", ex: "Was für ein schöner Tag!（なんて素敵な日だろう！）" },
    { id: "v17", cat: "adj", article: "", word: "lecker", plural: "leckerer / am leckersten", kana: "レッカー", jp: "おいしい", ex: "Die Brezel ist sehr lecker.（プレッツェルはとても美味しい）" },
    { id: "v18", cat: "adj", article: "", word: "pünktlich", plural: "—", kana: "ピュンクトリヒ", jp: "時間どおりの・正確な", ex: "Der Bus kommt pünktlich.（バスは定刻に来る）" },
    { id: "v19", cat: "adj", article: "", word: "gemütlich", plural: "gemütlicher", kana: "ゲミュートリヒ", jp: "居心地がよい・くつろげる", ex: "Dieses Café ist sehr gemütlich.（このカフェはとても居心地がよい）" },
    { id: "v20", cat: "adj", article: "", word: "wichtig", plural: "wichtiger", kana: "ヴィヒティヒ", jp: "重要な・大切な", ex: "Eine Pause ist wichtig.（休憩は大切だ）" },
    { id: "v21", cat: "adj", article: "", word: "freundlich", plural: "freundlicher", kana: "フロイントリヒ", jp: "親切な・友好的な", ex: "Die Leute hier sind sehr freundlich.（ここの人々はとても親切だ）" },
    { id: "v22", cat: "adj", article: "", word: "günstig", plural: "günstiger", kana: "ギュンスティヒ", jp: "手頃な・お得な", ex: "Das Ticket ist überraschend günstig.（そのチケットは驚くほどお得だ）" },

    // 旅と食
    { id: "v23", cat: "food", article: "das", word: "Brot", plural: "die Brote", kana: "ブロート", jp: "パン", ex: "Deutschland hat über 3.000 Brotsorten.（ドイツには3,000種以上のパンがある）" },
    { id: "v24", cat: "food", article: "die", word: "Brezel", plural: "die Brezeln", kana: "ブレーツェル", jp: "プレッツェル", ex: "Morgens esse ich eine Butterbrezel.（朝はバタープレッツェルを食べます）" },
    { id: "v25", cat: "food", article: "das", word: "Bier", plural: "die Biere", kana: "ビーア", jp: "ビール", ex: "Ein kleines Helles, bitte.（小サイズのヘレスビールを1杯）" },
    { id: "v26", cat: "food", article: "die", word: "Wurst", plural: "die Würste", kana: "ヴルスト", jp: "ソーセージ", ex: "Currywurst ist typisch für Berlin.（カリーヴルストはベルリン名物）" },
    { id: "v27", cat: "food", article: "der", word: "Kuchen", plural: "die Kuchen", kana: "クーヘン", jp: "ケーキ・焼き菓子", ex: "Sonntags gibt es Kaffee und Kuchen.（日曜はコーヒーとケーキの時間）" },
    { id: "v28", cat: "food", article: "das", word: "Wasser", plural: "—", kana: "ヴァッサー", jp: "水", ex: "Mit oder ohne Kohlensäure?（炭酸ありですか、なしですか？）" },
    { id: "v29", cat: "food", article: "die", word: "Rechnung", plural: "die Rechnungen", kana: "レヒヌング", jp: "お会計・請求書", ex: "Die Rechnung, bitte!（お会計をお願いします）" },

    // 街と文化
    { id: "v30", cat: "city", article: "die", word: "Stadt", plural: "die Städte", kana: "シュタット", jp: "都市・街", ex: "Welche Stadt gefällt dir am besten?（どの街が一番好き？）" },
    { id: "v31", cat: "city", article: "der", word: "Bahnhof", plural: "die Bahnhöfe", kana: "バーンホーフ", jp: "駅", ex: "Wir treffen uns am Bahnhof.（駅で待ち合わせしよう）" },
    { id: "v32", cat: "city", article: "das", word: "Schloss", plural: "die Schlösser", kana: "シュロス", jp: "宮殿・お城", ex: "Schloss Neuschwanstein liegt in Bayern.（ノイシュヴァンシュタイン城はバイエルンにある）" },
    { id: "v33", cat: "city", article: "die", word: "Kirche", plural: "die Kirchen", kana: "キルヒェ", jp: "教会", ex: "Im Zentrum steht eine alte Kirche.（中心部に古い教会が立っている）" },
    { id: "v34", cat: "city", article: "der", word: "Marktplatz", plural: "die Marktplätze", kana: "マルクトプラッツ", jp: "市場広場（旧市街の中心）", ex: "Auf dem Marktplatz findet der Weihnachtsmarkt statt.（広場でクリスマス市が開かれる）" },
    { id: "v35", cat: "city", article: "das", word: "Museum", plural: "die Museen", kana: "ムゼーウム", jp: "博物館・美術館", ex: "Die Museumsinsel in Berlin ist Weltkulturerbe.（ベルリンの博物館島は世界遺産）" },
    { id: "v36", cat: "city", article: "der", word: "Fluss", plural: "die Flüsse", kana: "フルス", jp: "川", ex: "Der Rhein ist ein berühmter Fluss.（ライン川は有名な川だ）" }
  ]
};
