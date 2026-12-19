/* ==========================================================================
   GACHI CUBE Data Store (Algorithms, OLL 57, PLL 21, F2L 41, Patterns, Glossary)
   ========================================================================== */

window.CUBE_DATA = {
  // 2Look EO (3) + Full OLL 57 Cases (SpeedCubeDB numbering & algs)
  ollCases: [
    // --- 2-Look Edge Orientation (EO) ---
    { id: "EO-1", num: "EO 1", name: "L字型（時計の9時と12時）", category: "2Look-EO", alg: "F U R U' R' F'", alts: ["f R U R' U' f'"], desc: "黄色エッジが9時と12時のL字に並んでいる状態。Fでセクシームーブの逆（U R U' R'）を挟むと一発で十字になります。" },
    { id: "EO-2", num: "EO 2", name: "直線型（横一文字）", category: "2Look-EO", alg: "F R U R' U' F'", alts: [], desc: "黄色エッジが横一直線に並んでいる状態。Fをしてセクシームーブ（R U R' U'）を1回挟んで戻します。" },
    { id: "EO-3", num: "EO 3", name: "ドット型（点のみ）", category: "2Look-EO", alg: "F R U R' U' F' f R U R' U' f'", alts: ["f R U R' U' f' U' F R U R' U' F'"], desc: "黄色エッジが1つも上を向いていないドット状態。直線型(F)と小L型(f)を連続で回すと一発で黄色十字になります。" },

    // --- 十字OLL (OLL 21-27: 2-Look CO 必須) ---
    { id: "OLL-27", num: "OLL 27", name: "スーン (Sune)", category: "十字OLL (21-27)", alg: "R U R' U R U2' R'", alts: [], desc: "黄色コーナーが1つだけ揃っており、左手前に置いたとき手前右側に黄色が見える最頻出・最重要の基本手順です。" },
    { id: "OLL-26", num: "OLL 26", name: "アンチスーン (Anti-Sune)", category: "十字OLL (21-27)", alg: "R U2' R' U' R U' R'", alts: ["y R' U' R U' R' U2 R"], desc: "スーンの逆手順。揃っている1つの黄色コーナーを右奥に置いて回し始めます。" },
    { id: "OLL-21", num: "OLL 21", name: "十字H (Cross H)", category: "十字OLL (21-27)", alg: "R U2' R' U' R U R' U' R U' R'", alts: ["R U R' U R U' R' U R U2' R'"], desc: "前後にヘッドライトが2組あるH形。ダブルスーン構造で<RU>のみ高速に回せます。" },
    { id: "OLL-22", num: "OLL 22", name: "十字π (Pi / Bruno)", category: "十字OLL (21-27)", alg: "R U2' R2' U' R2 U' R2' U2' R", alts: [], desc: "左側にヘッドライト、右側は前後に黄色が開いている形。<RU>のみで滑らかに繋がります。" },
    { id: "OLL-23", num: "OLL 23", name: "十字U (Headlights)", category: "十字OLL (21-27)", alg: "R2 D R' U2 R D' R' U2 R'", alts: ["R2' D' R U2 R' D R U2 R"], desc: "手前にヘッドライトが1組ある形。D/D'を左薬指で弾くRUD手順が主流です。" },
    { id: "OLL-24", num: "OLL 24", name: "十字T (Chameleon)", category: "十字OLL (21-27)", alg: "r U R' U' r' F R F'", alts: [], desc: "右側2コーナーが揃い、左側の黄色が前後に開いた形。ワイドrを使った8手手順です。" },
    { id: "OLL-25", num: "OLL 25", name: "十字L (Bowtie)", category: "十字OLL (21-27)", alg: "F' r U R' U' r' F R", alts: [], desc: "対角の2コーナーが揃っている蝶ネクタイ形。OLL 24の2〜8手目と共通構造です。" },

    // --- ドット型 (01-04, 17-20) ---
    { id: "OLL-01", num: "OLL 01", name: "ドット (Runway)", category: "ドット型 (01-04,17-20)", alg: "R U2' R2' F R F' U2' R' F R F'", alts: [], desc: "上面の黄色がセンターのみ＋左右に3連バーがある完全ドット型。スレッジハンマーを2回組み合わせて回します。" },
    { id: "OLL-02", num: "OLL 02", name: "ドット (Zamboni)", category: "ドット型 (01-04,17-20)", alg: "F R U R' U' F' f R U R' U' f'", alts: ["r U r' U2 r U2' R' U2 R U' r'"], desc: "FセクシーF' と fセクシーf' を繋げるだけの覚えやすいドット手順。ワイド回転の別解も高速です。" },
    { id: "OLL-03", num: "OLL 03", name: "ドット (Anti-Mouse)", category: "ドット型 (01-04,17-20)", alg: "f R U R' U' f' U' F R U R' U' F'", alts: ["r' R2 U R' U r U2' r' U M'"], desc: "fセクシーf' のあとU'を挟んでFセクシーF'。上級者向けのr' R2始動MU系も人気です。" },
    { id: "OLL-04", num: "OLL 04", name: "ドット (Mouse)", category: "ドット型 (01-04,17-20)", alg: "f R U R' U' f' U F R U R' U' F'", alts: ["M U' r U2' r' U' R U' R' M'"], desc: "OLL 03のミラー配置。間のUを逆向きにするだけで処理できます。" },
    { id: "OLL-17", num: "OLL 17", name: "斜めドット (Slash / Diagonal)", category: "ドット型 (01-04,17-20)", alg: "R U R' U R' F R F' U2' R' F R F'", alts: ["F R' F' R2 r' U R U' R' U' M'"], desc: "対角2コーナーだけ黄色のドット形。スレッジハンマーを2回絡めて一気に揃えます。" },
    { id: "OLL-18", num: "OLL 18", name: "ドット (Crown)", category: "ドット型 (01-04,17-20)", alg: "r U R' U R U2' r2' U' R U' R' U2' r", alts: ["R U2' R2' F R F' U2' M' U R U' r'"], desc: "手前（奥）にヘッドライトが1つあるドット型。ワイドスーンとワイドアンチスーンが連結した手順です。" },
    { id: "OLL-19", num: "OLL 19", name: "ドット (Bunny)", category: "ドット型 (01-04,17-20)", alg: "r' R U R U R' U' M' R' F R F'", alts: ["M U R U R' U' M' R' F R F'"], desc: "隣接2コーナーが揃ったドット型。M'でセンターをずらしながらスレッジハンマーに繋ぎます。" },
    { id: "OLL-20", num: "OLL 20", name: "X型ドット (Checkers)", category: "ドット型 (01-04,17-20)", alg: "r' R U R U R' U' M2' U R U' r'", alts: ["S' R U R' S U' M' U R U' r'"], desc: "コーナー4つがすべて揃いエッジ4つが反転しているX字型。出現率1/216のレアケースです。" },

    // --- T型・P型・C型 (31-34, 44-46) ---
    { id: "OLL-33", num: "OLL 33", name: "T型 (セクシー＋スレッジ)", category: "T型・P型・C型", alg: "R U R' U' R' F R F'", alts: [], desc: "セクシームーブ＋スレッジハンマーの8手。T/Yパームの後半・前半そのものなので最優先で覚えるべき手順です。" },
    { id: "OLL-45", num: "OLL 45", name: "T型 (FセクシーF')", category: "T型・P型・C型", alg: "F R U R' U' F'", alts: [], desc: "左側にヘッドライトがあるT型。2Lookの直線型と全く同じ6手手順で1発完成します。" },
    { id: "OLL-44", num: "OLL 44", name: "P型 (fセクシーf')", category: "T型・P型・C型", alg: "f R U R' U' f'", alts: ["F U R U' R' F'"], desc: "Pブロックを右または手前に置いた6手手順。fセクシーf' は2Look EOでも使う鉄板ムーブです。" },
    { id: "OLL-43", num: "OLL 43", name: "P型 (左f'逆セクシーf)", category: "T型・P型・C型", alg: "f' L' U' L U f", alts: ["F' U' L' U L F"], desc: "OLL 44の左右対称形。左手人差し指・親指のf'トリガーで素早く回せます。" },
    { id: "OLL-31", num: "OLL 31", name: "P型 (Couch / 逆P)", category: "T型・P型・C型", alg: "R' U' F U R U' R' F' R", alts: [], desc: "右側にPブロックがあり手前横に黄色が出ている形。R' U' F 始動の9手で綺麗に揃います。" },
    { id: "OLL-32", num: "OLL 32", name: "P型 (SスライスP)", category: "T型・P型・C型", alg: "S R U R' U' R' F R f'", alts: ["R U B' U' R' U R B R'"], desc: "OLL 31のミラー形。Sスライスを使う手順とRUB手順の両方が有名です。" },
    { id: "OLL-34", num: "OLL 34", name: "C型 (City)", category: "T型・P型・C型", alg: "R U R2' U' R' F R U R U' F'", alts: [], desc: "C型で両サイドに1つずつ黄色が見える形。F系にスムーズに繋がる11手手順です。" },
    { id: "OLL-46", num: "OLL 46", name: "C型 (Seein' Headlights)", category: "T型・P型・C型", alg: "R' U' R' F R F' U R", alts: [], desc: "左に3連バー・右にヘッドライトがあるC型。スレッジハンマーをUとR'で挟む8手手順です。" },

    // --- フィッシュ・スクエア (05-06, 09-10, 35, 37) ---
    { id: "OLL-37", num: "OLL 37", name: "フィッシュ (Mounted Fish)", category: "フィッシュ・スクエア", alg: "F R U' R' U' R U R' F'", alts: ["F R' F' R U R U' R'"], desc: "Yパームの前半に登場する超重要手順。2×2ブロックを左上に置いて回します。" },
    { id: "OLL-35", num: "OLL 35", name: "フィッシュ (Fish Salad)", category: "フィッシュ・スクエア", alg: "R U2' R2' F R F' R U2' R'", alts: [], desc: "対角コーナーとL字エッジが繋がった魚型。スレッジハンマー＋R U2 R' のリズムで回せます。" },
    { id: "OLL-09", num: "OLL 09", name: "フィッシュ (Kite)", category: "フィッシュ・スクエア", alg: "R U R' U' R' F R2 U R' U' F'", alts: [], desc: "角1つ＋L字エッジの凧型。OLL 33の途中からR2に繋げてF'で締める定番手順です。" },
    { id: "OLL-10", num: "OLL 10", name: "フィッシュ (Anti-Kite)", category: "フィッシュ・スクエア", alg: "R U R' U R' F R F' R U2' R'", alts: [], desc: "OLL 09の左右対称形。スーンの動きの途中にスレッジハンマーを挟んだ構造です。" },
    { id: "OLL-05", num: "OLL 05", name: "スクエア (左ファットアンチスーン)", category: "フィッシュ・スクエア", alg: "r' U2' R U R' U r", alts: [], desc: "2×2正方形ブロックがあるスクエア型。わずか7手の2-genワイド回転で完了します。" },
    { id: "OLL-06", num: "OLL 06", name: "スクエア (ファットアンチスーン)", category: "フィッシュ・スクエア", alg: "r U2' R' U' R U' r'", alts: [], desc: "OLL 05の前後対称形。アンチスーンの最初と最後をr/r'に変えただけの手順です。" },

    // --- サンダー・小L型 (07-08, 11-12, 47-50, 53-54) ---
    { id: "OLL-07", num: "OLL 07", name: "サンダー (ファットスーン)", category: "サンダー・小L型", alg: "r U R' U R U2' r'", alts: [], desc: "スーンの最初と最後をワイド回転(r/r')にしただけの7手。イナズマ型の基本です。" },
    { id: "OLL-08", num: "OLL 08", name: "サンダー (左ファットスーン)", category: "サンダー・小L型", alg: "l' U' L U' L' U2' l", alts: ["r' U' R U' R' U2' r"], desc: "OLL 07のミラー形。左手ワイド(l)または持ち替えなしのr'始動どちらも人気です。" },
    { id: "OLL-11", num: "OLL 11", name: "ビッグサンダー (Downstairs)", category: "サンダー・小L型", alg: "r' R2 U R' U R U2' R' U M'", alts: ["r U R' U R' F R F' R U2' r'"], desc: "イナズマに角が1つ付いた形。M'戻し手順またはワイドOLL10系どちらも高速です。" },
    { id: "OLL-12", num: "OLL 12", name: "ビッグサンダー (Upstairs)", category: "サンダー・小L型", alg: "M' R' U' R U' R' U2' R U' M", alts: ["F R U R' U' F' U F R U R' U' F'"], desc: "OLL 11のミラー形。初心者向けにF系2連続手順も覚えやすくて人気です。" },
    { id: "OLL-47", num: "OLL 47", name: "小L型 (Anti-Breakneck)", category: "サンダー・小L型", alg: "F' L' U' L U L' U' L U F", alts: ["R' U' R' F R F' R' F R F' U R"], desc: "左手ダブルセクシーをF'で挟む形。右利きならダブルスレッジ別解も超高速です。" },
    { id: "OLL-48", num: "OLL 48", name: "小L型 (Breakneck)", category: "サンダー・小L型", alg: "F R U R' U' R U R' U' F'", alts: [], desc: "Fをしてセクシームーブ2回→F'で戻すだけの超定番小L型手順です。" },
    { id: "OLL-49", num: "OLL 49", name: "小L型 (Right back squeezy)", category: "サンダー・小L型", alg: "r U' r2' U r2 U r2' U' r", alts: [], desc: "rとUだけでリズミカルに回せる2-gen小L型手順（9手）。" },
    { id: "OLL-50", num: "OLL 50", name: "小L型 (Right front squeezy)", category: "サンダー・小L型", alg: "r' U r2 U' r2' U' r2 U r'", alts: [], desc: "OLL 49の前後対称形。r'から同じ2-genリズムで一気に揃います。" },
    { id: "OLL-53", num: "OLL 53", name: "小L型 (Frying Pan)", category: "サンダー・小L型", alg: "l' U' L U' L' U L U' L' U2' l", alts: ["r' U2' R U R' U' R U R' U r"], desc: "左側に3連バーがある小L型。ワイドダブルセクシー系(r')も非常に回しやすいです。" },
    { id: "OLL-54", num: "OLL 54", name: "小L型 (Anti-Frying Pan)", category: "サンダー・小L型", alg: "r U R' U R U' R' U R U2' r'", alts: [], desc: "OLL 53のミラー形。H型OLL(21)の最初と最後をワイド(r/r')にした構造です。" },

    // --- ビッグL・W型・I型 (36, 38-40, 51-52, 55-56) ---
    { id: "OLL-39", num: "OLL 39", name: "ビッグL (Fung)", category: "ビッグL・W型・I型", alg: "L F' L' U' L U F U' L'", alts: ["f' L F L' U' L' U L S"], desc: "対角2コーナー＋L字エッジのビッグL型。左手F'スレッジ系の定番手順です。" },
    { id: "OLL-40", num: "OLL 40", name: "ビッグL (Anti-Fung)", category: "ビッグL・W型・I型", alg: "R' F R U R' U' F' U R", alts: [], desc: "OLL 39の右手ミラー。OLL 46の向き違いで、右手で非常に回しやすく人気です。" },
    { id: "OLL-36", num: "OLL 36", name: "W型 (Sea-Mew)", category: "ビッグL・W型・I型", alg: "L' U' L U' L' U L U L F' L' F", alts: ["R U R' F' R U R' U' R' F R U' R' F R F'"], desc: "W字形の階段パターン。左手LU＋F系、またはJbパーム＋スレッジ系の別解があります。" },
    { id: "OLL-38", num: "OLL 38", name: "W型 (Mario)", category: "ビッグL・W型・I型", alg: "R U R' U R U' R' U' R' F R F'", alts: [], desc: "OLL 36のミラー形。スーンの前半からスレッジハンマーに直結する高速RUF手順です。" },
    { id: "OLL-51", num: "OLL 51", name: "I型 (Bottlecap)", category: "ビッグL・W型・I型", alg: "f R U R' U' R U R' U' f'", alts: ["F U R U' R' U R U' R' F'"], desc: "横一文字エッジのI型で片側にヘッドライト・反対側に外向きコーナーがある形。fダブルセクシーf'で完了です。" },
    { id: "OLL-52", num: "OLL 52", name: "I型 (Rice Cooker)", category: "ビッグL・W型・I型", alg: "R U R' U R d' R U' R' F'", alts: ["R' F' U' F U' R U R' U R"], desc: "左側に3連バーがあるI型。d'で繋ぐ手順とR' F'始動の10手手順の両方がよく使われます。" },
    { id: "OLL-55", num: "OLL 55", name: "I型 (Highway)", category: "ビッグL・W型・I型", alg: "R U2' R2' U' R U' R' U2' F R F'", alts: ["r U2' R' U' R2 r' U R' U' r U' r'"], desc: "両サイドに3連バーが向かい合うI型。ワイドrを使ったMU系も人気です。" },
    { id: "OLL-56", num: "OLL 56", name: "I型 (Streetlights)", category: "ビッグL・W型・I型", alg: "r U r' U R U' R' U R U' R' r U' r'", alts: ["r' U' r U' R' U R U' R' U R r' U r"], desc: "両サイドにヘッドライトがあるI型。r U r' で開いてセクシー2回→閉じるだけ！" },

    // --- ナイト・アロー・Awkward (13-16, 28-30, 41-42, 57) ---
    { id: "OLL-13", num: "OLL 13", name: "ナイト (Gun)", category: "ナイト・アロー・Awkward", alg: "F U R U' R2' F' R U R U' R'", alts: ["r U' r' U' r U r' F' U F"], desc: "桂馬（ナイト）形の代表的なF系手順。11手でスムーズに回ります。" },
    { id: "OLL-14", num: "OLL 14", name: "ナイト (Anti-Gun)", category: "ナイト・アロー・Awkward", alg: "R' F R U R' F' R F U' F'", alts: [], desc: "OLL 13のミラー。ヘッジスラマーの変形からF U' F' で締めます。" },
    { id: "OLL-15", num: "OLL 15", name: "ナイト (Squeegee)", category: "ナイト・アロー・Awkward", alg: "l' U' l L' U' L U l' U l", alts: ["r' U' r R' U' R U r' U r"], desc: "小ブロック付きナイト形。ワイド回転l'/r'で9手処理できます。" },
    { id: "OLL-16", num: "OLL 16", name: "ナイト (Anti-Squeegee)", category: "ナイト・アロー・Awkward", alg: "r U r' R U R' U' r U' r'", alts: [], desc: "OLL 15のミラー。r U r' と R U R' U' を組み合わせた9手手順です。" },
    { id: "OLL-29", num: "OLL 29", name: "Awkward (Spotted Chameleon)", category: "ナイト・アロー・Awkward", alg: "r2' D' r U r' D r2 U' r' U' r", alts: ["R U R' U' R U' R' F' U' F R U R'"], desc: "非対称なAwkward形。ワイドr2 D'のRUD手順またはセクシー＋F系で解けます。" },
    { id: "OLL-30", num: "OLL 30", name: "Awkward (Anti-Spotted Chameleon)", category: "ナイト・アロー・Awkward", alg: "r' D' r U' r' D r2 U' r' U r U r'", alts: ["F R' F R2 U' R' U' R U R' F2"], desc: "OLL 29のミラー。F2で終わるF R' F系も非常に有名です。" },
    { id: "OLL-41", num: "OLL 41", name: "Awkward (Dalmatian)", category: "ナイト・アロー・Awkward", alg: "R U R' U R U2' R' F R U R' U' F'", alts: [], desc: "スーンを回してからそのままFセクシーF' を繋げるだけの覚えやすいAwkward形です。" },
    { id: "OLL-42", num: "OLL 42", name: "Awkward (Lefty Dalmatian)", category: "ナイト・アロー・Awkward", alg: "R' U' R U' R' U2' R F R U R' U' F'", alts: [], desc: "OLL 41の対称形。バックスーンの後にFセクシーF' で完了します。" },
    { id: "OLL-28", num: "OLL 28", name: "アロー(↑)型 (Stealth)", category: "ナイト・アロー・Awkward", alg: "r U R' U' M U R U' R'", alts: [], desc: "4コーナーすべて完成＋隣接2エッジのみ反転の矢印型。M列だけで9手解決します。" },
    { id: "OLL-57", num: "OLL 57", name: "H型 (Mummy)", category: "ナイト・アロー・Awkward", alg: "R U R' U' M' U R U' r'", alts: [], desc: "4コーナーすべて完成＋対面2エッジ反転のH字型。OLL 28の逆手順です。" }
  ],

  // All 21 PLL Cases (with SpeedCubeDB alternative algorithms)
  pllCases: [
    // --- EPLL (エッジのみ交換: 4種 / 2Look PLL必須) ---
    { id: "Ua", name: "Ua Perm", category: "EPLL (2Look必須)", prob: "1/18", alg: "M2' U M U2 M' U M2'", subAlg: "R U' R U R U R U' R' U' R2", alts: ["R2 U' R' U' R U R U R U' R"], desc: "3つ揃っている面（完全面）を「奥（B面）」に向け、残り3つのエッジを反時計回りに3点交換します。", arrows: [[3,7],[7,5],[5,3]] },
    { id: "Ub", name: "Ub Perm", category: "EPLL (2Look必須)", prob: "1/18", alg: "M2' U' M U2 M' U' M2'", subAlg: "R2' U R U R' U' R' U' R' U R'", alts: ["R' U R' U' R' U' R' U R U R2"], desc: "3つ揃っている面（完全面）を「奥（B面）」に向け、残り3つのエッジを時計回りに3点交換します。UaのUをU'に変えるだけ！", arrows: [[3,5],[5,7],[7,3]] },
    { id: "H", name: "H Perm", category: "EPLL (2Look必須)", prob: "1/72", alg: "M2' U M2' U2 M2' U M2'", subAlg: "M2' U' M2' U2 M2' U' M2'", alts: [], desc: "対面するエッジ同士（前後・左右）を十字に入れ替えます。「2-1-2-2-2-1-2」のリズム音で覚えると一瞬で習得できます。", arrows: [[1,7],[7,1],[3,5],[5,3]] },
    { id: "Z", name: "Z Perm", category: "EPLL (2Look必須)", prob: "1/36", alg: "M2' U M2' U M' U2 M2' U2 M'", subAlg: "R' U' R U' R U R U' R' U R U R2 U' R'", alts: ["M' U' M2' U' M2' U' M' U2 M2'"], desc: "隣り合うエッジ2組を斜めに入れ替えます。「2-1-2-1-1-2-2-2-1」のリズムで高速処理できます。", arrows: [[1,3],[3,1],[5,7],[7,5]] },

    // --- 隣接コーナー交換 & 対角コーナー交換 (2Look PLL推奨 & Full PLL) ---
    { id: "Jb", name: "Jb Perm", category: "隣接コーナー交換 (2Look推奨)", prob: "1/18", alg: "R U R' F' R U R' U' R' F R2 U' R'", subAlg: "r' F R F' r U2 R' U R U2 R'", alts: [], desc: "PLLの中で最も回しやすい最強パームの一つ。2Look PLLではヘッドライトを「左」に向けて回すとコーナーが一発で揃います。", arrows: [[2,8],[8,2],[5,7],[7,5]] },
    { id: "T", name: "T Perm", category: "隣接コーナー交換 (2Look推奨)", prob: "1/18", alg: "R U R' U' R' F R2 U' R' U' R U R' F'", subAlg: "R2 U R2 U' R2 U' D R2 U' R2 U R2 D'", alts: [], desc: "OLL33（R U R' U' R' F R F'）とOLL37（F R U' R' U' R U R' F'）を合体させた超基本パーム。ヘッドライトを左に置いて回します。", arrows: [[2,8],[8,2],[3,5],[5,3]] },
    { id: "Na", name: "Na Perm", category: "対角コーナー交換 (2Look推奨)", prob: "1/72", alg: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'", subAlg: "z U R' D R2 U' R D' U R' D R2 U' R D' z'", alts: ["F' R U R' U' R' F R2 F U' R' U' R U F' R'"], desc: "スーンの最初4手 → Jbパーム → スーンの後半4手という構造。Jbパームを覚えていれば実質追加0個で対角交換を習得できます！", arrows: [[2,6],[6,2],[3,5],[5,3]] },
    { id: "Y", name: "Y Perm", category: "対角コーナー交換 (2Look推奨)", prob: "1/18", alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'", subAlg: "F R' F R2 U' R' U' R U R' F' R U R' U' F'", alts: [], desc: "OLL37 → OLL33 の順で回す対角コーナー交換。2Look PLLでヘッドライトが1つもない時にどの向きからでも1発でコーナーを揃えられます。", arrows: [[0,8],[8,0],[1,3],[3,1]] },

    // --- コーナーのみ交換 (CPLL: Aa, Ab, E) ---
    { id: "Aa", name: "Aa Perm", category: "コーナーのみ交換 (CPLL)", prob: "1/18", alg: "x R' U R' D2 R U' R' D2 R2 x'", subAlg: "y' R U R' F' r U R' U' r' F R2 U' R'", alts: ["l' U R' D2 R U' R' D2 R2 x'"], desc: "2×2ブロックを左手前に置き、x持ち替えをしてD2のダブルトリガーでコーナー3点を時計回りに交換します。", arrows: [[0,2],[2,8],[8,0]] },
    { id: "Ab", name: "Ab Perm", category: "コーナーのみ交換 (CPLL)", prob: "1/18", alg: "x R2' D2 R U R' D2 R U' R x'", subAlg: "y x' R U' R D2 R' U R D2 R2 x", alts: ["l' R' D2 R U R' D2 R U' R x'"], desc: "Aaパームの逆手順。コーナー3点を反時計回りに交換します。", arrows: [[0,8],[8,2],[2,0]] },
    { id: "E", name: "E Perm", category: "コーナーのみ交換 (CPLL)", prob: "1/36", alg: "x' R U' R' D R U R' D' R U R' D R U' R' D' x", subAlg: "y R2' D' R U' R' D R U' R' D' R U R' D R U R", alts: [], desc: "ヘッドライトが1つもないコーナー4点交換（前後ペア交換）。OLL24とOLL25のコミュテーター構造になっています。", arrows: [[0,6],[6,0],[2,8],[8,2]] },

    // --- 残りの隣接コーナー交換 (Ja, F, Ra, Rb) ---
    { id: "Ja", name: "Ja Perm", category: "隣接コーナー交換", prob: "1/18", alg: "y2 x R2' F R F' R U2' r' U r U2' x'", subAlg: "L' U' L F L' U' L U L F' L2 U L", alts: ["R' U L' U2 R U' R' U2 R L"], desc: "Jbパームの左右対称形。x持ち替えからのR2 F R F'手順は右利きでも驚異的なTPSが出せます。", arrows: [[0,6],[6,0],[3,7],[7,3]] },
    { id: "F", name: "F Perm", category: "隣接コーナー交換", prob: "1/18", alg: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R", subAlg: "R' U R U' R2 F' U' F U R F R' F' R2", alts: [], desc: "3つ揃ったバーを左に置き、R' U' F' のセットアップ後にTパームを回し、最後に U R で戻す明快な構造です。", arrows: [[2,8],[8,2],[1,7],[7,1]] },
    { id: "Ra", name: "Ra Perm", category: "隣接コーナー交換", prob: "1/18", alg: "R U' R' U' R U R D R' U' R D' R' U2 R'", subAlg: "R U R' F' R U2 R' U2 R' F R U R U2 R'", alts: [], desc: "ヘッドライトを左に向け、左手前と奥のエッジを入れ替えるRUD手順。", arrows: [[2,8],[8,2],[1,3],[3,1]] },
    { id: "Rb", name: "Rb Perm", category: "隣接コーナー交換", prob: "1/18", alg: "R' U2' R U2' R' F R U R' U' R' F' R2", subAlg: "R' U2 R' D' R U' R' D R U R U' R' U' R", alts: [], desc: "Raパームの対称形。RUF手順が非常に回しやすく人気です。", arrows: [[0,2],[2,0],[5,7],[7,5]] },

    // --- 残りの対角コーナー交換 (V, Nb) ---
    { id: "V", name: "V Perm", category: "対角コーナー交換", prob: "1/18", alg: "R' U R' U' R D' R' D R' U D' R2 U' R2' D R2", subAlg: "R' U R U' R' f' U' R U2 R' U' R U' R' f R", alts: ["R' U R' U' y R' F' R2 U' R' U R' F R F"], desc: "2×2ブロックを左手前に置く対角交換。RUD手順・f手順・y入りRUF手順の3つが主流です。", arrows: [[0,8],[8,0],[1,5],[5,1]] },
    { id: "Nb", name: "Nb Perm", category: "対角コーナー交換", prob: "1/72", alg: "R' U R U' R' F' U' F R U R' F R' F' R U' R", subAlg: "r' D' F r U' r' F' D r2 U r' U' r' F r F'", alts: [], desc: "Naパームの左右対称にあたる対角交換パーム。出現確率は1/72と低めです。", arrows: [[0,8],[8,0],[3,5],[5,3]] },

    // --- Gパーム 4種 (コーナー3点＋エッジ3点同時交換) ---
    { id: "Ga", name: "Ga Perm", category: "Gパーム (最頻出群 16/72)", prob: "1/18", alg: "R2 U R' U R' U' R U' R2 D U' R' U R D'", subAlg: "R2 u R' U R' U' R u' R2 y' R' U R", alts: [], desc: "Gパーム4種合計で出現確率16/72（約22%・4.5回に1回）！ヘッドライトを左、2個バーを手前右（F面の右）に置いて回すRUD手順が主流です。", arrows: [[0,2],[2,6],[6,0],[1,3],[3,5],[5,1]] },
    { id: "Gb", name: "Gb Perm", category: "Gパーム (最頻出群 16/72)", prob: "1/18", alg: "R' U' R U D' R2 U R' U R U' R U' R2 D", subAlg: "R' U' R y R2 u R' U R U' R u' R2", alts: [], desc: "Gaパームの逆手順。ヘッドライトを左、2個バーを右奥（R面の奥側）に置いて回します。", arrows: [[0,6],[6,8],[8,0],[1,7],[7,3],[3,1]] },
    { id: "Gc", name: "Gc Perm", category: "Gパーム (最頻出群 16/72)", prob: "1/18", alg: "R2 U' R U' R U R' U R2 D' U R U' R' D", subAlg: "R2 u' R U' R U R' u R2 y R U' R'", alts: [], desc: "Gaパームの前後対称形。ヘッドライトを左、2個バーを奥右（B面の右側）に置いて回します。", arrows: [[0,6],[6,8],[8,0],[3,5],[5,7],[7,3]] },
    { id: "Gd", name: "Gd Perm", category: "Gパーム (最頻出群 16/72)", prob: "1/18", alg: "R U R' U' D R2 U' R U' R' U R' U R2 D'", subAlg: "R U R' y' R2 u' R U' R' U R' u R2", alts: [], desc: "Gcパームの逆手順。ヘッドライトを左、2個バーを右手前（R面の手前側）に置いて回します。", arrows: [[0,2],[2,6],[6,0],[1,3],[3,7],[7,1]] }
  ],

  // Full 41 SpeedCubeDB F2L Cases + Keyhole (4-slot FR/FL/BR/BL support)
  f2lCases: [
    // --- 基本IT型 (01-04) ---
    {
      id: "F2L-01", num: "F2L 01", name: "基本I型（右スロットイン）", group: "基本IT型 (01-04)",
      slots: { FR: "U R U' R'", FL: "U' L' U L", BR: "U' R' U R", BL: "U L U' L'" },
      alts: { FR: ["R' F R F'"] },
      alg: "U R U' R'", backAlg: "U' R' U R",
      desc: "コーナーとエッジが揃ったI型ペアが上段にある基本形。スロットを引き上げてペアを落とし込みます。"
    },
    {
      id: "F2L-02", num: "F2L 02", name: "基本I型（正面スロットイン）", group: "基本IT型 (01-04)",
      slots: { FR: "U' F' U F", FL: "U F U' F'", BR: "y U R U' R'", BL: "y' U' L' U L" },
      alts: { FR: ["y' U' R' U R", "R' F R F'"] },
      alg: "U' F' U F", backAlg: "y U R U' R'",
      desc: "白が正面側を向いたI型ペア。持ち替えなしの F系、または持ち替えて裏スロットへ入れる手順がよく使われます。"
    },
    {
      id: "F2L-03", num: "F2L 03", name: "基本T型（正面飛び込み）", group: "基本IT型 (01-04)",
      slots: { FR: "F' U' F", FL: "F U F'", BR: "y R U R'", BL: "y' L' U' L" },
      alts: { FR: ["y' R' U' R"] },
      alg: "F' U' F", backAlg: "y R U R'",
      desc: "上面色が異色で離れたT型ペア。3手だけでペアを作りながらスロットへ収まります。"
    },
    {
      id: "F2L-04", num: "F2L 04", name: "基本T型（右飛び込み）", group: "基本IT型 (01-04)",
      slots: { FR: "R U R'", FL: "L' U' L", BR: "R' U' R", BL: "L U L'" },
      alg: "R U R'", backAlg: "R' U' R",
      desc: "F2Lで最もよく使う3手インサート。全41ケースはこの01〜04（I型／T型）へ帰着させるのが基本です。"
    },

    // --- U面分離型 (05-16) ---
    {
      id: "F2L-05", num: "F2L 05", name: "上面同色・離れ → T化", group: "U面分離型 (05-16)",
      slots: { FR: "U' R U R' U2 R U' R'", FL: "U L' U' L U2 L' U L", BR: "U R' U' R U2 R' U R", BL: "U' L U L' U2 L U' L'" },
      alg: "U' R U R' U2 R U' R'", backAlg: "U R' U' R U2 R' U R",
      desc: "上面が同じ色のときはコーナーを一度下へ隠し、U2でエッジを離してからI型を作ります。"
    },
    {
      id: "F2L-06", num: "F2L 06", name: "上面同色・離れ（白正面）", group: "U面分離型 (05-16)",
      slots: { FR: "U' r U' R' U R U r'", FL: "U l' U L U' L' U' l", BR: "U r' U R U' R' U' r", BL: "U' l U' L' U L U l'" },
      alts: { FR: ["y' U R' U' R U2' R' U R"] },
      alg: "U' r U' R' U R U r'", backAlg: "U r' U R U' R' U' r",
      desc: "ワイド回転（r / l）を使うと持ち替えなしで奥のペアリングから直接スロットインできます。"
    },
    {
      id: "F2L-07", num: "F2L 07", name: "上面同色・遠距離 → I化", group: "U面分離型 (05-16)",
      slots: { FR: "U' R U2' R' U2 R U' R'", FL: "U L' U2 L U2 L' U L", BR: "U R' U2 R U2 R' U R", BL: "U' L U2' L' U2 L U' L'" },
      alg: "U' R U2' R' U2 R U' R'", backAlg: "U R' U2 R U2 R' U R",
      desc: "コーナーを逃がしている間にU2でエッジを手前まで連れてきてI型ペアにまとめます。"
    },
    {
      id: "F2L-08", num: "F2L 08", name: "上面同色・遠距離（白正面）", group: "U面分離型 (05-16)",
      slots: { FR: "r' U2' R2 U R2' U r", FL: "l U2 L2 U' L2 U' l'", BR: "r U2 R2 U' R2 U' r'", BL: "l' U2 L2 U L2 U l" },
      alts: { FR: ["y' U R' U2 R U2' R' U R"] },
      alg: "r' U2' R2 U R2' U r", backAlg: "r U2 R2 U' R2 U' r'",
      desc: "白が正面を向くケース07の対称形。r'始動の2-gen系手順なら持ち替え不要です。"
    },
    {
      id: "F2L-09", num: "F2L 09", name: "上面異色・隣り合わせ", group: "U面分離型 (05-16)",
      slots: { FR: "U' R U' R' U F' U' F", FL: "U L' U L U' F U F'", BR: "y U' R U' R' U F' U' F", BL: "y' U L' U L U' F U F'" },
      alts: { FR: ["y' U R' U R U' R' U' R"] },
      alg: "U' R U' R' U F' U' F", backAlg: "y U' R U' R' U F' U' F",
      desc: "ペアを崩す位置にコーナーを落とし、反対側のエッジを合わせて正面からT型で入れます。"
    },
    {
      id: "F2L-10", num: "F2L 10", name: "上面同色・すぐ近く（R U R'系）", group: "U面分離型 (05-16)",
      slots: { FR: "U' R U R' U R U R'", FL: "U L' U' L U' L' U' L", BR: "U R' U' R U' R' U' R", BL: "U' L U L' U L U L'" },
      alg: "U' R U R' U R U R'", backAlg: "U R' U' R U' R' U' R",
      desc: "最初だけU'で逃がしてコーナーを抜きつつT型を作り、最後のR U R'で収める滑らかな手順です。"
    },
    {
      id: "F2L-11", num: "F2L 11", name: "白横向き・くっつき逆向き（正面）", group: "U面分離型 (05-16)",
      slots: { FR: "U' R U2' R' U F' U' F", FL: "U L' U2 L U' F U F'", BR: "U R' U2 R U' y R U R'", BL: "U' L U2' L' U y' L' U' L" },
      alg: "U' R U2' R' U F' U' F", backAlg: "U R' U2 R U' y R U R'",
      desc: "コーナーとエッジが逆向きでくっついている状態。一度U2で引き離してからT型にします。"
    },
    {
      id: "F2L-12", num: "F2L 12", name: "白横向き・くっつき逆向き（右）", group: "U面分離型 (05-16)",
      slots: { FR: "R' U2 R2 U R2' U R", FL: "L U2 L2 U' L2 U' L'", BR: "R U2 R2 U' R2 U' R'", BL: "L' U2 L2 U L2' U L" },
      alts: { FR: ["R U' R' U R U' R' U2 R U' R'"] },
      alg: "R' U2 R2 U R2' U R", backAlg: "R U2 R2 U' R2 U' R'",
      desc: "RとUだけで完結する高速トリガー。BRスロットが空いていなくても問題なく使えます。"
    },
    {
      id: "F2L-13", num: "F2L 13", name: "上面異色・くっつき（白正面）", group: "U面分離型 (05-16)",
      slots: { FR: "y' U R' U R U' R' U' R", FL: "y U' L U' L' U L U L'", BR: "y U R U' R' U R U R'", BL: "y' U' L' U L U' L' U' L" },
      alg: "y' U R' U R U' R' U' R", backAlg: "y U R U' R' U R U R'",
      desc: "白が正面にありエッジと誤ってペア化されている形。y回転で裏/表スロットの位置を整えて分離します。"
    },
    {
      id: "F2L-14", num: "F2L 14", name: "上面異色・くっつき（白右向き）", group: "U面分離型 (05-16)",
      slots: { FR: "U' R U' R' U R U R'", FL: "U L' U L U' L' U' L", BR: "U R' U R U' R' U' R", BL: "U' L U' L' U L U L'" },
      alg: "U' R U' R' U R U R'", backAlg: "U R' U R U' R' U' R",
      desc: "U'で逃がした後にR U' R'でペアをバラし、UでT型に組んでR U R'で落とす定番手順です。"
    },
    {
      id: "F2L-15", num: "F2L 15", name: "誤ペア分離（D面またはM列活用）", group: "U面分離型 (05-16)",
      slots: { FR: "R' D' R U' R' D R U R U' R'", FL: "L D L' U L D' L' U' L' U L", BR: "R D R' U R D' R' U' R' U R", BL: "L' D' L U' L' D L U L U' L'" },
      alts: { FR: ["R U R' U2 R U' R' U R U' R'"] },
      alg: "R' D' R U' R' D R U R U' R'", backAlg: "R D R' U R D' R' U' R' U R",
      desc: "コーナーとエッジがくっついているが向きが合わない形。D面を活用すると最小手数で分離・挿入できます。"
    },
    {
      id: "F2L-16", num: "F2L 16", name: "白正面・上面異色・正面イン", group: "U面分離型 (05-16)",
      slots: { FR: "R U' R' U2 F' U' F", FL: "L' U L U2 F U F'", BR: "R' U R U2' y R U R'", BL: "L U' L' U2 y' L' U' L" },
      alg: "R U' R' U2 F' U' F", backAlg: "R' U R U2' y R U R'",
      desc: "R U' R'でコーナーを外しながらエッジを反対へ送り、F' U' Fで一気に揃えます。"
    },

    // --- 白上向き型 (17-24) ---
    {
      id: "F2L-17", num: "F2L 17", name: "白が真上・くっつき（右揃え）", group: "白上向き型 (17-24)",
      slots: { FR: "R U2' R' U' R U R'", FL: "L' U2 L U L' U' L", BR: "R' U2 R U R' U' R", BL: "L U2' L' U' L U L'" },
      alg: "R U2' R' U' R U R'", backAlg: "R' U2 R U R' U' R",
      desc: "白が真上のときは「エッジを横に倒し、U2で上にコーナーを被せる」とI型ペアになります。"
    },
    {
      id: "F2L-18", num: "F2L 18", name: "白が真上・くっつき（奥側）", group: "白上向き型 (17-24)",
      slots: { FR: "y' R' U2 R U R' U' R", FL: "y L U2' L' U' L U L'", BR: "y R U2' R' U' R U R'", BL: "y' L' U2 L U L' U' L" },
      alg: "y' R' U2 R U R' U' R", backAlg: "y R U2' R' U' R U R'",
      desc: "F2L 17の左右対称形。y'でエッジの位置を合わせれば同じR U2系のリズムで入ります。"
    },
    {
      id: "F2L-19", num: "F2L 19", name: "白が真上・離れ（側面色一致）", group: "白上向き型 (17-24)",
      slots: { FR: "U R U2' R' U R U' R'", FL: "U' L' U2 L U' L' U L", BR: "U' R' U2 R U' R' U R", BL: "U L U2' L' U L U' L'" },
      alg: "U R U2' R' U R U' R'", backAlg: "U' R' U2 R U' R' U R",
      desc: "エッジを奥へ倒しつつコーナーを真上に乗せ、綺麗なI型ペアでスロットインします。"
    },
    {
      id: "F2L-20", num: "F2L 20", name: "白が真上・離れ（対称形）", group: "白上向き型 (17-24)",
      slots: { FR: "y' U' R' U2 R U' R' U R", FL: "y U L U2' L' U L U' L'", BR: "y U' R U2' R' U R U' R'", BL: "y' U L' U2 L U' L' U L" },
      alg: "y' U' R' U2 R U' R' U R", backAlg: "y U' R U2' R' U R U' R'",
      desc: "F2L 19のミラー配置。持ち替えて同じU2系手順で素早くペアリングできます。"
    },
    {
      id: "F2L-21", num: "F2L 21", name: "白が真上・すぐ近く（R面寄せ）", group: "白上向き型 (17-24)",
      slots: { FR: "U2 R U R' U R U' R'", FL: "U2 L' U' L U' L' U L", BR: "U2 R' U' R U' R' U R", BL: "U2 L U L' U L U' L'" },
      alg: "U2 R U R' U R U' R'", backAlg: "U2 R' U' R U' R' U R",
      desc: "U2の後にR U R'でエッジを横へ引き出すと同時にコーナーをI型に合体させます。"
    },
    {
      id: "F2L-22", num: "F2L 22", name: "白が真上・ワイド回転ショートカット", group: "白上向き型 (17-24)",
      slots: { FR: "r U' r' U2 r U r'", FL: "l' U l U2 l' U' l", BR: "r' U r U2 r' U' r", BL: "l U' l' U2 l U l'" },
      alts: { FR: ["y' U2 R' U' R U' R' U R"] },
      alg: "r U' r' U2 r U r'", backAlg: "r' U r U2 r' U' r",
      desc: "ワイド回転（r / l）を使った7手の超短縮手順。持ち替えなしでそのままスロットインできます。"
    },
    {
      id: "F2L-23", num: "F2L 23", name: "白が真上・誤ペア（セクシー系）", group: "白上向き型 (17-24)",
      slots: { FR: "R U R' U2 R U R' U' R U R'", FL: "L' U' L U2 L' U' L U L' U' L", BR: "R' U' R U2 R' U' R U R' U' R", BL: "L U L' U2 L U L' U' L U L'" },
      alts: { FR: ["U2 R2 U2 R' U' R U' R2"] },
      alg: "R U R' U2 R U R' U' R U R'", backAlg: "R' U' R U2 R' U' R U R' U' R",
      desc: "コーナーとエッジが逆向きにくっついた状態から、R U R'で分離してT型で仕上げます。"
    },
    {
      id: "F2L-24", num: "F2L 24", name: "白が真上・誤ペア（EO変換型）", group: "白上向き型 (17-24)",
      slots: { FR: "F U R U' R' F' R U' R'", FL: "F' U' L' U L F L' U L", BR: "y R U R' U2 R U R' U' R U R'", BL: "y' L' U' L U2 L' U' L U L' U' L" },
      alg: "F U R U' R' F' R U' R'", backAlg: "y R U R' U2 R U R' U' R U R'",
      desc: "Fでエッジの向きを変えつつU R U' R'を絡め、そのままI型として差し込みます。"
    },

    // --- コーナーがスロット内 (25-30) ---
    {
      id: "F2L-25", num: "F2L 25", name: "角スロット内(白上)・辺がU面", group: "コーナーがスロット内 (25-30)",
      slots: { FR: "U' R' F R F' R U R'", FL: "U L F' L' F L' U' L", BR: "y U' R' F R F' R U R'", BL: "y' U L F' L' F L' U' L" },
      alg: "U' R' F R F' R U R'", backAlg: "y U' R' F R F' R U R'",
      desc: "スレッジハンマー（R' F R F'）でエッジを巻き込みながらT型を作り3手で入れます。"
    },
    {
      id: "F2L-26", num: "F2L 26", name: "角スロット内(白上)・辺が奥", group: "コーナーがスロット内 (25-30)",
      slots: { FR: "U R U' R' U' F' U F", FL: "U' L' U L U F U' F'", BR: "U' R' U R y U R U' R'", BL: "U L U' L' y' U' L' U L" },
      alg: "U R U' R' U' F' U F", backAlg: "U' R' U R y U R U' R'",
      desc: "コーナーを抜きつつエッジの向きと位置を整え、最後に正面から差し込みます。"
    },
    {
      id: "F2L-27", num: "F2L 27", name: "角スロット内(白右)・辺がU面", group: "コーナーがスロット内 (25-30)",
      slots: { FR: "R U' R' U R U' R'", FL: "L' U L U' L' U L", BR: "R' U R U' R' U R", BL: "L U' L' U L U' L'" },
      alg: "R U' R' U R U' R'", backAlg: "R' U R U' R' U R",
      desc: "下段のねじれたコーナーを抜いてそのままI型に結合する超高速6手手順です。"
    },
    {
      id: "F2L-28", num: "F2L 28", name: "角スロット内(白正面)・辺が奥", group: "コーナーがスロット内 (25-30)",
      slots: { FR: "R U R' U' F R' F' R", FL: "L' U' L U F' L F L'", BR: "y R U R' U' F R' F' R", BL: "y' L' U' L U F' L F L'" },
      alg: "R U R' U' F R' F' R", backAlg: "y R U R' U' F R' F' R",
      desc: "セクシームーブ＋ヘッジスラマー（F R' F' R）で持ち替えなしに揃えます。"
    },
    {
      id: "F2L-29", num: "F2L 29", name: "角スロット内(白正面)・辺が右", group: "コーナーがスロット内 (25-30)",
      slots: { FR: "R' F R F' R' F R F'", FL: "L F' L' F L F' L' F", BR: "y R' F R F' R' F R F'", BL: "y' L F' L' F L F' L' F" },
      alg: "R' F R F' R' F R F'", backAlg: "y R' F R F' R' F R F'",
      desc: "ダブルスレッジハンマー。エッジのEOも同時に維持・反転できるため非常に実戦的です。"
    },
    {
      id: "F2L-30", num: "F2L 30", name: "角スロット内(白右)・T化", group: "コーナーがスロット内 (25-30)",
      slots: { FR: "R U R' U' R U R'", FL: "L' U' L U L' U' L", BR: "R' U' R U R' U' R", BL: "L U L' U' L U L'" },
      alg: "R U R' U' R U R'", backAlg: "R' U' R U R' U' R",
      desc: "セクシームーブ＋R U R' の2-gen 7手。全F2Lの中でも最速クラスの手順です。"
    },

    // --- エッジがスロット内 (31-36) ---
    {
      id: "F2L-31", num: "F2L 31", name: "辺スロット内(反転)・角が真上", group: "エッジがスロット内 (31-36)",
      slots: { FR: "U' R' F R F' R U' R'", FL: "U L F' L' F L' U L", BR: "y U' R' F R F' R U' R'", BL: "y' U L F' L' F L' U L" },
      alg: "U' R' F R F' R U' R'", backAlg: "y U' R' F R F' R U' R'",
      desc: "中段で裏返ったエッジをスレッジハンマーで起こしつつ、そのままI型として入れます。"
    },
    {
      id: "F2L-32", num: "F2L 32", name: "辺スロット内(正向き)・角が真上", group: "エッジがスロット内 (31-36)",
      slots: { FR: "R U R' U' R U R' U' R U R'", FL: "L' U' L U L' U' L U L' U' L", BR: "R' U' R U R' U' R U R' U' R", BL: "L U L' U' L U L' U' L U L'" },
      alg: "R U R' U' R U R' U' R U R'", backAlg: "R' U' R U R' U' R U R' U' R",
      desc: "中段のエッジが正しい向きで入っている状態。トリプルセクシーで綺麗に収まります。"
    },
    {
      id: "F2L-33", num: "F2L 33", name: "辺スロット内(正向き)・白右向き", group: "エッジがスロット内 (31-36)",
      slots: { FR: "U' R U' R' U2 R U' R'", FL: "U L' U L U2 L' U L", BR: "U R' U R U2 R' U R", BL: "U' L U' L' U2 L U' L'" },
      alg: "U' R U' R' U2 R U' R'", backAlg: "U R' U R U2 R' U R",
      desc: "スロット内のエッジを一度抜きながらU面でI型ペアを作ってそのまま戻します。"
    },
    {
      id: "F2L-34", num: "F2L 34", name: "辺スロット内(正向き)・白正面", group: "エッジがスロット内 (31-36)",
      slots: { FR: "U R U R' U2 R U R'", FL: "U' L' U' L U2 L' U' L", BR: "U' R' U' R U2 R' U' R", BL: "U L U L' U2 L U L'" },
      alg: "U R U R' U2 R U R'", backAlg: "U' R' U' R U2 R' U' R",
      desc: "F2L 33の逆回転バージョン。2-genのみで持ち替えなし・高速に処理できます。"
    },
    {
      id: "F2L-35", num: "F2L 35", name: "辺スロット内(反転)・白正面", group: "エッジがスロット内 (31-36)",
      slots: { FR: "U' R U R' U F' U' F", FL: "U L' U' L U' F U F'", BR: "U R' U' R U' y R U R'", BL: "U' L U L' U y' L' U' L" },
      alg: "U' R U R' U F' U' F", backAlg: "U R' U' R U' y R U R'",
      desc: "エッジを抜き出した後に正面（または裏）からT型で流し込む標準的な処理です。"
    },
    {
      id: "F2L-36", num: "F2L 36", name: "辺スロット内(反転)・白右向き", group: "エッジがスロット内 (31-36)",
      slots: { FR: "U F' U' F U' R U R'", FL: "U' F U F' U L' U' L", BR: "y U F' U' F U' R U R'", BL: "y' U' F U F' U L' U' L" },
      alg: "U F' U' F U' R U R'", backAlg: "y U F' U' F U' R U R'",
      desc: "F面からエッジを押し出してU面上でT型を組み、R U R'で仕上げます。"
    },

    // --- 両方スロット内 (37-41) ---
    {
      id: "F2L-37", num: "F2L 37", name: "両方スロット内（エッジ反転）", group: "両方スロット内 (37-41)",
      slots: { FR: "R U' R' d R' U2 R U2' R' U R", FL: "L' U L d' L U2 L' U2 L U' L'", BR: "R' U R d' R U2' R' U2 R U' R'", BL: "L U' L' d L' U2 L U2' L' U L" },
      alg: "R U' R' d R' U2 R U2' R' U R", backAlg: "R' U R d' R U2' R' U2 R U' R'",
      desc: "コーナーは揃っているがエッジだけが裏返っている形。d回転で視点を変えつつU2で処理します。"
    },
    {
      id: "F2L-38", num: "F2L 38", name: "両方スロット内（白右・正辺）", group: "両方スロット内 (37-41)",
      slots: { FR: "R U R' U' R U2' R' U' R U R'", FL: "L' U' L U L' U2 L U L' U' L", BR: "R' U' R U R' U2 R U R' U' R", BL: "L U L' U' L U2' L' U' L U L'" },
      alg: "R U R' U' R U2' R' U' R U R'", backAlg: "R' U' R U R' U2 R U R' U' R",
      desc: "白が右を向いてねじれている形。U2'で繋ぎながら2-genだけでノンストップ解決できます。"
    },
    {
      id: "F2L-39", num: "F2L 39", name: "両方スロット内（白正面・正辺）", group: "両方スロット内 (37-41)",
      slots: { FR: "R U' R' U R U2' R' U R U' R'", FL: "L' U L U' L' U2 L U' L' U L", BR: "R' U R U' R' U2 R U' R' U R", BL: "L U' L' U L U2' L' U L U' L'" },
      alg: "R U' R' U R U2' R' U R U' R'", backAlg: "R' U R U' R' U2 R U' R' U R",
      desc: "F2L 38のねじれ方向が逆のケース。こちらもRとU（LとU）だけで完結します。"
    },
    {
      id: "F2L-40", num: "F2L 40", name: "両方スロット内（白右・反転辺）", group: "両方スロット内 (37-41)",
      slots: { FR: "R U' R' F R U R' U' F' R U' R'", FL: "L' U L F' L' U' L U F L' U L", BR: "y R U' R' F R U R' U' F' R U' R'", BL: "y' L' U L F' L' U' L U F L' U L" },
      alg: "R U' R' F R U R' U' F' R U' R'", backAlg: "y R U' R' F R U R' U' F' R U' R'",
      desc: "コーナーとエッジの両方が向き違いで入っている最難関形。F系のフリップを絡めて一発処理します。"
    },
    {
      id: "F2L-41", num: "F2L 41", name: "両方スロット内（白正面・反転辺）", group: "両方スロット内 (37-41)",
      slots: { FR: "R U R' U' R U' R' U2 F' U' F", FL: "L' U' L U L' U L U2 F U F'", BR: "R' U' R U R' U R U2' y R U R'", BL: "L U L' U' L U' L' U2 y' L' U' L" },
      alg: "R U R' U' R U' R' U2 F' U' F", backAlg: "R' U' R U R' U R U2' y R U R'",
      desc: "セクシーでパーツを引き抜きながらT型の準備をして正面/裏から入れ直します。"
    },

    // --- 上級テクニック ---
    {
      id: "F2L-Adv1", num: "応用", name: "キーホール (Keyhole)", group: "上級テクニック",
      slots: { FR: "D R U R' D'", FL: "D' L' U' L D", BR: "D' R' U' R D", BL: "D L U L' D'" },
      alg: "D R U R' D'", backAlg: "D' R' U' R D",
      desc: "隣の空きスロットを鍵穴として使い、D面をずらして3手（R U R'）で差し込む超短縮テクニックです。"
    }
  ],

  // Famous Pattern Cube Recipes
  patterns: [
    { name: "チェッカーボード（市松模様）", alg: "M2 E2 S2", altAlg: "R2 L2 U2 D2 F2 B2", desc: "最も有名で美しい市松模様。中層をすべて180度回すだけでわずか3手（STM）で完成します！もう一度同じ手順を回すと元に戻ります。" },
    { name: "ドーナツ（ヘソキューブ）", alg: "M' E M E'", altAlg: "M' E' M E", desc: "全6面のセンターパーツだけが入れ替わる不思議な模様。わずか4手で完成し、逆手順（E M' E' M）で元に戻ります。" },
    { name: "キューブ・イン・キューブ", alg: "F L F U' R U F2 L2 U' L' B D' B' L2 U", altAlg: "F L F U' R U F2 L2 U' L' B D' B' L2 U", desc: "3×3のキューブの中に2×2の小さなキューブが埋まっているように見える立体錯視パターン。" },
    { name: "キューブ・イン・キューブ・イン・キューブ", alg: "U' L' U' F' R2 B' R F U B2 U B' L U' F U R F'", altAlg: "F' R' U' F' U L' B U' B2 U' F' R' B R2 F U L U", desc: "3×3の中に2×2、さらにその中に1×1のキューブが入れ子になっている超豪華ディスプレイ模様。" },
    { name: "6面十字（クロス・パターン）", alg: "U F B' L2 U2 L2 F' B U2 L2 U", altAlg: "R2 L' D F2 R' D' R' L U' D R D B2 R' U D2", desc: "すべての面に綺麗な十字（クロス）が浮かび上がる対称パターン。" },
    { name: "アナコンダ（スネーク）", alg: "L U B' U' R L' B R' F B' D R D' F'", altAlg: "F D R' D' B F' R B' L R' U B U' L'", desc: "1本の長い帯が6面を一筆書きのように巻き付く模様。" },
    { name: "スーパーフリップ (Superflip)", alg: "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2", altAlg: "M' U M' U M' U M' U x y' M' U M' U M' U M' U x y' M' U M' U M' U M' U x y'", desc: "すべてのパーツの位置は合っているのに、12個すべてのエッジの向きだけが反転している数学的に最も遠い状態（最短20手＝神の数字の証明に使われた形）。" },
    { name: "日の丸（日本国旗）", alg: "x2 M' E M E'", altAlg: "z' U D' F' B R L' U D'", desc: "白を真上・緑を正面（赤を右）に持って M' E M E' を回すと（黄色上基準では x2 M' E M E'）、白い背景の中央に真っ赤な円が浮かぶ「日の丸」が完成します！" }
  ],

  // Comprehensive Glossary
  glossary: [
    // あ行
    { term: "空きスロット (Empty Slot)", kana: "あ", cat: "解法・F2L", desc: "F2Lにおいて、まだペアが揃っていないスロットのこと。空きスロットの上は自由に崩して使えるため、IT化やキーホールに活用します。" },
    { term: "足 (Foot / Feet)", kana: "あ", cat: "構造・競技", desc: "①コーナーやエッジパーツ内部の回転機構に引っかかる突起部分の俗称。②両足を使ってキューブを揃える旧公式種目（2019年末に廃止）。" },
    { term: "アンチポップ (Anti-Pop)", kana: "あ", cat: "ハードウェア", desc: "高速回転中にパーツが飛び出さない（ポップしない）ように設計された内部構造、およびその性能。" },
    { term: "アンチスーン (Anti-Sune)", kana: "あ", cat: "手順・OLL", desc: "OLL 26のこと、およびその手順「R U2' R' U' R U' R'」。スーン（OLL 27）の逆手順であり、2Look OLL・Full OLL双方で必須。" },
    { term: "インサート (Insert / スロットイン)", kana: "あ", cat: "解法・F2L", desc: "F2Lで作ったコーナーとエッジのペアを、目的のスロットに挿入して揃える動作。" },
    { term: "インスペクション (Inspection)", kana: "あ", cat: "競技・WCA", desc: "競技においてタイマーをスタートさせる前に与えられる最大15秒間の観察時間。この間にCrossやX-Crossの手順を頭の中で読み切ります。" },
    { term: "裏手順 (Back Algorithm)", kana: "あ", cat: "手順", desc: "ある手順を前後対称（F面とB面を入れ替えた形）にした手順のこと。" },
    { term: "裏F2L (Back Slot F2L)", kana: "あ", cat: "解法・F2L", desc: "手前（FR/FL）ではなく、奥側のスロット（BRスロットやBLスロット）に持ち替えなしでペアを揃えること。手前の視界が広がるため先読みが劇的に楽になります。" },
    { term: "エッジ (Edge Piece)", kana: "あ", cat: "構造・基本", desc: "コーナーとコーナーの間に位置する2色のパーツ。3×3キューブには全部で12個存在し、いくら回してもエッジ以外の場所には移動しません。" },
    { term: "エルノー・ルービック (Ernő Rubik)", kana: "あ", cat: "歴史", desc: "ハンガリーの建築学者・発明家。1974年に3次元幾何学の教育模型としてルービックキューブ（マジックキューブ）を考案しました。" },

    // か行
    { term: "回転記号 (Turn Notation)", kana: "か", cat: "基本・表記", desc: "R, L, U, D, F, B, M, E, S, x, y, z などのアルファベットと「'（逆回転）」「2（180度）」を用いて回転面と方向を記述する世界共通の記号。" },
    { term: "鏡手順 / ミラー手順 (Mirror Alg)", kana: "か", cat: "手順", desc: "ある手順を左右対称（RとL、時計回りと反時計回りを反転）にした手順のこと。例：右逆セクシー(U R U' R') ⇔ 左逆セクシー(U' L' U L)。" },
    { term: "片手競技 (OH: One-Handed)", kana: "か", cat: "競技・WCA", desc: "WCA公式種目の一つ。右手または左手の片手のみを使って3×3を揃える競技。Roux法やRU系手順が特に強い威力を発揮します。" },
    { term: "簡易CFOP / 簡易LBL", kana: "か", cat: "解法", desc: "最速解法CFOPを初心者向けに段階化した解法。白十字→完全1面→中段→黄色十字→黄色面→コーナー位置→エッジ位置の7ステップで少ない暗記量で1分切りを達成できます。" },
    { term: "キーホール (Keyhole)", kana: "か", cat: "解法・F2L", desc: "F2Lの中級〜上級テクニック。既に片方が入っているスロットと別の空きスロットをD面回転で組み合わせ、3手でペアを完成させる手法。" },
    { term: "逆手順 (Inverse Algorithm)", kana: "か", cat: "手順", desc: "ある手順を最後から逆再生するように巻き戻す手順。例：「F R U」の逆手順は「U' R' F'」。" },
    { term: "逆セクシー (Inverse Sexy Move)", kana: "か", cat: "手順", desc: "セクシームーブの逆手順にあたる「U R U' R'」（右回り）および「U' L' U L」（左回り）。回転方向を矢印で描くと綺麗な円になるため初心者でも直感的に覚えられます。" },
    { term: "キューブインキューブ", kana: "か", cat: "模様", desc: "パターンキューブ（模様）の代表作。3×3の中に2×2のキューブが埋まっているように見える立体模様。" },
    { term: "クロス (Cross / 白十字)", kana: "か", cat: "解法・CFOP", desc: "CFOP法の最初のステップ。1面（主にD面の白）のエッジ4つを、側面のセンター色とも一致させた十字型に揃えます。理論上どんなスクランブルも8手以内で完成します。" },
    { term: "コアマグネット (Core Magnet / コアマグ)", kana: "か", cat: "ハードウェア", desc: "中心のコアとコーナーパーツの足に磁石を搭載した構造。従来のエッジ-コーナー間磁石よりも広い角度から磁力アシストが働き、抜群の安定感を生みます。" },
    { term: "コーナー (Corner Piece)", kana: "か", cat: "構造・基本", desc: "キューブの角にある3色のパーツ。3×3には全部で8個あります。" },
    { term: "コーナーカット (Corner Cutting)", kana: "か", cat: "ハードウェア", desc: "ある面を90度回し切る少し前に次の垂直な面を回し始めても、パーツが引っかからずに滑らかに回る性能。逆方向の噛み込みを解消する性能は「リバースコーナーカット」と呼びます。" },
    { term: "コーナーファースト法 (Corners First)", kana: "か", cat: "解法", desc: "8個のコーナーパーツを最初にすべて揃えてから、残りの12個のエッジを揃えていく解法。ツクダ式の上位互換とも言われ、Roux法の一部にもこの思想が組み込まれています。" },
    { term: "固定クロス (Fixed Cross)", kana: "か", cat: "解法・CFOP", desc: "最初に揃えるクロス色を1色（一般的には白）に固定するスタイル。色の判断が圧倒的に早く、平均10〜15秒切りまで十分到達可能です。" },
    { term: "コミュテーター (Commutator)", kana: "か", cat: "理論・手順", desc: "「A B A' B'」の形式で表される手順構造。特定の3パーツだけを入れ替え（3点交換）、他のパーツに一切影響を与えないため、目隠し競技（BLD）やFMCの根幹をなします。" },

    // さ行
    { term: "最小手数競技 (FMC: Fewest Moves Challenge)", kana: "さ", cat: "競技・WCA", desc: "制限時間60分以内に、与えられたスクランブルを「いかに少ない手数（HTM）で解けるか」を競う頭脳種目。" },
    { term: "十字OLL (OCLL)", kana: "さ", cat: "手順・OLL", desc: "U面のエッジ4つがすでに揃っている（黄色十字が完成している）OLL 21〜27の7パターンの総称。2Look OLLの後半ステップやZZ法、ZBLLの起点となります。" },
    { term: "スーン (Sune)", kana: "さ", cat: "手順・OLL", desc: "OLL 27およびその手順「R U R' U R U2' R'」。Lars Petrus氏が命名した、スピードキューブ界で最も愛される高速7手トリガー。" },
    { term: "スクランブル (Scramble)", kana: "さ", cat: "競技・WCA", desc: "パズルをランダムに混ぜるための回転記号列。WCA公式規定では「白をU面、緑をF面」に持ってスクランブルを適用します。" },
    { term: "スタックタイマー (Stackmat Timer)", kana: "さ", cat: "競技・WCA", desc: "WCA公式大会で使用される専用タイマー。両手のひらをセンサーに置いてスタートし、ソルブ完了後に両手を置いてストップします。" },
    { term: "ステッカーレス (Stickerless)", kana: "さ", cat: "ハードウェア", desc: "シール（ステッカー）を貼らず、色付きのプラスチックパーツ自体を組み合わせて作られたキューブ。シール剥がれの心配がなく現在の競技用主流です。" },
    { term: "スマートキューブ (Smart Cube)", kana: "さ", cat: "ハードウェア・アプリ", desc: "内部にジャイロ・回転センサーとBluetoothを搭載し、スマホやPCアプリとリアルタイム連動してTPSや各ステップのタイム分割を自動解析できるキューブ。" },
    { term: "スライスムーブ (Slice Move)", kana: "さ", cat: "基本・表記", desc: "外側の面ではなく、中央の層（M列、E列、S列）だけを回転させる動作。" },
    { term: "スレッジハンマー (Sledgehammer)", kana: "さ", cat: "手順", desc: "基本4手トリガー「R' F R F'」のこと。F2LでのEO操作やOLL/PLLのパーツとして頻出します。その逆手順「F R' F' R」はヘッジスラマー（Hedgeslammer）と呼ばれます。" },
    { term: "スロット (Slot)", kana: "さ", cat: "解法・F2L", desc: "F2Lでコーナーとエッジのペアを収める4箇所の柱（FR, FL, BR, BL）。" },
    { term: "セクシームーブ (Sexy Move)", kana: "さ", cat: "手順", desc: "3×3において最も有名かつ基本的な4手トリガー「R U R' U'」。6回繰り返すと元の状態に戻ります。" },
    { term: "センター (Center Piece)", kana: "さ", cat: "構造・基本", desc: "各面の中央にある1色のパーツ（計6個）。3×3ではコアに直結しているため、どれだけ回しても6色の相対的な位置関係は絶対に変わりません。" },

    // た行
    { term: "高橋メソッド", kana: "た", cat: "解法", desc: "初心者向け解法の一つ。前半は簡易CFOPと同じで、後半を「逆セクシー1種類のみ」で最後まで揃え切る暗記最小限メソッド。" },
    { term: "ダブルトリガー (Double Trigger)", kana: "た", cat: "指使い", desc: "U2やR2、D2などの180度回転を、人差し指→中指（または薬指→小指）と2本の指で連続して弾くことで一瞬で180度回す高等フィンガートリック。" },
    { term: "ツクダ式", kana: "た", cat: "解法", desc: "1980年代のブーム時に旧販売元ツクダオリジナルの攻略書に掲載されていた日本独自の伝統解法。「完全1面 → 完全2面 → 中層」の順に揃えます。" },
    { term: "デイジークロス (Daisy Cross)", kana: "た", cat: "解法・初心者", desc: "ステップ1でいきなり白十字を作るのではなく、一度「黄色センターの周りに白エッジ4つ」を集めてヒナギク（Daisy）の花のような形を作る初心者向けステップ。" },
    { term: "デュアルクロス (Dual Cross)", kana: "た", cat: "解法・CFOP", desc: "対面する2色（一般的には白と黄色の両方）のどちらでもクロスを組めるようにするスタイル。固定クロスの手軽さとCNの有利さを両立できます。" },
    { term: "透視 (Deduction / X-Ray)", kana: "た", cat: "解法・F2L", desc: "B面などの死角にある見えないステッカーの色を、「コーナーの残り2面の色と世界配色の法則」や「消去法」から持ち替えずに特定する上級技術。" },
    { term: "トリガー (Trigger / フリック)", kana: "た", cat: "指使い", desc: "人差し指や薬指でパーツの角を引っ掛けるように弾いて90度回転させる、スピードキューブの基本指使い。" },

    // は行
    { term: "パリティ (Parity)", kana: "は", cat: "多分割・理論", desc: "4×4や6×6などの偶数多分割キューブを3×3に還元（リダクション）した際、3×3では物理的にあり得ない「1エッジ単独反転（OLLパリティ）」や「2エッジ交換（PLLパリティ）」が発生する現象。" },
    { term: "フィンガートリック (Finger Tricks)", kana: "は", cat: "指使い", desc: "手首全体で回すのではなく、各指（人差し指、中指、薬指、親指、小指）の弾きだけで高速に面を回転させる技術体系。" },
    { term: "フルステップ (Fullstep / フルステ)", kana: "は", cat: "競技", desc: "ソルブ中にどのステップ（Cross, F2L, OLL, PLL）も偶然スキップすることなく、すべてのステップを回して完走したソルブ。" },
    { term: "ヘッドライト (Headlights)", kana: "は", cat: "判断・LL", desc: "U面の同じ側面に、同じ色のコーナーステッカーが2つ並んでいる状態。車のヘッドライトに見えることから名付けられ、OLLやPLLの方向判断の最重要目印になります。" },
    { term: "ブロックビルディング (Block Building)", kana: "は", cat: "解法・理論", desc: "Crossを作ってから柱を入れるのではなく、1×1×2 → 1×2×2 → 2×2×2 → 2×2×3 のように小さな塊（ブロック）を自由な方向へ拡張して手数を劇的に減らす手法。Roux法やPetrus法、X-Crossの核。" },

    // ま〜わ行
    { term: "マグレブ (MagLev)", kana: "ま", cat: "ハードウェア", desc: "センターキャップ内の「金属バネ」を「反発し合う2枚のリング磁石（磁気浮上）」に置き換えた最新機構。バネ摩擦がゼロになり超高速で軽快な回転を実現します。" },
    { term: "マルチスロッティング (Multislotting)", kana: "ま", cat: "解法・F2L", desc: "F2Lで1つのペアをスロットインする際に、意図的に回す手順を工夫して「次のペア（#n+1）が同時にペアリングされる、または簡単なIT型になる」ように誘導する高等技術。" },
    { term: "持ち替え / ローテーション (Rotation)", kana: "ま", cat: "基本・表記", desc: "キューブ全体の向きを持ち替える動作（x, y, z）。F2Lでは持ち替え回数を最小限（ソルブ全体で1〜2回以下）に抑えることがタイム短縮の鍵です。" },
    { term: "ヤウメソッド (Yau Method)", kana: "や", cat: "解法・4x4", desc: "4×4×4競技で世界標準となっている最速解法。対面2センター完成 → クロスエッジ3個完成 → 残り4センター完成 → クロス完成＆エッジペアリング → 3×3パートの順で解きます。" },
    { term: "リグリップ (Regrip / 持ち直し)", kana: "ら", cat: "指使い", desc: "手順の最初や途中で、親指の位置をずらしてキューブを持ち直す動作。リグリップを無くした手順を「リグリップレス」と呼びます。" },
    { term: "リダクション法 (Reduction)", kana: "ら", cat: "解法・多分割", desc: "4×4や5×5などの多分割キューブにおいて、最初に中央のセンター群と外周のエッジペアをすべて揃えることで「実質3×3と同じ状態」に還元してから解く基本解法。" },
    { term: "ルーメソッド (Roux Method)", kana: "ら", cat: "解法", desc: "Gilles Roux氏が考案した世界第2位の主流スピード解法。FB（左1×2×3）→ SB（右1×2×3）→ CMLL（コーナー42種）→ LSE（残り6エッジを<MU>のみで処理）の4ステップ。持ち替えゼロ＆少手数が最大の武器。" },

    // アルファベット・数字
    { term: "ao5 / ao12 / ao100 (Average of X)", kana: "A-Z", cat: "競技・統計", desc: "X回連続ソルブのうち、上位5%（最速）と下位5%（最遅）を除外した残りの平均タイム。WCA公式大会の順位は主に「ao5（5回中ベストとワーストを除いた3回の平均）」で決定されます。" },
    { term: "APB Method (Athefre's Pair & Block)", kana: "A-Z", cat: "解法・最新", desc: "2021年にJames Straughan氏が提案した最新鋭のZBLL前提解法。2×2×3ブロック → dBRペア作成 → EOPair（ペア挿入と同時に全エッジEO完成）→ LXS → ZBLLで持ち替えなし・高TPSを実現します。" },
    { term: "AUF (Adjust U-Face)", kana: "A-Z", cat: "解法・LL", desc: "各ステップの合間やPLL完了後に、<U>（U, U', U2）を回して対象ピースや完成面の位置を合わせること。上級者はPLLを回す前に最後のAUFの向きまで先読みします。" },
    { term: "CFOP Method (Fridrich法)", kana: "A-Z", cat: "解法", desc: "Cross → F2L（41種）→ OLL（57種）→ PLL（21種）の4ステップからなる世界最速・最主流の王道スピード解法。平均55〜60手ながら圧倒的な回しやすさ（高TPS）を誇ります。" },
    { term: "CMLL", kana: "A-Z", cat: "解法・Roux", desc: "Corners of the Last Layer ignoring M-Sliceの略。Roux法の第3ステップで、M列がまだ揃っていない自由な状態でU面のコーナー4つの向きと位置を全42パターンで一括完成させます。" },
    { term: "CN (Color Neutral / カラーニュートラル)", kana: "A-Z", cat: "解法・スタイル", desc: "最初のクロスやブロックの色を固定せず、スクランブルごとに6色すべてのうち最も手数が少なく有利な色を選んで解き始めるスタイル。" },
    { term: "COLL", kana: "A-Z", cat: "手順・LL", desc: "Corners of the Last Layerの略。十字OLL（エッジの向きが揃った状態）の時に、OLLと同時にコーナーの位置交換（CP）まで揃える全40種の上級サブステップ。直後のPLLが必ず簡単なEPLL（Ua/Ub/H/Z）になります。" },
    { term: "EO (Edge Orientation / エッジの向き)", kana: "A-Z", cat: "理論・解法", desc: "<R, L, U, D>の4種類の回転だけで正しい向きで揃えられるエッジを「グッドエッジ（Good Edge）」、FやBや持ち替えが必要なエッジを「バッドエッジ（Bad Edge）」と呼び、バッドエッジをグッドエッジに変換する操作をEOと呼びます。" },
    { term: "EPLL", kana: "A-Z", cat: "手順・PLL", desc: "Edges Permutation of the Last Layerの略。コーナーが既に揃っており、エッジの位置だけを入れ替えるPLL（Ua, Ub, H, Zパームの4種）の総称。" },
    { term: "God's Number (神の数字 / 20手定理)", kana: "A-Z", cat: "理論・数学", desc: "3×3×3ルービックキューブの約4,325京通りのあらゆる配置が、最長でも20手（HTM）以内で必ず解けるという数学的定理。2010年にGoogleの計算資源を用いた大規模解析で証明されました。" },
    { term: "HTM / QTM / STM (Turn Metrics)", kana: "A-Z", cat: "理論・指標", desc: "回転数の数え方。HTMは外層の任意の角度を1手（Mは2手）、QTMは90度回転のみを1手（R2は2手）、STMは中層（M, E, S）や180度回転も含め任意の1レイヤー回転をすべて1手と数えます。スピード競技ではSTMが標準です。" },
    { term: "IT化 (I/T Reduction)", kana: "A-Z", cat: "解法・F2L", desc: "F2Lにおいて、バラバラにあるコーナーとエッジを「あと3〜4手でスロットに入る基本形（I型＝F2L 01/02 または T型＝F2L 03/04）」に変形させる直感的な概念。" },
    { term: "Lookahead (ルックアヘッド / 先読み)", kana: "A-Z", cat: "技術・先読み", desc: "現在処理している手順やF2Lペアを無意識に回しながら、視線を次のパーツへ先に移して思考停止（ポーズ）を無くす技術。Sub-20〜Sub-10達成の最重要スキルです。" },
    { term: "OLLCP", kana: "A-Z", cat: "手順・上級", desc: "Orientation of the Last Layer + Corner Permutationの略。OLLで上面を黄色に揃えると同時にコーナーの位置交換（CP）も完了させ、次のPLLを必ず簡単なEPLL（Ua/Ub/H/Z）に限定する上級テクニック（全331種）。" },
    { term: "Ortega Method / EG Method", kana: "A-Z", cat: "解法・2x2", desc: "2×2×2の代表的解法。Ortega法は「不完全1面 → OLL → PBL（上下段同時交換）」の3ステップで初心者〜中級者に最適。EG法は「1面 → 残り全体を1手順（CLL/EG-1/EG-2計128種）で一発完成」させる2×2最速解法。" },
    { term: "TPS (Turns Per Second)", kana: "A-Z", cat: "理論・指標", desc: "1秒あたりに回した手数（STM ÷ 秒数）。例：50手のソルブを5秒で解いた場合は10.0 TPS。世界トップ選手（Yiheng Wang氏ら）は実ソルブ平均で13〜15 TPS以上に達します。" },
    { term: "Winter Variation (WV) / VLS", kana: "A-Z", cat: "手順・上級", desc: "F2Lの最後のスロット（#4）がI型ペアになった際、普通にスロットインする代わりに特殊な手順を使って「スロットインと同時にU面のOLLまで一発で揃える（OLLスキップを強制する）」上級サブステップ。" },
    { term: "X-Cross (Extended Cross)", kana: "A-Z", cat: "解法・CFOP", desc: "インスペクション中に読み切り、最初のCrossを揃えると同時に1つ目のF2Lスロット（F2L #1）まで完成させる高等技術。2スロット同時ならXX-Cross（ダブルXクロス）と呼びます。" },
    { term: "ZBLL", kana: "A-Z", cat: "手順・最上級", desc: "Zborowski-Bruchem Last Layerの略。十字OLL（エッジの向きが揃った状態）から、OLLとPLLを分けずに「たった1回の手順（1Look）」で6面完成まで直行する全493パターンの究極の最終層アルゴリズム群。" },
    { term: "ZZ Method", kana: "A-Z", cat: "解法", desc: "Zbigniew Zborowski氏が考案した解法。最初にEOLine（またはEOCross）で全12個のエッジの向き（EO）をすべて揃えることで、以降のF2Lを一切の持ち替えなし・<R, U, L>のみで解き、最後も必ず十字OLL（またはZBLL）に帰着させます。" },
    { term: "2Look OLL / 2Look PLL (4Look LL)", kana: "A-Z", cat: "解法・初〜中級", desc: "本来57種あるOLLを「黄色十字(3種)＋十字OLL(7種)＝計10種」の2段階に、21種あるPLLを「コーナー交換(2種)＋エッジ交換(4種)＝計6種」の2段階に分割し、わずか16手順の暗記で最終層を高速攻略するステップアップ法。" }
  ]
};
