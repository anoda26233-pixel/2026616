import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// MOCK DATA (Books & Rewards)
// ==========================================
const MOCK_BOOKS = [
  {
    id: 'book-1',
    title: '君と紡ぐ、世界が消える前の10秒間',
    author: '蒼井 結衣',
    tags: ['エモい', '恋愛', '涙活', 'SF'],
    spineColor: 'bg-gradient-to-b from-indigo-500 to-purple-600',
    coverImg: '🌌',
    summary: '隕石衝突まであと3日。クラスで一番目立たない僕と、学園のアイドル・莉奈の、10秒間だけの秘密の逃避行。息が詰まるほどの青春SFラブストーリー。',
    phrase: '「もし明日世界が終わるなら、君は誰と最後の10秒を過ごす？」',
    toc: ['プロローグ：終わりのチャイム', '第一章：青い空が落ちてくる日', '第二章：屋上のマジョリティ', '第三章：ラスト10秒の選択'],
    pages: [
      "「ねえ、もし明日世界が終わるなら、君は誰と最後の10秒を過ごす？」\n\n夕暮れの教室。誰もいなくなった放課後、莉奈は窓枠に腰掛け、不敵に笑いながら僕に問いかけた。",
      "彼女の長い黒髪が、赤く染まった風に揺れている。\n\n「そんなの、考えたこともないよ」\n僕は教科書をカバンに詰めながら、ぶっきらぼうに答えた。世界が終わるなんて、ただのネットのデマだと思っていたから。",
      "でも、莉奈の瞳は真剣だった。吸い込まれそうなほど澄んだその瞳に映る僕は、ひどく格好悪くて、ちっぽけに見えた。\n\n「私はね、君がいいな」\n\nそれが、すべての始まりだった。僕たちの、世界を敵に回す10秒間の始まり。"
    ],
    libraryLocation: '3階 図書室・小説コーナー（棚 A-4）',
    durationMinutes: 3,
  },
  {
    id: 'book-2',
    title: 'クラス最下位の僕が、怪異と契約して頂点に立つ方法',
    author: '黒崎 蓮',
    tags: ['バトル', 'ファンタジー', 'どんでん返し', '無双'],
    spineColor: 'bg-gradient-to-b from-slate-800 to-red-600',
    coverImg: '💀',
    summary: 'スクールカースト最下位の主人公が、学校の七不思議「開かずのロッカー」の主と血の契約を結ぶ。影の支配者として学校の理不尽をぶっ壊していく爽快ダークファンタジー！',
    phrase: '「不条理なルールなんて、俺が全部ぶっ壊してやるよ」',
    toc: ['第1章：ロッカーの中の悪魔', '第2章：カーストの逆転劇', '第3章：生徒会からの刺客', '第4章：影の王'],
    pages: [
      "カランコロン、と乾いた音が響く。誰もいないはずの旧校舎のロッカーから、確かに声が聞こえた。\n\n『お前のその惨めなプライド、俺が買ってやろうか？』",
      "ロッカーの隙間から伸びてきたのは、人間のものとは思えない、真っ黒で長い指先だった。\n「僕が……、あいつらに復讐できるなら、何だって差し出す」",
      "僕は震える手で、その冷たい手を握り返した。\nその瞬間、僕の影が異様に膨れ上がり、教室中の蛍光灯が一斉に弾け飛んだ。カーストの頂点に君臨する奴らの、終わりの始まりだった。"
    ],
    libraryLocation: '2階 ライトノベルコーナー（棚 C-1）',
    durationMinutes: 2,
  },
  {
    id: 'book-3',
    title: 'サヨナラ、すべての嘘つきたち',
    author: '神崎 玲奈',
    tags: ['ミステリー', '考察', 'サスペンス', 'ゾッとする'],
    spineColor: 'bg-gradient-to-b from-zinc-700 to-zinc-900',
    coverImg: '🩸',
    summary: '修学旅行の夜、1人の生徒が消えた。残されたスマートフォンに届いたのは「この中に人殺しがいる」という匿名メッセージ。全員が嘘をつき、全員が疑心暗鬼になる極限ミステリー。',
    phrase: '「全員の嘘が剥がれたとき、最悪の真実が牙を剥く。」',
    toc: ['プロローグ：消えた1人', '第1章：スマホのアラーム', '第2章：全員のアリバイ', '第3章：密告者たちの夜'],
    pages: [
      "ピロン――。\n夜11時、消灯時間を過ぎたホテルの大部屋。枕元で、僕たち5人のスマホが同時に震えた。\n\n【この中に人殺しがいる。自首しなければ、1時間ごとに秘密を暴露する】",
      "全員が顔を見合わせた。さっきまで談笑していた親友たちの目が、一瞬にして冷たい不信感に染まる。\n\n「おい、これ何の冗談だよ……？」\n誰かが呟いたが、誰も笑わなかった。だって、僕たちには全員、人には言えない『あの日の秘密』があるのだから。"
    ],
    libraryLocation: '3階 図書室・ミステリー棚（棚 B-12）',
    durationMinutes: 4,
  },
  {
    id: 'book-4',
    title: '図書室のマジョリカ',
    author: '森野 小春',
    tags: ['日常', '癒やし', '青春', '部活'],
    spineColor: 'bg-gradient-to-b from-emerald-500 to-amber-600',
    coverImg: '☕',
    summary: '学校の端っこにある、古い第二図書室。そこには「本のソムリエ」と呼ばれるちょっと不思議な先輩・マジョリカ先輩がいた。あなたの悩みにぴったりの1冊を淹れて（選んで）くれる温かい日常ミステリー。',
    phrase: '「本はね、読む人を待ち続けている迷子なの。」',
    toc: ['第1話：炭酸水と恋の詩集', '第2話：仮病の君に贈る冒険譚', '第3話：放課後のレトロコーヒー'],
    pages: [
      "「いらっしゃい。ここに来たということは、心が少し風邪をひいているのかな？」\n\nほこりっぽい本棚の奥から現れたのは、ダボダボのカーディガンを着たマジョリカ先輩だった。",
      "先輩は温かいチャイを差し出しながら、僕をじっと見つめる。\n「何が読みたいか分からなくても大丈夫。本のほうから、君を見つけてくれるからね」\nそう言って先輩が棚から取り出したのは、少し擦り切れた一冊の古い文庫本だった。"
    ],
    libraryLocation: '3階 第二図書室（相談窓口）',
    durationMinutes: 3,
  }
];

const MOCK_REWARDS = [
  {
    id: 'reward-1',
    title: '極限ダンジョン・サバイバル 【第25話】',
    type: 'マンガ',
    cost: 50,
    coverImg: '⚔️',
    isUnlocked: false,
    content: [
      "📖 [マンガコマ風演出]\n「うおおお！ここで引き下がるわけにはいかねえ！」\n主人公・レンの前に立ち塞がるのは、階層ボス『デス・キマイラ』！",
      "「ギシャアアアア！」\n猛烈な炎がレンを襲う！だが、レンは不敵に笑う。\n「お前のその攻撃パターン、読書で得た知識ですべて見切っているんだよ！」",
      "【次回へ続く！チケットを使ってさらに読み進めよう！】"
    ]
  },
  {
    id: 'reward-2',
    title: '青春オーバーラップ 【第1話まるごと】',
    type: 'マンガ',
    cost: 100,
    coverImg: '🌸',
    isUnlocked: false,
    content: [
      "📖 [胸キュン少女マンガ]\n「ちょっと待って、これって……間接キス！？」\n部活帰りの自販機、間違えて同じスポーツドリンクを買ってしまった二人。",
      "「あ、ごめん。気にせず飲んでいいよ」と無邪気に微笑む陸（りく）。\n（気にするに決まってるじゃんバカー！！！）\n私の心臓の音は、夕暮れのグラウンドに響くチャイムよりもうるさかった。"
    ]
  },
  {
    id: 'reward-3',
    title: '異世界コンビニ無双 外伝小説',
    type: 'ライトノベル',
    cost: 70,
    coverImg: '🏪',
    isUnlocked: false,
    content: [
      "📖 [ライトノベル特別書き下ろし]\n「いらっしゃいませー！魔王様、ファミチキ温めますか？」\n転生してコンビニ店長になった俺の店に、ついに世界を滅ぼす魔王がやってきた。",
      "魔王はファミチキを一口かじるなり、そのジューシーさに涙を流してひれ伏した。\n「美味い……！これほどの秘宝、我が魔界には存在せぬ！今日から貴殿の軍門に降ろう！」\nこうして、世界はコンビニチキンによって救われたのだった。"
    ]
  }
];

const POPULAR_PHRASES = [
  '世界が終わる', 'カースト逆転', 'ゾッとする秘密', '恋をしたい', '泣きたいとき', '現実逃避したい', 'ワクワクする冒険'
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'search' | 'rewards' | 'myroom'
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhrase, setSelectedPhrase] = useState('');
  const [tickets, setTickets] = useState(120); // Initial tickets for testing
  const [searchResult, setSearchResult] = useState(MOCK_BOOKS);
  
  // Timer States
  const [isReading, setIsReading] = useState(false);
  const [readingBook, setReadingBook] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(180); // Default 3 mins
  const [selectedTimerOption, setSelectedTimerOption] = useState(3); // 1, 3, 5 minutes
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);
  
  // Library Search Simulation
  const [schoolName, setSchoolName] = useState('');
  const [librarySearchResult, setLibrarySearchResult] = useState(null);

  // Rewards States
  const [rewardsList, setRewardsList] = useState(MOCK_REWARDS);
  const [readingReward, setReadingReward] = useState(null);

  // TikTok Video Simulation States
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [likes, setLikes] = useState({ 'book-1': 1240, 'book-2': 890, 'book-3': 2310, 'book-4': 450 });
  const [hasLiked, setHasLiked] = useState({});

  // Timer Ref
  const timerIntervalRef = useRef(null);

  // Handle Search
  useEffect(() => {
    let filtered = MOCK_BOOKS;
    if (searchQuery) {
      filtered = filtered.filter(book => 
        book.title.includes(searchQuery) || 
        book.author.includes(searchQuery) ||
        book.summary.includes(searchQuery) ||
        book.phrase.includes(searchQuery) ||
        book.tags.some(tag => tag.includes(searchQuery))
      );
    }
    if (selectedPhrase) {
      filtered = filtered.filter(book => 
        book.tags.includes(selectedPhrase) || book.phrase.includes(selectedPhrase) || book.summary.includes(selectedPhrase)
      );
    }
    setSearchResult(filtered);
  }, [searchQuery, selectedPhrase]);

  // Reading Timer Logic
  useEffect(() => {
    if (timerActive && timerSeconds > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerActive) {
      // Time is up! Reward user
      setTimerActive(false);
      clearInterval(timerIntervalRef.current);
      setTickets((prev) => prev + 50);
      setShowRewardModal(true);
    }
    return () => clearInterval(timerIntervalRef.current);
  }, [timerActive, timerSeconds]);

  const startTrialReading = (book) => {
    setReadingBook(book);
    setTimerSeconds(selectedTimerOption * 60);
    setCurrentPageIndex(0);
    setIsReading(true);
    setTimerActive(true);
  };

  const closeReadingSession = () => {
    setIsReading(false);
    setTimerActive(false);
    setReadingBook(null);
    clearInterval(timerIntervalRef.current);
  };

  const handleLike = (bookId) => {
    if (hasLiked[bookId]) {
      setLikes(prev => ({ ...prev, [bookId]: prev[bookId] - 1 }));
      setHasLiked(prev => ({ ...prev, [bookId]: false }));
    } else {
      setLikes(prev => ({ ...prev, [bookId]: prev[bookId] + 1 }));
      setHasLiked(prev => ({ ...prev, [bookId]: true }));
    }
  };

  // Simulate library finder
  const handleLibrarySearch = (book) => {
    if (!schoolName) {
      setLibrarySearchResult({ status: 'error', message: '学校名を入力してね！' });
      return;
    }
    setLibrarySearchResult({
      status: 'success',
      school: schoolName,
      location: book.libraryLocation,
      statusText: '貸出可能 🟢 (本棚にあります！)'
    });
  };

  // Unlock Reward
  const unlockReward = (reward) => {
    if (tickets < reward.cost) {
      alert('チケットが足りません！試し読みタイマーに挑戦してチケットを貯めよう！');
      return;
    }
    setTickets(prev => prev - reward.cost);
    setRewardsList(prev => prev.map(r => r.id === reward.id ? { ...r, isUnlocked: true } : r));
    setReadingReward(reward);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white pb-20 md:pb-0">
      
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">📚</span>
          <h1 className="text-xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent tracking-wider">
            Yomii <span className="text-xs font-semibold text-slate-400 px-1.5 py-0.5 rounded-full border border-purple-500/30 bg-purple-950/20">10代のための読書基地</span>
          </h1>
        </div>
        
        {/* TICKET INDICATOR */}
        <div className="flex items-center bg-slate-800 px-3 py-1.5 rounded-full border border-amber-500/30 animate-pulse">
          <span className="text-amber-400 text-lg mr-1.5">🎟️</span>
          <span className="font-mono font-bold text-amber-300">{tickets}</span>
          <span className="text-[10px] text-slate-400 ml-1">枚</span>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 space-y-6">
        
        {/* HOME TAB (Discovery / Short Video Feed) */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            
            {/* HERO PROMOTION BANNER */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-6 md:p-8 border border-purple-500/20 shadow-2xl">
              <div className="absolute top-0 right-0 p-8 text-7xl opacity-10 pointer-events-none select-none">📖✨</div>
              <div className="max-w-md space-y-3">
                <span className="inline-block px-3 py-1 text-xs font-bold bg-amber-400 text-slate-950 rounded-full uppercase tracking-wider">
                  本日のイチオシ
                </span>
                <h2 className="text-2xl md:text-3xl font-black leading-tight text-white">
                  君のココロを揺さぶる「1冊」が、ここにある。
                </h2>
                <p className="text-sm text-slate-300">
                  文字を読むのが苦手？大丈夫。まずは1分、タイマーを回して『試し読み』してみよう。マンガを無料で読むためのチケットも貰えちゃう！
                </p>
                <div className="pt-2">
                  <button 
                    onClick={() => {
                      setSelectedBook(MOCK_BOOKS[0]);
                    }}
                    className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 font-bold rounded-xl transition duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/25 flex items-center space-x-2 text-sm"
                  >
                    <span>今すぐ試し読みする</span>
                    <span>🚀</span>
                  </button>
                </div>
              </div>
            </div>

            {/* TikTok Style Short Video Feed Emulator */}
            <div className="space-y-3">
              <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 flex items-center space-x-2">
                <span>⚡ 30秒でわかる！ショート小説紹介</span>
                <span className="text-xs bg-pink-500 text-white px-2 py-0.5 rounded-full">HOT</span>
              </h3>
              
              {/* VIDEO EMULATOR */}
              <div className="relative aspect-[9/16] md:aspect-[16/9] w-full max-w-md mx-auto rounded-3xl overflow-hidden bg-slate-900 border-2 border-purple-500/30 shadow-xl flex flex-col justify-between p-4">
                {/* Background moving abstract pattern mimicking book atmosphere */}
                <div className={`absolute inset-0 opacity-40 transition-all duration-700 ${MOCK_BOOKS[currentVideoIndex].spineColor} filter blur-xl`} />
                
                {/* Simulated Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/80 z-10" />

                {/* Top Info */}
                <div className="z-20 flex justify-between items-center text-xs">
                  <span className="bg-slate-950/60 px-3 py-1 rounded-full border border-white/10 text-slate-300 font-mono">
                    {currentVideoIndex + 1} / {MOCK_BOOKS.length}
                  </span>
                  <span className="text-pink-400 animate-pulse font-bold flex items-center space-x-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-pink-500"></span>
                    <span>LIVE PROMO</span>
                  </span>
                </div>

                {/* Middle: Simulated Video Playback Graphic */}
                <div className="z-20 flex-1 flex flex-col items-center justify-center space-y-4">
                  <div className="text-6xl animate-bounce drop-shadow-2xl">
                    {MOCK_BOOKS[currentVideoIndex].coverImg}
                  </div>
                  <div className="text-center px-4 max-w-xs">
                    <p className="text-xs text-amber-300 font-bold tracking-widest uppercase mb-1">【絶対に読んでほしい名セリフ】</p>
                    <p className="text-lg md:text-xl font-extrabold text-white leading-relaxed drop-shadow-md">
                      {MOCK_BOOKS[currentVideoIndex].phrase}
                    </p>
                  </div>
                  
                  {/* Soundwaves / Playing indicator animation */}
                  {isPlaying && (
                    <div className="flex items-end justify-center space-x-1 h-6">
                      <div className="w-1 bg-purple-400 animate-[bounce_0.8s_infinite] h-4"></div>
                      <div className="w-1 bg-pink-400 animate-[bounce_0.5s_infinite] h-6"></div>
                      <div className="w-1 bg-amber-400 animate-[bounce_0.7s_infinite] h-3"></div>
                      <div className="w-1 bg-purple-400 animate-[bounce_0.6s_infinite] h-5"></div>
                    </div>
                  )}
                </div>

                {/* Bottom Left: Title & Description / Bottom Right: Action buttons like TikTok */}
                <div className="z-20 flex justify-between items-end">
                  <div className="space-y-1.5 text-left max-w-[70%]">
                    <p className="font-black text-base text-white truncate">
                      @{MOCK_BOOKS[currentVideoIndex].author} 
                    </p>
                    <p className="text-xs text-slate-200 line-clamp-2">
                      {MOCK_BOOKS[currentVideoIndex].title} — {MOCK_BOOKS[currentVideoIndex].summary}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {MOCK_BOOKS[currentVideoIndex].tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-purple-900/80 text-purple-200 px-2 py-0.5 rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar actions inside Video container */}
                  <div className="flex flex-col items-center space-y-4 text-white">
                    {/* Like button */}
                    <button 
                      onClick={() => handleLike(MOCK_BOOKS[currentVideoIndex].id)} 
                      className="flex flex-col items-center group"
                    >
                      <div className={`p-2.5 rounded-full ${hasLiked[MOCK_BOOKS[currentVideoIndex].id] ? 'bg-pink-600' : 'bg-slate-900/80'} hover:scale-110 transition`}>
                        ❤️
                      </div>
                      <span className="text-[10px] text-slate-300 font-bold">{likes[MOCK_BOOKS[currentVideoIndex].id]}</span>
                    </button>

                    {/* Go to Book Button */}
                    <button 
                      onClick={() => setSelectedBook(MOCK_BOOKS[currentVideoIndex])}
                      className="flex flex-col items-center group"
                    >
                      <div className="p-2.5 rounded-full bg-slate-900/80 hover:bg-purple-600 transition hover:scale-110">
                        📖
                      </div>
                      <span className="text-[10px] text-slate-300 font-bold">読む</span>
                    </button>
                  </div>
                </div>

                {/* Feed Controls (Next/Prev) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 z-30 flex justify-between pointer-events-none">
                  <button 
                    disabled={currentVideoIndex === 0}
                    onClick={() => setCurrentVideoIndex(prev => prev - 1)}
                    className="w-8 h-8 rounded-full bg-slate-950/80 border border-slate-800 text-white flex items-center justify-center pointer-events-auto hover:bg-purple-600 disabled:opacity-30 disabled:pointer-events-none"
                  >
                    ◀
                  </button>
                  <button 
                    disabled={currentVideoIndex === MOCK_BOOKS.length - 1}
                    onClick={() => setCurrentVideoIndex(prev => prev + 1)}
                    className="w-8 h-8 rounded-full bg-slate-950/80 border border-slate-800 text-white flex items-center justify-center pointer-events-auto hover:bg-purple-600 disabled:opacity-30 disabled:pointer-events-none"
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>

            {/* ALL RECOMMENDATIONS GRID */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-black text-slate-200">✨ 君を待っている本棚</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_BOOKS.map((book) => (
                  <div 
                    key={book.id}
                    onClick={() => setSelectedBook(book)}
                    className="group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/40 rounded-2xl p-4 transition duration-300 cursor-pointer flex space-x-4 hover:shadow-lg hover:shadow-purple-500/5"
                  >
                    {/* Simulated Book Cover/Spine */}
                    <div className={`w-16 h-24 rounded-lg flex-shrink-0 flex items-center justify-center text-3xl shadow-md ${book.spineColor} group-hover:scale-105 transition`}>
                      {book.coverImg}
                    </div>
                    {/* Book Metadata */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                      <div>
                        <h4 className="font-bold text-white text-base truncate group-hover:text-purple-300 transition">
                          {book.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">著者: {book.author}</p>
                        <p className="text-xs text-slate-300 mt-2 line-clamp-2 italic">
                          "{book.phrase}"
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {book.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-[9px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* SEARCH TAB (AI-like Phrase & Mood Search) */}
        {activeTab === 'search' && (
          <div className="space-y-6 text-left">
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">🔍 コトバ・気分から逆引き検索</h2>
              <p className="text-sm text-slate-400">
                「今の悩み」や「自分の好きな1フレーズ」を入力、または人気のタグをクリックして、今の君にベストな1冊を呼び出そう！
              </p>
            </div>

            {/* INPUT SEARCH BOX */}
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">🔍</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedPhrase(''); // reset tag selection
                }}
                placeholder="例: 世界が消える, 涙, 復讐, エモい..." 
                className="w-full bg-slate-900 border-2 border-slate-800 focus:border-purple-500 rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 font-semibold focus:outline-none transition duration-300 shadow-inner"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* POPULAR TAGS / SUGGESTIVE CLUES */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">よく検索される気分・キーワード：</p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_PHRASES.map(phrase => {
                  const isSelected = selectedPhrase === phrase;
                  return (
                    <button
                      key={phrase}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedPhrase('');
                        } else {
                          setSelectedPhrase(phrase);
                          setSearchQuery(''); // Clear text search to prioritize preset
                        }
                      }}
                      className={`text-xs px-3.5 py-2 rounded-xl border font-bold transition duration-200 ${
                        isSelected 
                          ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/20' 
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {phrase}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SEARCH RESULTS */}
            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">
                マッチした本 ({searchResult.length}件)
              </h3>
              
              {searchResult.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {searchResult.map(book => (
                    <div 
                      key={book.id}
                      onClick={() => setSelectedBook(book)}
                      className="bg-slate-900/50 hover:bg-slate-900 border border-slate-800 rounded-2xl p-4 transition cursor-pointer flex space-x-4"
                    >
                      <div className={`w-16 h-24 rounded-lg flex-shrink-0 flex items-center justify-center text-3xl shadow-md ${book.spineColor}`}>
                        {book.coverImg}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-white text-base truncate">{book.title}</h4>
                          <p className="text-xs text-slate-400">著者: {book.author}</p>
                          <p className="text-xs text-slate-300 mt-2 line-clamp-2">
                            {book.summary}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {book.tags.map(tag => (
                            <span key={tag} className="text-[9px] bg-slate-800 text-purple-300 px-2 py-0.5 rounded-full font-semibold">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-900/20 rounded-2xl border border-dashed border-slate-800">
                  <span className="text-4xl block mb-2">🔍🤫</span>
                  <p className="text-sm text-slate-400 font-bold">おっと、一致する本がまだないみたい。</p>
                  <p className="text-xs text-slate-500 mt-1">別の言葉や、上のプリセットタグをタップしてみてね！</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* REWARDS TAB (Manga / LN Ticket Shop) */}
        {activeTab === 'rewards' && (
          <div className="space-y-6 text-left">
            
            <div className="bg-gradient-to-r from-amber-500/10 to-purple-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-black text-amber-300 text-lg flex items-center space-x-1.5">
                  <span>🎟️ 君の現在のチケット残高</span>
                </h3>
                <p className="text-xs text-slate-400">
                  試し読みタイマーを1回クリアするごとに、追加で 50 枚獲得できるよ！
                </p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-mono font-black text-amber-300">{tickets}</span>
                <span className="text-xs text-slate-400 ml-1">枚</span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">🎁 ご褒美チケット・ショップ</h2>
              <p className="text-sm text-slate-400">
                集めたチケットを使って、中高生に大人気のライトノベルや限定マンガの「続き」や「外伝」をアンロックして読もう！
              </p>
            </div>

            {/* REWARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rewardsList.map(reward => (
                <div 
                  key={reward.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4"
                >
                  <div className="flex space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center text-3xl border border-slate-700">
                      {reward.coverImg}
                    </div>
                    <div className="space-y-1 flex-1 min-w-0">
                      <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-purple-900 text-purple-200 rounded">
                        {reward.type}
                      </span>
                      <h4 className="font-bold text-white text-base truncate">{reward.title}</h4>
                      <p className="text-xs text-slate-400">
                        {reward.isUnlocked ? '🔓 アンロック済み！いつでも読めます' : `🔒 必要チケット: ${reward.cost}枚`}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      提供: 架空タイアップ出版社
                    </span>
                    {reward.isUnlocked ? (
                      <button
                        onClick={() => setReadingReward(reward)}
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 font-bold rounded-lg text-xs text-white transition"
                      >
                        今すぐ読む 📖
                      </button>
                    ) : (
                      <button
                        onClick={() => unlockReward(reward)}
                        className="px-4 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 font-bold rounded-lg text-xs text-slate-950 transition flex items-center space-x-1"
                      >
                        <span>アンロック</span>
                        <span>🎟️ {reward.cost}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* MY ROOM TAB */}
        {activeTab === 'myroom' && (
          <div className="space-y-6 text-left">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto flex items-center justify-center text-4xl shadow-lg shadow-purple-500/20">
                🧑‍🎓
              </div>
              <div>
                <h3 className="font-black text-xl text-white">ヨミィ・会員証 (中高生専用)</h3>
                <p className="text-xs text-slate-400 mt-1">会員ID: yomii-teen-2026-9912</p>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-3 gap-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div className="text-center">
                  <span className="text-xs text-slate-400 block">貯まったチケット</span>
                  <span className="text-lg font-mono font-bold text-amber-400">{tickets}枚</span>
                </div>
                <div className="text-center border-x border-slate-800">
                  <span className="text-xs text-slate-400 block">挑戦した試し読み</span>
                  <span className="text-lg font-bold text-purple-400">3冊</span>
                </div>
                <div className="text-center">
                  <span className="text-xs text-slate-400 block">獲得したバッジ</span>
                  <span className="text-lg font-bold text-pink-400">🥇 初陣</span>
                </div>
              </div>
            </div>

            {/* MY ACHIEVEMENTS / BADGES */}
            <div className="space-y-3">
              <h4 className="font-black text-slate-300">🏅 獲得したバッジ</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800 text-center space-y-1">
                  <span className="text-2xl block">🔥</span>
                  <span className="text-xs font-bold text-white block">最初の一歩</span>
                  <span className="text-[9px] text-slate-500">初回試し読み完了</span>
                </div>
                <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800 text-center space-y-1">
                  <span className="text-2xl block">🦉</span>
                  <span className="text-xs font-bold text-white block">夜の読書家</span>
                  <span className="text-[9px] text-slate-500">夜間タイマーを起動</span>
                </div>
                <div className="bg-slate-900/20 p-3 rounded-2xl border border-slate-800/40 text-center space-y-1 opacity-40">
                  <span className="text-2xl block">👑</span>
                  <span className="text-xs font-bold text-white block font-sans">読書マスター</span>
                  <span className="text-[9px] text-slate-500">累計10冊読破</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* BOTTOM NAVIGATION (Responsive/Mobile-First feel) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 py-2.5 px-6 flex justify-around items-center md:sticky md:bottom-auto">
        <button 
          onClick={() => { setActiveTab('home'); setSelectedBook(null); }}
          className={`flex flex-col items-center space-y-1 transition ${activeTab === 'home' ? 'text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">ホーム</span>
        </button>
        <button 
          onClick={() => { setActiveTab('search'); setSelectedBook(null); }}
          className={`flex flex-col items-center space-y-1 transition ${activeTab === 'search' ? 'text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <span className="text-xl">🔍</span>
          <span className="text-[10px] font-bold">本を探す</span>
        </button>
        <button 
          onClick={() => { setActiveTab('rewards'); setSelectedBook(null); }}
          className={`flex flex-col items-center space-y-1 transition ${activeTab === 'rewards' ? 'text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <span className="text-xl">🎁</span>
          <span className="text-[10px] font-bold">ご褒美ショップ</span>
        </button>
        <button 
          onClick={() => { setActiveTab('myroom'); setSelectedBook(null); }}
          className={`flex flex-col items-center space-y-1 transition ${activeTab === 'myroom' ? 'text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <span className="text-xl">🧑‍🎓</span>
          <span className="text-[10px] font-bold">マイ部屋</span>
        </button>
      </nav>

      {/* ==========================================
          BOOK DETAIL MODAL / SUBPAGE
          ========================================== */}
      {selectedBook && !isReading && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm overflow-y-auto p-4 flex items-center justify-center text-left">
          <div className="bg-slate-900 border border-slate-800 max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative">
            
            {/* Header cover simulation banner */}
            <div className={`h-36 ${selectedBook.spineColor} relative flex items-end p-6`}>
              <button 
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 bg-slate-950/60 hover:bg-slate-950 w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-black transition border border-white/10"
              >
                ✕
              </button>
              <div className="absolute -bottom-10 left-6 text-6xl p-3 bg-slate-800 rounded-2xl border-4 border-slate-900 shadow-md">
                {selectedBook.coverImg}
              </div>
            </div>

            <div className="pt-12 px-6 pb-6 space-y-6">
              
              {/* Title & Author */}
              <div className="space-y-1">
                <h3 className="text-2xl font-black text-white">{selectedBook.title}</h3>
                <p className="text-sm text-slate-400">著者: {selectedBook.author}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedBook.tags.map(tag => (
                    <span key={tag} className="text-xs bg-slate-800 text-purple-300 px-3 py-1 rounded-full font-semibold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core Phrase / Famous line */}
              <div className="bg-slate-950 p-4 rounded-2xl border-l-4 border-amber-500 italic text-amber-200 text-sm font-semibold">
                "{selectedBook.phrase}"
              </div>

              {/* Summary / Outline */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-300 text-sm">📖 あらすじ</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedBook.summary}
                </p>
              </div>

              {/* Table of contents tab mock */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-300 text-sm">📋 もくじ</h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                  {selectedBook.toc.map((chapter, i) => (
                    <div key={i} className="flex items-center space-x-1 bg-slate-950 p-2 rounded-lg">
                      <span className="text-purple-400">▪</span>
                      <span className="truncate">{chapter}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTIONS: Trial Reading Options */}
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0">
                  <div>
                    <h4 className="font-bold text-white text-sm">⏱️ 時間制限付き・試し読み</h4>
                    <p className="text-xs text-slate-400 mt-1">タイマー時間を選択して、集中読書を始めよう！</p>
                  </div>
                  <div className="flex space-x-2">
                    {[1, 3, 5].map((min) => (
                      <button
                        key={min}
                        onClick={() => setSelectedTimerOption(min)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
                          selectedTimerOption === min
                            ? 'bg-purple-600 text-white border-purple-500'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {min} 分
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => startTrialReading(selectedBook)}
                  className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 font-bold rounded-xl transition shadow-lg shadow-purple-500/10 flex items-center justify-center space-x-2 text-sm"
                >
                  <span>試し読みを開始する (チケット +50枚対象)</span>
                  <span>🚀</span>
                </button>
              </div>

              {/* NEXT STEP: Library Check, Bookstore, Amazon */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <h4 className="font-bold text-slate-300 text-xs uppercase tracking-widest">
                  💡 この本をリアルで手に入れる
                </h4>
                
                {/* School Library Checker Form */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-2">
                    <span className="text-xs font-bold text-slate-300">🏫 学校の図書室にあるか調べる</span>
                    <div className="flex flex-1 max-w-xs space-x-2">
                      <input 
                        type="text" 
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="学校名を入力 (例: 青葉中)" 
                        className="bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-lg px-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none flex-1"
                      />
                      <button
                        onClick={() => handleLibrarySearch(selectedBook)}
                        className="bg-purple-900/60 hover:bg-purple-900 text-purple-200 px-3 py-1 rounded-lg text-xs font-bold transition"
                      >
                        検索
                      </button>
                    </div>
                  </div>

                  {/* Library Result Display */}
                  {librarySearchResult && (
                    <div className={`p-3 rounded-xl text-xs font-bold flex items-center justify-between ${
                      librarySearchResult.status === 'success' 
                        ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-900/30' 
                        : 'bg-red-950/40 text-red-300 border border-red-900/30'
                    }`}>
                      {librarySearchResult.status === 'success' ? (
                        <>
                          <span>📍 {librarySearchResult.school}での蔵書状況:</span>
                          <span className="font-sans underline decoration-dotted">{librarySearchResult.location} - {librarySearchResult.statusText}</span>
                        </>
                      ) : (
                        <span>{librarySearchResult.message}</span>
                      )}
                    </div>
                  )}
                </div>

                {/* External Stores */}
                <div className="grid grid-cols-2 gap-2">
                  <a 
                    href="https://www.amazon.co.jp" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-3 rounded-xl text-center text-xs font-bold text-slate-300 hover:text-white transition flex items-center justify-center space-x-1.5"
                  >
                    <span>🛒 Amazonで購入</span>
                    <span>↗️</span>
                  </a>
                  <a 
                    href="https://honto.jp" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/40 p-3 rounded-xl text-center text-xs font-bold text-slate-300 hover:text-white transition flex items-center justify-center space-x-1.5"
                  >
                    <span>📍 本屋の在庫を確認</span>
                    <span>↗️</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TRIAL READING ROOM (With active Countdown Timer!)
          ========================================== */}
      {isReading && readingBook && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col text-left">
          
          {/* Reading Room Header */}
          <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xl">⏱️</span>
              <span className="text-sm font-bold text-slate-300 truncate max-w-[180px] md:max-w-xs">
                試し読み中: {readingBook.title}
              </span>
            </div>

            {/* LIVE COUNTDOWN TIMER */}
            <div className="flex items-center bg-purple-950 border border-purple-500/40 px-3.5 py-1.5 rounded-full shadow-inner animate-pulse">
              <span className="text-xs text-purple-300 font-bold mr-2">残り時間:</span>
              <span className="font-mono font-bold text-base text-purple-200">
                {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')}
              </span>
            </div>

            <button 
              onClick={closeReadingSession}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded-lg font-bold transition"
            >
              退出する ✕
            </button>
          </header>

          {/* Reading Room Body (Book Simulator) */}
          <div className="flex-1 overflow-y-auto px-4 py-8 flex flex-col items-center justify-center bg-amber-950/10">
            <div className="max-w-lg w-full bg-slate-900/90 border-2 border-amber-500/20 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 relative">
              
              {/* Progress Indicator */}
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>P. {currentPageIndex + 1} / {readingBook.pages.length}</span>
                <span>残り時間がゼロになるとミッションクリア！</span>
              </div>

              {/* Book Content (Sepia-ish style background with comfortable reading font) */}
              <div className="bg-slate-950 text-slate-200 text-base leading-relaxed p-6 rounded-2xl min-h-[220px] whitespace-pre-wrap font-serif select-none border border-slate-800">
                {readingBook.pages[currentPageIndex]}
              </div>

              {/* Pagination Controls */}
              <div className="flex justify-between items-center pt-2">
                <button
                  disabled={currentPageIndex === 0}
                  onClick={() => setCurrentPageIndex(prev => prev - 1)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none rounded-xl text-xs font-bold text-slate-300 transition"
                >
                  ◀ 前のページ
                </button>
                <div className="flex space-x-1.5">
                  {readingBook.pages.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`w-2 h-2 rounded-full transition-colors ${idx === currentPageIndex ? 'bg-purple-500' : 'bg-slate-800'}`}
                    />
                  ))}
                </div>
                {currentPageIndex < readingBook.pages.length - 1 ? (
                  <button
                    onClick={() => setCurrentPageIndex(prev => prev + 1)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-xl text-xs font-bold text-white transition"
                  >
                    次のページ ▶
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      // Simulating fast forward to finish trial early for interactive experience
                      setTimerSeconds(0);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1"
                  >
                    <span>読破完了！</span>
                    <span>🏁</span>
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Quick Notice Banner */}
          <footer className="bg-slate-900 border-t border-slate-800 p-3 text-center text-xs text-slate-400">
            💡 <span className="font-bold text-slate-300">裏ワザ：</span>次のページをすべて読み進めるか、上のタイマーが0秒になると自動で 🎟️ 50チケット をゲット！
          </footer>

        </div>
      )}

      {/* ==========================================
          MISSION COMPLETED / REWARD POPUP
          ========================================== */}
      {showRewardModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/30 max-w-md w-full rounded-3xl p-6 text-center space-y-6 shadow-2xl relative">
            <div className="text-6xl animate-bounce">🎟️✨🎉</div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-amber-300">ミッションクリア！</h3>
              <p className="text-sm text-slate-300">
                おめでとう！集中試し読みタイムをやりきったね！
              </p>
              <p className="text-xl font-bold font-mono text-white pt-2">
                ご褒美チケット: <span className="text-amber-400">+50 枚</span> をプレゼント！
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left text-xs text-slate-400">
              💡 貯まったチケットは、下のナビから「ご褒美ショップ」を開いて、人気のマンガやラノベの続きをアンロックするのに使えるよ！
            </div>

            <button
              onClick={() => {
                setShowRewardModal(false);
                setIsReading(false);
                setReadingBook(null);
                setActiveTab('rewards'); // Redirect directly to show unlocked rewards list
              }}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-950 font-black rounded-xl transition"
            >
              ショップへチケットを使いにいく 🚀
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          MANGA / REWARD READER POPUP
          ========================================== */}
      {readingReward && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col text-left">
          
          <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🔓📖</span>
              <span className="font-bold text-white truncate max-w-[200px] md:max-w-xs">
                特典コンテンツ: {readingReward.title}
              </span>
            </div>
            <button 
              onClick={() => setReadingReward(null)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded-lg font-bold transition"
            >
              閉じる ✕
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-8 flex flex-col items-center justify-start bg-slate-950 space-y-6">
            <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
              
              {readingReward.content.map((paragraph, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-xl text-sm leading-relaxed ${
                    paragraph.startsWith('📖') 
                      ? 'bg-purple-950/20 text-purple-200 border-l-4 border-purple-500 font-bold' 
                      : 'bg-slate-950 text-slate-300'
                  }`}
                >
                  {paragraph}
                </div>
              ))}

              <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/20 p-4 rounded-2xl text-center space-y-2">
                <p className="text-xs text-slate-300 font-bold">🎉 特典のごちそうは楽しめたかな？</p>
                <p className="text-[10px] text-slate-400">
                  また他の本を「試し読み」してチケットを貯めれば、いつでも続きや、他の人気作品をアンロックできるよ！
                </p>
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
}