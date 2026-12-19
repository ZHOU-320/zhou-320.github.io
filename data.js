// All site content lives here. Labels in English, work content in Japanese.
// status: "full" = complete case study, "stub" = main image + short note (to be filled in later)

const W = "assets/works/";

const CATS = {
  digital:     { no: "01", key: "laptop",    obj: "assets/laptop2.png",     title: "Digital Works",   label: "WEB & UI DESIGN",              works: ["hitofusa", "artwise", "puzl", "english"] },
  interactive: { no: "02", key: "earphones", obj: "assets/earphones.png",   title: "Interactive",     label: "INSTALLATION & CREATIVE CODE", works: ["misty", "depends"] },
  hand:        { no: "03", key: "sketch",    obj: "assets/sketchbook.webp", title: "By Hand",         label: "DRAWING & HANDMADE",           works: ["yume", "drawing", "sento"] },
  lens:        { no: "04", key: "camera",    obj: "assets/camera.png",      title: "Through My Lens", label: "VLOG",                         works: ["vlog"] },
};

// which homepage object opens what
const OBJ_LINK = {
  laptop: "category.html?c=digital",
  earphones: "category.html?c=interactive",
  sketch: "category.html?c=hand",
  camera: "category.html?c=lens",
  ticket: "work.html?w=artwise",   // one work only → straight to the project
  id: "about.html",
};

const WORKS = {
  /* ───────────────────────── 01 霧のサーカス ───────────────────────── */
  misty: {
    status: "full", cat: "interactive", title: "霧のサーカス", en: "The Misty Circus", year: "2025", type: "INTERACTIVE INSTALLATION",
    hero: W + "misty/monkey-after.jpg",
    strip: [W + "misty/sheep-before.jpg", W + "misty/elephant-after.jpg", W + "misty/rabbit-before.jpg"],
    lead: "かわいさと恐怖が、同じ舞台に立つ。可愛らしさと恐怖の共存をテーマにした、没入型のインタラクティブアート作品です。体験者はサーカスの調教師となり、帽子をかぶり、指揮棒を使って4つの演目を自ら進行していきます。",
    meta: [["PERIOD", "2025.11 – 2025.12"], ["CATEGORY", "インタラクティブアート"], ["FORMAT", "体験型インスタレーション"], ["ELEMENTS", "イラスト・アニメーション・音響・インタラクション"], ["KEYWORDS", "没入感・違和感・恐怖・物語性・参加型体験"]],
    blocks: [
      { label: "CONCEPT", h: "かわいさと恐怖が、<br>同じ舞台に立つ。", text: [
        "「霧のサーカス」は、可愛らしさと恐怖という相反する要素の共存をテーマにした、没入型のインタラクティブアート作品です。",
        "体験者は、謎めいたサーカスに雇われた調教師となり、帽子をかぶり、指揮棒を使って動物たちの演目を進めていきます。はじめは可愛らしく幻想的なおとぎ話のような世界が広がっていますが、演目が進むにつれて動物たちは次第に不気味な姿へと変貌し、可愛らしさの裏に潜んでいた異常性が少しずつ明らかになっていきます。",
        "本作品では、恐怖をただ受動的に鑑賞するのではなく、体験者自身が物語を動かす当事者となることを重視しています。異変に気づきながらも演目を進めてしまう心理や、好奇心と不安が入り混じる感覚を、インタラクションを通して体験できる作品を目指しました。",
      ] },
      { img: [W + "misty/stage-closed.jpg"], cap: "幕が閉じた舞台" },
      { label: "STORY", h: "不気味かわいい × ダークファンタジー", text: [
        "1か月前、主人公は人里離れた小さな町に引っ越してきた。生活のため、町で唯一のサーカスの求人に応募した。どこか不気味な雰囲気が漂うそのサーカスに不安を感じながらも、ほかに選択肢はなかった。",
        "ある日、一通の採用通知が届いた。そこには、たった一言だけが書かれていた。<b>「今すぐ来い。」</b>",
        "突発的な驚きによる恐怖ではなく、違和感が少しずつ積み重なり、やがて恐怖へと変わっていく世界観を目指しました。",
      ] },
      { label: "FOUR ACTS", h: "四つの演目", text: ["体験者が指揮棒で合図を送るたびに、演目は次の場面へと進みます。どの演目も一見可愛らしいパフォーマンスから始まりますが、次第に動物たちの不気味な姿が明らかになっていきます。"] },
      { pairs: [
        { act: "ACT 1", t: "ヒツジ → オオカミ", s: "外見と本性", d: "羊の皮をかぶったオオカミが、徐々にその正体を現す。", a: W + "misty/sheep-before.jpg", b: W + "misty/sheep-after.jpg" },
        { act: "ACT 2", t: "双子のサル", s: "身体の変容", d: "息の合ったパフォーマンスの途中で、口元から鋭い牙が伸びていく。", a: W + "misty/monkey-before.jpg", b: W + "misty/monkey-after.jpg" },
        { act: "ACT 3", t: "ゾウ", s: "不条理と恐怖", d: "ボールを使った曲芸の後、巨大な口と鋭い牙を露わにし、ボールを丸のみにする。", a: W + "misty/elephant-before.jpg", b: W + "misty/elephant-after.jpg" },
        { act: "ACT 4", t: "ウサギ", s: "期待の裏切り", d: "箱を切断するマジックが、次第に血なまぐさい光景へと変わっていく。", a: W + "misty/rabbit-before.jpg", b: W + "misty/rabbit-after.jpg" },
      ] },
      { label: "INTERACTION", h: "体験の仕組み", steps: [
        ["01", "帽子をかぶる", "調教師として物語の世界に入り込む。"],
        ["02", "指揮棒で合図を送る", "身体的な操作を通して物語に介入する。"],
        ["03", "演目が進行する", "操作に応じてアニメーションと音響が展開する。"],
      ] },
      { label: "DEVICE", h: "装置の仕組み", text: [
        "マウスを分解し、左クリックのスイッチ部分を自作の箱に組み込みました。体験者が指揮棒で箱の所定の位置を叩くと、その動作がクリック入力として認識され、アニメーションが次の場面へと進みます。",
        "日常的なマウス操作を指揮棒による身体的な動作に置き換えることで、調教師という役割とデジタル上のインタラクションを結びつけています。",
      ] },
      { todo: "展示風景・体験の様子（写真 / 動画）" },
      { label: "DIRECTION", h: "演出", text: [
        "帽子や指揮棒といった小道具に加え、BGMやナレーションを組み合わせることで、体験者がサーカスの一員として物語に入り込めるよう演出しました。",
        "体験者自身の操作によって演目が進行するため、異変に気づいた後も、自らの手で次の場面を引き起こすことになります。この能動的な関わりを通して、単なる映像鑑賞とは異なる恐怖体験を生み出すことを目指しました。",
      ] },
    ],
  },

  /* ───────────────────────── 02 ARTWISE ───────────────────────── */
  artwise: {
    status: "full", cat: "digital", title: "ARTWISE", en: "Interactive Art Appreciation Website", year: "2026", type: "WEB DESIGN & DEVELOPMENT",
    obj: "assets/paris.webp", backLabel: "← BACK TO BAG", back: "index.html#back=ticket",
    hero: W + "artwise/top.jpg",
    strip: [W + "artwise/vermeer.jpg", W + "artwise/learn.jpg", W + "artwise/museum.jpg"],
    lead: "西洋絵画の初心者に向けた、インタラクティブな美術鑑賞学習サイトです。年代や知識を覚えるのではなく、画家の視点を借り、ゲーム形式のインタラクションを通して、絵画を見る視点を身につけることを目指しました。",
    meta: [["TYPE", "授業課題（Webデザイン 期末課題）"], ["PERIOD", "2026.06 – 2026.07"], ["FORMAT", "個人制作"], ["ROLE", "企画・UIデザイン・実装"], ["TOOLS", "Figma ／ HTML・CSS・JavaScript ／ GSAP"], ["SCOPE", "トップ／Artists（画家5名）／Masterpieces／Learn（3作品）／About"], ["SITE", '<a href="file:///Users/zwt_0320/Desktop/学习与课程/IM/2026web作业/artwise/artwise/index.html" target="_blank" rel="noopener">サイトを開く ↗</a>']],
    blocks: [
      { img: [W + "artwise/top.jpg"], cap: "トップページ。モネ《印象・日の出》の上に、ダ・ヴィンチの言葉「Saper vedere（見ることを知る）」を置いた。" },
      { label: "CONCEPT", h: "絵画を知ることから、<br>絵画を見ることへ。", text: [
        "ARTWISEは、西洋絵画の知識を身につけるだけでなく、自分なりの視点で作品を鑑賞する力を育むためのインタラクティブなWebサイトです。画家や作品を知り、光や色彩、構図、視線などに注目しながら、ゲーム形式のインタラクションを通して、絵画の魅力を主体的に発見できる体験を設計しました。",
        "知識を一方的に受け取るのではなく、自ら観察し、考え、発見することを大切にしています。Webサイトでの学びが実際の美術鑑賞につながり、一枚の絵を見る時間がより豊かなものになることを目指しました。",
      ] },
      { cols: [
        ["01", "MOTIVATION", "Webデザインの期末課題として制作しました。きっかけは、パリの美術館で名画を前にしたとき、「すごい」「美しい」と感じるだけで、どこに注目すればよいのか分からなかった体験です。"],
        ["02", "TARGET", "18〜25歳の、美術に興味はあるが鑑賞の方法が分からない初心者。年代や知識の暗記ではなく、自分の興味や好奇心を入り口に学べることを重視しました。"],
        ["03", "DESIGN SYSTEM", "名画が主役になるよう、背景はアイボリーを基調にしました。画家ページでは、その画家の作品から取ったアクセントカラーを使い分けています。Cormorant Infant ／ Inter ／ Karantina（ロゴ）"],
      ] },
      { img: [W + "artwise/museum.jpg"], cap: "トップページ「Why art matters」で使用した美術館の写真。" },
      { label: "ARTIST PAGE", h: "画家ページの構成", text: ["5人の画家ページは、共通のデータとテンプレートから生成しています。知る → 視点を借りる → 代表作を見る → 確かめる → 絵の外側へ → つなげる、の6つのセクションで構成しました。"] },
      { img: [W + "artwise/vermeer.jpg", W + "artwise/profile.jpg"], cap: "左：フェルメールのページ（Hero）　右：Artist Profile" },
      { img: [W + "artwise/masterpieces.jpg"], cap: "Masterpieces — フェルメールの代表作3点と、それぞれの見どころ。" },
      { label: "LEARN & INTERACTION", h: "絵の上で、見方を確かめる", text: [
        "右側のノートから項目を選ぶと、絵の中に説明文と矢印が現れ、注目すべき場所を自分の目で確かめられます。ゴッホ、マネ、モネの3作品を制作しました。",
        "GSAPとScrollTriggerで、スクロールに合わせて名画が浮かび上がるギャラリーを実装しました。スクロールするとロゴとメニューが一つにまとまるヘッダーも制作しています。",
      ] },
      { img: [W + "artwise/learn.jpg", W + "artwise/gallery.jpg"], cap: "左：Learn　右：Scroll Interaction" },
      { cols: [
        ["", "PROCESS", "Figmaでモネのページをプロトタイプとして設計し、その構成をもとに、5人分の画家ページを共通のデータとテンプレートで生成する形に整理しました。画家ごとに作品から取ったアクセントカラーを切り替え、統一感と個性を両立させています。"],
        ["", "REFLECTION", "時間の関係で、Learnは3作品の制作にとどまりました。今後は扱う作品を増やすとともに、外部サイトに頼っている画像の読み込みを見直し、より安定して使えるサイトにしていきたいです。"],
      ] },
    ],
  },

  /* ───────────────────────── 03 蛹夢 ───────────────────────── */
  yume: {
    status: "full", cat: "hand", title: "蛹夢", en: "The Dream of Chrysalis", year: "2024", type: "HANDMADE POP-UP DICTIONARY",
    hero: W + "yume/hero.jpg",
    strip: [W + "yume/morpho.jpg", W + "yume/yellow.jpg", W + "yume/cover.jpg"],
    lead: "『蛹夢』は、生命の多様性を視覚的に体験できる、蝶と蛹をテーマにした手作りの辞典です。この本の制作には、蝶の生命のもがきと変化に触れた際の感動が込められており、辞典という一見無機質な形に「生命の息吹」を宿すことを目指しています。",
    meta: [["PERIOD", "2023.12 – 2024.03"], ["SIZE", "148mm × 210mm"], ["MATERIALS", "プリンター用紙・和紙（手工）"], ["TOOLS", "Procreate ／ Photoshop"]],
    blocks: [
      { label: "CONCEPT", h: "辞典に、<br>生命の息吹を。", text: [
        "ページをめくるたびに、蛹の中に縮こまりつつ新たな誕生を迎える蝶が、さりげなく現れたり隠れたりするデザインが施されています。",
        "絹糸で結ばれた蛹のアーチや、繊細な構造を通して、読者は小さな生命の新生を追体験し、命の持つ多様性を感じ取ることができるよう工夫しました。辞典のページを一つひとつめくるごとに、静かに息づくような存在感を放つこの作品は、単なる情報の集合ではなく、豊かさと発見をもたらす「生きた辞典」を目指しています。",
      ] },
      { img: [W + "yume/box.jpg", W + "yume/cover.jpg"], cap: "箱と表紙" },
      { label: "BACKGROUND", h: "小さな種の、生命力", text: [
        "オオカバマダラの幼虫は毒性のある「マリ筋」という乳草を食べ、体に毒素を蓄えることで、捕食者から身を守ります。生まれた幼虫も体内に毒素を持っていますが、この毒素は幼虫自身の健康にも影響を与えるため、メスのオオカバマダラは別の薬効のある乳草に卵を産み、幼虫の苦痛を軽減させています。こうして自然の法則を活かし、次の世代の健康を守っています。",
        "蛹から蝶へと変態する過程で、オオカバマダラは過酷な環境の中で安定した生存空間を見出し、生命の多様な可能性を広げています。複雑な環境と厳しい競争の中で、どんな小さな種であっても、自らの方法で生命力の意味を示し続けているのです。",
      ] },
      { label: "SKETCHES", h: "アイデア", text: [] },
      { img: [W + "yume/sketch.jpg"], cap: "構造のスケッチ" },
      { img: [W + "yume/morpho.jpg", W + "yume/ribbon.jpg"], cap: "Morpho Helena のページと、絹糸で結ばれた蛹" },
      { img: [W + "yume/yellow.jpg", W + "yume/pages.jpg"], cap: "完成した辞典" },
    ],
  },

  /* ───────────────────────── 04 HITOFUSA ───────────────────────── */
  hitofusa: {
    status: "full", cat: "digital", title: "HITOFUSA", en: "喫茶 一房 — Concept Website", year: "2026", type: "WEB DESIGN",
    hero: W + "hitofusa/hero.jpg",
    strip: [W + "hitofusa/about.jpg", W + "hitofusa/autumn.jpg", W + "hitofusa/menupage.jpg"],
    crop: ["right", "left"], // which side of strip[0] / strip[1] the homepage folder keeps
    lead: "下北沢の喫茶店「一房」を題材にした、コンセプトWebサイトの提案です。フルーツサンドと季節の移ろい、そして店に座ってひと休みする時間を、Webの上で表現することを目指しました。",
    meta: [["TYPE", "自主制作（非公式コンセプト提案）"], ["PERIOD", "2026.10 – 2026.11（約2週間）"], ["ROLE", "リサーチ／UIデザイン／プロトタイプ"], ["TOOLS", "Figma ／ Webflow"], ["SCOPE", "トップページ・メニューページ（デスクトップ 1440px）"], ["SITE", '<a href="file:///Users/zwt_0320/Desktop/学习与课程/IM/2026web作业/hitofusa-site/index.html" target="_blank" rel="noopener">サイトを開く ↗</a>']],
    note: "※ 本作品は個人による非公式のコンセプトデザインであり、店舗からの依頼・公開承認を受けたものではありません。",
    blocks: [
      { img: [W + "hitofusa/hero.jpg"], cap: "ファーストビュー｜フルーツサンドを楕円で囲み、書道ロゴ・ぶどうの蔓・弧を描くコピーを重ねました。" },
      { label: "CONCEPT", h: "季節を、ひとくち。", text: [
        "喫茶 一房の魅力は、旬の果物を使ったフルーツサンドと、季節の移ろいを感じながらゆっくりと過ごせる空間にあります。「季節を、ひとくち。」というコンセプトには、その二つの魅力をWebサイト上でも感じてもらいたいという思いを込めています。",
        "季節限定の一品を主役にした構成や、店内のぶどうをモチーフにした緑と紫の配色、余白を生かしたレイアウトを通して、一房ならではの世界観を表現しました。単なるメニューや店舗情報の紹介にとどまらず、店の空気感を伝え、実際に足を運びたくなるような体験を目指しました。",
      ] },
      { cols: [
        ["01", "CHALLENGE", "実在する喫茶店の空気感を、Webでどう伝えるか。来店前の人が「店を知る」「季節メニューを見る」「分類から探す」「営業日を確かめる」「道順を調べる」を、迷わずにできることを目標として設定しました。"],
        ["02", "RESEARCH", "実際に来店し、紫のベルベットチェア、深緑の壁、漫画やおもちゃが並ぶ木の棚を観察・撮影しました。取材記事も読み、ぶどうを思わせる緑と紫が空間の由来だと知りました。"],
        ["03", "DESIGN SYSTEM", "見出し・本文：Shippori Mincho　英字ラベル：Cormorant Garamond　メニュー見出し：Fraunces Italic"],
      ] },
      { swatches: ["#F7F0E3", "#51394F", "#E1E8DF", "#956B40", "#EAE2EF"] },
      { label: "TOP PAGE", h: "トップページの構成", text: ["店の紹介から季節メニュー、定番メニュー、道順、営業日へ。上から読むと、そのまま来店までの流れになる構成にしました。"] },
      { img: [W + "hitofusa/about.jpg"], cap: "02 店の紹介｜店内の写真と、緑の壁を思わせるセージ色で空気感を伝えています。" },
      { img: [W + "hitofusa/autumn.jpg", W + "hitofusa/menu.jpg"], cap: "03 秋のお品書き｜季節限定の2品を約5秒ごとに切り替わるスライドで見せています。　04 お品書き｜サンドイッチ・おやつ・お飲みものの3分類で並べました。" },
      { img: [W + "hitofusa/access.jpg", W + "hitofusa/hours.jpg"], cap: "05 お店への道｜住所と駅からの道順、看板の写真を並べました。　06 営業のご案内｜月のカレンダーで休業日を薄い紫で示しています。" },
      { label: "MENU & INTERACTION", h: "メニューページとインタラクション", text: [
        "ナビゲーションは5つの案を比較し、左上から開く小さな紙のカード型に決めました。ホバーで文字が濃くなり、×・外側クリック・Escキーで閉じられます。",
        "メニューページは「すべて／フルーツサンド／デザート／飲み物」で絞り込めます。大きな英字見出しと3列のカードで、約24品を季節・分類ごとに整理しました。",
      ] },
      { img: [W + "hitofusa/nav.jpg", W + "hitofusa/menupage.jpg"], cap: "左：ナビゲーション　右：メニューページ" },
      { cols: [
        ["", "PROCESS", "最初は華やかなスイーツ雑誌風の装飾が多かったのですが、実際の店内写真を大きく使うことで、店本来のレトロで個人的な雰囲気に近づけました。秋の特集も複数案を試し、ひと目で読める明るい背景に決めました。"],
        ["", "REFLECTION", "実在する店をテーマにしたことで、「きれいに見せる」ことより「その店らしさを伝える」ことの大切さを学びました。今後はWebflowでの実装と、スマートフォン版のデザインにも取り組んでいきたいです。"],
      ] },
    ],
  },

  /* ───────────── stubs: main image + short note, filled in later ───────────── */
  puzl: {
    status: "full", cat: "digital", title: "PUZL", en: "Social Puzzle App", year: "2026", type: "MOBILE APP / UI DESIGN",
    hero: W + "puzl/hero.jpg",
    lead: "PUZLは、共通の趣味やイベント、感情の共有を通して、人と人が自然につながることを目的としたソーシャルアプリです。",
    meta: [["CATEGORY", "ソーシャルアプリ"], ["SCOPE", "UIデザイン・プロトタイプ（4画面）"], ["TOOLS", "Figma"], ["PROTOTYPE", `<a href="https://www.figma.com/proto/qUTUrr9iYTvqMbtKBRVQ7j/PUZL?node-id=6-54&starting-point-node-id=6%3A54&scaling=scale-down" target="_blank" rel="noopener">Figmaで見る ↗</a>`]],
    blocks: [
      { label: "CONCEPT", h: "人と人は、<br>パズルのピースのように。", text: [
        "現在のSNSは「フォロワー数」や「アルゴリズム」による評価が強く、人との関係が表面的になりやすいと感じています。",
        "PUZLでは、人との出会いを「パズルのピース」のように捉え、小さなつながりが少しずつ意味のある関係になっていく体験を目指しました。",
        "気軽なコミュニケーション、趣味を通した交流、感情の共有、リアルな出会い、ゆるやかなコミュニティ形成を大切にしています。“知らない誰か”との偶然のつながりから、新しい友達や思い出が生まれることをコンセプトにしています。",
      ] },
      { label: "SKETCH & COLOR", h: "手描きから、画面へ" },
      { sketch: W + "puzl/sketch.jpg", colors: ["linear-gradient(#ff90e7,#4d4a99 69%)", "#ff90e7", "#4d4a99", "#ec4646", "#959494", "#000000"] },
      { label: "SCREENS", h: "4つの画面" },
      { screens: [
        [W + "puzl/event.jpg", "Event", "趣味のカテゴリーからイベントを探す。日時、場所、参加者をカードで確認できます。"],
        [W + "puzl/people.jpg", "People", "日常の出来事や気持ちを投稿し、共有するタイムラインです。"],
        [W + "puzl/chat.jpg", "Chat", "友達やグループとのメッセージ一覧です。"],
        [W + "puzl/profile.jpg", "Profile", "プロフィール写真のまわりに、趣味のタグを配置しました。"],
      ] },
    ],
  },
  english: {
    status: "full", cat: "digital", title: "英語復習サイト", en: "English Review Website", year: "2026", type: "WEB DESIGN & DEVELOPMENT",
    hero: W + "english/done.jpg", framed: true,
    lead: "自分のノートに書いた英単語やフレーズを、毎日の「宿題」として復習するためのWebサイトです。新しい単語を覚えるためではなく、復習と練習のためだけに作りました。",
    meta: [["CATEGORY", "学習用Webサイト"], ["LANGUAGE", "中国語（UI）／英語"], ["TOOLS", "HTML・CSS・JavaScript"], ["DATA", "ブラウザに保存（localStorage）"], ["SITE", '<a href="http://localhost:5173/" target="_blank" rel="noopener">サイトを開く ↗</a>']],
    blocks: [
      { label: "DAILY HOMEWORK", h: "毎日の、小さな宿題", text: ["復習の時期が来た単語と前日に間違えた問題から、その日の宿題が作られます。途中でやめても、次は続きから再開できます。"], steps: [
        ["01", "単語を見る", "意味を隠した単語リストで、まず自分で思い出す。発音も聞ける。"],
        ["02", "スペルを書く", "意味や例文の空欄から英語を書き、まとめて採点する。"],
        ["03", "文を作る", "指定された表現を使って英作文をする。音声でも入力できる。"],
      ] },
      { img: [W + "english/preview.jpg", W + "english/spell.jpg"], cap: "左：単語リスト　右：スペル" },
      { img: [W + "english/sentence.jpg", W + "english/summary.jpg"], cap: "左：英作文　右：その日のまとめ" },
      { label: "REVIEW", h: "間違えた問題は、<br>形を変えて戻ってくる", text: [
        "正解した単語は次の復習までの間隔が長くなり、間違えた単語は翌日にもう一度出題されます。",
        "同じ問題を繰り返すのではなく、例文の穴埋めや別の文など、違う形で出題します。",
      ] },
      { img: [W + "english/result.jpg"], cap: "スペルの採点結果。正解・惜しい・不正解の3段階で表示します。" },
      { label: "LOTUS", h: "終わると、蓮の花が咲く", text: ["その日の宿題をすべて終えると、蓮の花が咲きます。カレンダーの色は、進み具合に合わせて薄い緑から濃いピンクへ変わります。"] },
      { img: [W + "english/lotus.jpg", W + "english/calendar.jpg"], cap: "左：宿題を終えた画面　右：カレンダー" },
      { label: "IMPORT", h: "手書きのノートから、単語帳へ", text: ["ノートの写真を専用のプロンプトと一緒にClaudeへ送り、返ってきたJSONを貼り付けると、単語帳に追加できます。"] },
      { img: [W + "english/library.jpg", W + "english/import.jpg"], cap: "左：単語帳　右：ノートの取り込み" },
    ],
    note: "※ 画面の学習記録はサンプルデータです。「文章と理解」の機能は現在準備中です。",
  },
  /* ───────────────────────── DEPENDS ───────────────────────── */
  depends: {
    status: "full", cat: "interactive", title: "DEPENDS", en: "Interactive Hand Dance", year: "2026", type: "INTERACTIVE · P5.JS",
    hero: W + "depends/cover.webp", thumb: W + "depends/card.jpg", strip: [W + "depends/unit-letters.jpg", W + "depends/unit-butterfly.jpg"],
    // first screen: title + one-line concept on the left, the demo recording on the right (replaces the cover image)
    stage: {
      lead: "文字が飛び出す場所は、指先が決める。<br>飛び出すタイミングは、音楽が決める。",
      video: W + "depends/demo.mp4", poster: W + "depends/poster.jpg",
      play: "▶ 実演を見る　13秒・音声あり", at: [50, 62], // play button position on the poster (%), clear of hands, face and letters
      alt: "本人が手を動かして踊る実演。手のひらから蝶が飛び立ち、画面の下に DEPENDS の文字が並んでいる。",
    },
    lead: "",
    meta: [["PERIOD", "2026.12"], ["CATEGORY", "インタラクティブ映像"], ["TOOLS", "p5.js・ml5.js"], ["CODE", "全体の骨組みを自分で書き、AIでエラーの発見・修正と改善案の提案を行った"], ["INPUT", "Webカメラ（ハンドトラッキング）"], ["MUSIC", "XG「DEPENDS」（約12.5秒）"]],
    metaAfter: 1, // meta list goes after the first block
    blocks: [
      { label: "CONCEPT", text: [
        "両手が重なり、指先を一瞬見失っても、ダンスのリズムは途切れない。そこで、文字が現れるタイミングは音楽に、飛び出す位置は指先に連動させた。最後の蝶だけは、手のひらを開くことで初めて飛び立つ。",
      ] },
      { label: "EFFECTS", h: "3つの動き", small: "※ 各アニメーションは、作品の動きを個別に再現したものです。" },
      { units: [
        { no: "01", t: "文字", d: "指先の位置を起点に、7つの文字が音楽に合わせて弧を描き、画面の下に並ぶ。",
          img: W + "depends/unit-letters.jpg", alt: "左手の指先から P が飛び出し、画面の下に D と E が並んでいる。",
          gif: W + "depends/fx-letters.gif", still: W + "depends/fx-letters.png", galt: "7つの文字が順に弧を描いて落ち、DEPENDS に並ぶアニメーション。" },
        { no: "02", t: "スタンプ", d: "手を動かしても、スタンプは指先が触れた場所にしばらく残り、ゆっくりと消えていく。",
          img: W + "depends/unit-stamp.jpg", alt: "手が離れたあとも、電話の形のスタンプが肩のあたりに残っている。",
          gif: W + "depends/fx-stamp.gif", still: W + "depends/fx-stamp.png", galt: "星や電話、EX の形のスタンプが現れて、浮かびながら消えていくアニメーション。" },
        { no: "03", t: "手のひらの蝶", d: "曲の終盤、カメラに向かって手のひらを広げると、青紫の蝶が飛び立つ。",
          img: W + "depends/unit-butterfly.jpg", alt: "広げた手のひらの上で、蝶が羽を開いている。",
          gif: W + "depends/fx-butterfly.gif", still: W + "depends/fx-butterfly.png", galt: "蝶が数回羽ばたいてから、弧を描いて飛び去るアニメーション。" },
      ] },
    ],
  },
  drawing:    { status: "stub", cat: "hand",        title: "デッサン",       year: "2024", type: "PENCIL DRAWING",    hero: W + "hand/drawing49.jpg", lead: "",
                upright: [45, 46, 47, 48].map((n) => W + `hand/drawing${n}.jpg`), // hands: lie flat in the grid, stand up when enlarged
                gallery: [W + "hand/drawing49.jpg", W + "hand/drawing50.jpg", W + "hand/drawing45.jpg", W + "hand/drawing46.jpg", W + "hand/drawing47.jpg", W + "hand/drawing48.jpg"] },
  sento:      { status: "full", cat: "hand", title: "からくり銭湯", en: "Hand-Cranked Sento Automaton", year: "2026", type: "HANDMADE · LASER CUT",
    hero: W + "sento/photo-hero.jpg", thumb: W + "sento/photo-angle.jpg",
    lead: "",
    meta: [["CATEGORY", "からくり（手回し）"], ["TOOLS", "Fusion 360・レーザーカッター"], ["MATERIAL", "厚さ2.5mmの板"], ["SIZE", "底面 200 × 125 mm"], ["PARTS", "24点"]],
    metaAfter: 1,
    blocks: [
      { label: "CONCEPT", text: [
        "銭湯は、昔から町の人々がほっと一息つける憩いの場でした。富士山のペンキ絵、のれん、湯上がりに飲む牛乳。そこには、どこか懐かしく、温かみのあるレトロな雰囲気が漂っています。しかし近年、そんな銭湯が少しずつ町から姿を消しています。",
        "この作品では、銭湯で過ごす穏やかなひとときを、小さな箱の中に閉じ込めました。ハンドルを回すと、カム機構によって湯船の水面がゆらゆらと揺れ、お湯につかる人々がのんびりと浮き沈みします。",
        "自分の手でハンドルを回すことで、まるで一緒に湯船につかっているかのような気分になり、日常の忙しさを忘れ、ゆったりと流れる時間を楽しんでほしいと思い、制作しました。"] },
      { video: W + "sento/demo.mp4", poster: W + "sento/poster.jpg", ratio: "16/9", play: "▶ PLAY", cap: "ハンドルを回すと、波と人物が上下に動く。" },
      { img: [W + "sento/photo-front.jpg"], cap: "正面から見たところ。" },
      { label: "MECHANISM", h: "仕組み", steps: [
        ["01", "ハンドル", "ハンドルを回すと、直径6mmの軸が回転する。"],
        ["02", "カム", "軸には4枚のカムが付いていて、それぞれ角度をずらしてある（0°・120°・240°・300°）。"],
        ["03", "波と人物", "カムが3枚の波と人物の台を押し上げる。波は少しずつタイミングをずらして上下する。"]] },
      { label: "PARTS", h: "24の部品", steps: [
        ["7", "箱", "底板・天板・前板（のれん）・後板・左右の側板（のぞき窓）・ガイド板"],
        ["5", "背景", "浴槽のふち・左右のタイル壁・背景板（唐破風と富士山）・煙突"],
        ["4", "動く部品", "波 3枚・人物の台"],
        ["4", "カム", "波用 3枚・人物用 1枚"],
        ["4", "ハンドル", "クランク・ワッシャー・ストッパー・持ち手のキャップ"]] },
      { img: [W + "sento/map1.jpg", W + "sento/map2.jpg", W + "sento/map3.jpg"], zoom: 1, cap: "部品の配置図。記号は B＝箱、S＝背景、M＝動く部品、C＝カム、K＝ハンドル。" },
      { label: "DRAWINGS", h: "レーザーカット図面", small: "※ 赤い線はカット、青い線は彫刻。図面を押すと拡大します。" },
      { img: [W + "sento/sheet1.jpg", W + "sento/sheet2.jpg", W + "sento/sheet3.jpg"], zoom: 1, cap: "厚さ2.5mmの板、3枚分の図面。" },
      { img: [W + "sento/test.jpg"], zoom: 1, half: 1, cap: "試し切り用のパーツの図面。" },
    ] },
  vlog:       { status: "full", cat: "lens", title: "Life in Motion", en: "Personal Vlogs & Visual Storytelling", year: "2023–2026", type: "VIDEO · BILIBILI",
    hero: null, thumb: "https://i1.hdslb.com/bfs/archive/63901257026ca10dae2e975b36dde37de9f51ed0.jpg",
    lead: "",
    meta: [["PERIOD", "2023.08 – 2026.09"], ["CATEGORY", "Moving Image"], ["TYPE", "Personal Project"], ["ROLE", "Filming & Editing"], ["EPISODES", "8本（3分〜44分）"], ["VIEWS", "累計 約5.2万回（最多 3.1万回）"],
      ["CHANNEL", '<a href="https://space.bilibili.com/397797701" target="_blank" rel="noopener">Bilibili ↗</a>']],
    metaAfter: 1,
    blocks: [
      { label: "ABOUT", text: ["日常生活や旅先での出来事を、自分の視点で撮影・編集しています。", "映像の構成や音楽、テンポ、色彩を意識しながら、何気ない日常を一つの映像作品として表現することを楽しんでいます。", "私にとってVlogは、単なる日常の記録ではなく、自分の感性や視点を伝えるための表現手段の一つです。"] },
      { label: "EPISODES", h: "8本のVlog", small: "※ サムネイルを押すと、Bilibili（中国語）で再生されます。" },
      { vids: [
      {no:"08", bv:"BV1mAaL6uEHF", img:"https://i1.hdslb.com/bfs/archive/d9180791fffab73abebfd72cc0ad63570f8f6e81.jpg", t:"VLOG08 | Tokyo*和日本闺蜜上学日同一时间在干嘛？的mini vlog", d:"2026.09", len:"03:48", views:"107"},
      {no:"07", bv:"BV1cjwuznEe8", img:"https://i1.hdslb.com/bfs/archive/6b4d4c72888958f34740c7f0d9851e26597a625c.jpg", t:"VLOG07｜年末的日本大学生群像", d:"2026.03", len:"20:42", views:"2,560"},
      {no:"06", bv:"BV19ahoz1EoC", img:"https://i1.hdslb.com/bfs/archive/f6c964b10524475e5bfdefa65a551b06502bc99a.jpg", t:"VLOG06 日本大学社团合宿/舞蹈社运作日常", d:"2025.08", len:"43:52", views:"3,715"},
      {no:"05", bv:"BV1rusUetEa3", img:"https://i1.hdslb.com/bfs/archive/63901257026ca10dae2e975b36dde37de9f51ed0.jpg", t:"VLOG05 最后的日本女子高校文化祭", d:"2024.09", len:"25:57", views:"3.1万"},
      {no:"04", bv:"BV1CYsJeJEdF", img:"https://i1.hdslb.com/bfs/archive/dd32529fedf46454e5489ad8f79460ffd8d29ad6.jpg", t:"VLOG04 富士山登顶", d:"2024.08", len:"12:56", views:"2,425"},
      {no:"03", bv:"BV1mE421M7ou", img:"https://i1.hdslb.com/bfs/archive/ad15a4c7528320bc0bc574a0e0b5f1d94dfd61de.jpg", t:"VLOG03 18", d:"2024.04", len:"09:41", views:"1,014"},
      {no:"02", bv:"BV1Gz4y1A7uc", img:"https://i1.hdslb.com/bfs/archive/c920426ae22184392f33e039ce10e3d04ceee243.jpg", t:"VLOG02 第一次休学旅行:)", d:"2023.11", len:"28:52", views:"9,816"},
      {no:"01", bv:"BV1F8411d7sM", img:"https://i1.hdslb.com/bfs/archive/ba9d7b6e2b298ace88644d821ece234e22701c4d.jpg", t:"VLOG01 HK", d:"2023.08", len:"11:26", views:"1,129"}
      ] },
    ] },
};

const FEATURED = ["hitofusa", "depends", "misty", "yume"];            // homepage folders, in order
const SEE_MORE = ["misty", "artwise", "yume", "hitofusa"]; // "see more." on the work pages
