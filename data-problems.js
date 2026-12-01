// ============================================================================
// 微分積分III（第4章 微分方程式）完全対策データセット
// 課題No.1〜No.5・令和3年度後期中間試験・予想模試・公式・瞬間部分積分
// ============================================================================

window.CALC3_DATA = {
  units: [
    {
      id: "u1",
      code: "1.1",
      title: "微分方程式の意味",
      subtitle: "任意定数の消去・現象の立式",
      source: "課題 No.1",
      color: "#2563eb",
      keyPoints: [
        "与えられた関数から微分方程式を作るには、微分して「任意定数 C を消去する」。",
        "変化率（上昇・下降する割合）は dx/dt で表す。",
        "温度上昇なら dx/dt = k(T_room - x)、温度下降なら dx/dt = -k(x - T_room)（k > 0）。"
      ]
    },
    {
      id: "u2",
      code: "1.2",
      title: "微分方程式の解",
      subtitle: "一般解・特殊解・特異解と初期条件",
      source: "課題 No.2",
      color: "#7c3aed",
      keyPoints: [
        "一般解：1階微分方程式で1個の任意定数を含む解。",
        "特殊解：一般解の任意定数に初期条件・境界条件から特別な値を代入した解。",
        "特異解：一般解の任意定数にどんな値を代入しても得られない解（非線形に多い）。"
      ]
    },
    {
      id: "u3",
      code: "1.3",
      title: "変数分離形",
      subtitle: "dx/dt = f(t)g(x)・対数と絶対値",
      source: "課題 No.3",
      color: "#059669",
      keyPoints: [
        "右辺を t だけの式 f(t) と x だけの式 g(x) の積に分解できるか確認する。",
        "対数の定義 a^b = M ⇔ b = log_a M と絶対値 |a| = b ⇔ a = ±b を使う。",
        "最後に ±e^C = A とおいて任意定数をスッキリ書く（この1行を明記する）。"
      ]
    },
    {
      id: "u4",
      code: "1.4",
      title: "1階線形（定数変化法）",
      subtitle: "dx/dt + P(t)x = q(t) の4ステップ解法",
      source: "課題 No.4",
      color: "#d97706",
      keyPoints: [
        "① まず斉次形 dx/dt + P(t)x = 0 を変数分離で解き x = A·φ(t) を得る。",
        "② 任意定数 A を関数 A(t) に変えて x = A(t)φ(t) とおき、積の微分をして元の式に代入する。",
        "③ A(t) の項が必ず打ち消し合って消える（残る場合は計算ミス）。残った A'(t) を積分する。",
        "④ 求めた A(t) を x = A(t)φ(t) に戻して一般解。初期条件があれば代入して特殊解。"
      ]
    },
    {
      id: "u5",
      code: "1.5",
      title: "同次形",
      subtitle: "dx/dt = f(x/t) と u = x/t の置換",
      source: "課題 No.5",
      color: "#dc2626",
      keyPoints: [
        "右辺が x/t だけの関数 f(x/t) で表せるとき同次形。",
        "u = x/t とおくと x = ut より dx/dt = (du/dt)t + u（ここは必ず書いてから代入）。",
        "代入すると必ず u と t の変数分離形になる。解いた後、最後に u = x/t を戻す。"
      ]
    },
    {
      id: "u6",
      code: "復習",
      title: "微積の必須計算",
      subtitle: "瞬間部分積分・置換積分・微分・対数",
      source: "課題 No.1〜3 復習",
      color: "#0891b2",
      keyPoints: [
        "∫ f'(t)/f(t) dt = log|f(t)| + C は変数分離・線形・同次すべてで頻出。",
        "∫ tan t dt = -log|cos t| + C、∫ cot t dt = log|sin t| + C。",
        "部分積分は鈴木先生流「+, - 交互 & ↓, ↑ 表」で符号ミスを防ぐ。"
      ]
    }
  ],

  // ==========================================================================
  // 1. 型判別スピード道場（過去問 大問1 完全対策 + 類題16問）
  // 選択肢: "separable" (変数分離形), "homogeneous" (同次形), "neither" (どちらでもない)
  // ※ 過去問大問1の設問形式「変数分離形か同次形かどちらでもないのか答えよ」に完全準拠
  // ==========================================================================
  classificationDrills: [
    {
      id: "cls-1",
      tag: "令和3年度 過去問 1(1)",
      isPastExam: true,
      latex: "\\frac{dx}{dt} = \\frac{x}{t} - \\frac{t}{x}",
      answer: "homogeneous",
      reason: "右辺は $\\frac{x}{t} - \\frac{1}{x/t}$ となり、$\\frac{x}{t}$ だけの式で表せるので「同次形」。$f(t)g(x)$ の積には分離できない。",
      transformLatex: "\\frac{x}{t} - \\frac{t}{x} = u - \\frac{1}{u} \\quad \\left(u = \\frac{x}{t}\\right)"
    },
    {
      id: "cls-2",
      tag: "令和3年度 過去問 1(2)",
      isPastExam: true,
      latex: "\\frac{dx}{dt} = 4x + \\frac{x}{t}",
      answer: "separable",
      reason: "右辺を共通因数 $x$ でくくると $x\\left(4 + \\frac{1}{t}\\right)$ となり、$f(t) = 4 + \\frac{1}{t},\\ g(x) = x$ の積に分かれるので「変数分離形」。",
      transformLatex: "4x + \\frac{x}{t} = \\left(4 + \\frac{1}{t}\\right) \\cdot x"
    },
    {
      id: "cls-3",
      tag: "令和3年度 過去問 1(3) （注意）",
      isPastExam: true,
      latex: "\\frac{dx}{dt} = \\frac{4}{t} + \\frac{x}{t}",
      answer: "separable",
      reason: "足し算に見えても $\\frac{1}{t}$ でくくると $\\frac{1}{t}(4 + x)$ となる。$f(t) = \\frac{1}{t},\\ g(x) = x + 4$ なので「変数分離形」。$\\frac{4}{t}$ は $\\frac{x}{t}$ の関数にできないため同次形ではない。",
      transformLatex: "\\frac{4}{t} + \\frac{x}{t} = \\frac{1}{t} \\cdot (x + 4)"
    },
    {
      id: "cls-4",
      tag: "課題No.3 問5(1)",
      latex: "\\frac{dx}{dt} = 3t^2 x",
      answer: "separable",
      reason: "$f(t) = 3t^2,\\ g(x) = x$ の積そのものなので「変数分離形」。",
      transformLatex: "f(t) = 3t^2,\\quad g(x) = x"
    },
    {
      id: "cls-5",
      tag: "課題No.3 問6(2)",
      latex: "\\frac{dx}{dt} = e^{t - x}",
      answer: "separable",
      reason: "指数法則により $e^{t-x} = e^t \\cdot e^{-x}$ と積に分けられるので「変数分離形」。",
      transformLatex: "e^{t - x} = e^t \\cdot e^{-x}"
    },
    {
      id: "cls-6",
      tag: "課題No.4 問7(2)",
      latex: "\\frac{dx}{dt} = x + e^t",
      answer: "neither",
      reason: "$t$ と $x$ の積に分離できず、$\\frac{x}{t}$ だけの式にもならないので「どちらでもない」（1階線形非斉次形なので定数変化法で解く）。",
      transformLatex: "\\frac{dx}{dt} - x = e^t \\quad (\\text{1階線形・定数変化法})"
    },
    {
      id: "cls-7",
      tag: "課題No.5 問9(2)",
      latex: "\\frac{dx}{dt} = \\frac{3x^2 - t^2}{2tx}",
      answer: "homogeneous",
      reason: "分母・分子のすべての項が2次（同次）である。分母分子を $t^2$ で割ると $\\frac{3(x/t)^2 - 1}{2(x/t)}$ となるので「同次形」。",
      transformLatex: "\\frac{3(x/t)^2 - 1}{2(x/t)} = \\frac{3u^2 - 1}{2u}"
    },
    {
      id: "cls-8",
      tag: "課題No.5 問10(1)",
      latex: "\\frac{dx}{dt} = \\frac{x}{t} + e^{-\\frac{x}{t}}",
      answer: "homogeneous",
      reason: "右辺は $u + e^{-u}$（$u = x/t$）と $\\frac{x}{t}$ だけで表せるので「同次形」。",
      transformLatex: "\\frac{x}{t} + e^{-x/t} = u + e^{-u}"
    },
    {
      id: "cls-9",
      tag: "ひっかけ類題",
      latex: "\\frac{dx}{dt} = \\frac{x + t^2}{t}",
      answer: "neither",
      reason: "$\\frac{x}{t} + t$ となり、余分な $t$ が残るため同次形ではない。積にも分離できないので「どちらでもない」（1階線形 $\\frac{dx}{dt} - \\frac{x}{t} = t$ として解く）。",
      transformLatex: "\\frac{x + t^2}{t} = \\frac{x}{t} + t \\quad (\\text{次数が揃っていない})"
    },
    {
      id: "cls-10",
      tag: "課題No.5 練問1-A",
      latex: "\\frac{dx}{dt} = \\frac{t - x}{t}",
      answer: "homogeneous",
      reason: "$\\frac{t - x}{t} = 1 - \\frac{x}{t}$ となり $\\frac{x}{t}$ だけの式なので「同次形」（※1階線形としても解けるが、同次形である）。",
      transformLatex: "\\frac{t - x}{t} = 1 - \\frac{x}{t} = 1 - u"
    },
    {
      id: "cls-11",
      tag: "課題No.3 問5(3)",
      latex: "\\frac{dx}{dt} = \\frac{2tx}{t^2 + 1}",
      answer: "separable",
      reason: "$f(t) = \\frac{2t}{t^2+1},\\ g(x) = x$ に分離できるので「変数分離形」。",
      transformLatex: "\\frac{2tx}{t^2+1} = \\frac{2t}{t^2+1} \\cdot x"
    },
    {
      id: "cls-12",
      tag: "課題No.4 問7(1) 変形",
      latex: "\\frac{dx}{dt} = 2t - 2tx",
      answer: "separable",
      reason: "一見1階線形だが、2t でくくると 2t(1 - x) となるため、「変数分離形」でも一発で解ける。",
      transformLatex: "2t - 2tx = 2t \\cdot (1 - x)"
    },
    {
      id: "cls-13",
      tag: "過去問 大問4 型",
      latex: "\\frac{dx}{dt} = \\frac{4x^2 - t^2}{xt} - 3\\frac{x}{t}",
      answer: "homogeneous",
      reason: "各項を $t^2$ で割ると $\\frac{4u^2 - 1}{u} - 3u = u - \\frac{1}{u}$ とすべて $u = \\frac{x}{t}$ の式になるため「同次形」。",
      transformLatex: "\\frac{4u^2 - 1}{u} - 3u = u - \\frac{1}{u}"
    },
    {
      id: "cls-14",
      tag: "ひっかけ類題",
      latex: "\\frac{dx}{dt} = x + t",
      answer: "neither",
      reason: "$x$ と $t$ の和は $f(t)g(x)$ にも $f(x/t)$ にもできないため「どちらでもない」（1階線形 $\\frac{dx}{dt} - x = t$ として定数変化法で解く）。",
      transformLatex: "\\frac{dx}{dt} - x = t \\quad (\\text{1階線形・非斉次})"
    },
    {
      id: "cls-15",
      tag: "課題No.3 問5(4)",
      latex: "\\frac{dx}{dt} = \\left(\\frac{x}{\\cos t}\\right)^2",
      answer: "separable",
      reason: "$\\frac{1}{\\cos^2 t} \\cdot x^2$ と $t$ の式と $x$ の式の積に分かれるので「変数分離形」。",
      transformLatex: "\\left(\\frac{x}{\\cos t}\\right)^2 = \\frac{1}{\\cos^2 t} \\cdot x^2"
    },
    {
      id: "cls-16",
      tag: "過去問 大問3 変形",
      latex: "\\frac{dx}{dt} = x \\cot t + t \\sin^2 t",
      answer: "neither",
      reason: "$x$ を含む項と $t$ だけの項の和でくくれず、$\\frac{x}{t}$ の式にもならないため「どちらでもない」（1階線形微分方程式・定数変化法）。",
      transformLatex: "\\frac{dx}{dt} - x\\cot t = t\\sin^2 t \\quad (\\text{1階線形})"
    }
  ],

  // ==========================================================================
  // 2. 単元別ステップ解法トレーナー（課題No.1〜No.5の重要問題を完全網羅）
  // 各問題は「ステップ選択（途中式の流れ）」＋「鈴木先生流 満点記述見本」＋「減点注意ポイント」で構成
  // ==========================================================================
  stepProblems: [
    // --- Unit 1: 1.1 微分方程式の意味 ---
    {
      id: "sp-1-1",
      unitId: "u1",
      source: "課題No.1 問題3(1) [p.101 問2]",
      title: "任意定数 C の消去（2次関数）",
      prompt: "次の関数から任意定数 C（C ≠ 0）を消去して、満たす微分方程式を求めよ。",
      problemLatex: "x = C t^2 \\quad (C \\neq 0)",
      deductionTrap: "C が式の中に残ったまま終わらないこと。元の式から C = x/t² を導いて代入する途中式を書く。",
      steps: [
        {
          question: "Step 1：まず両辺を t で微分するとどうなる？",
          options: [
            { latex: "\\frac{dx}{dt} = 2Ct", correct: true, feedback: "正解。t² を微分して 2t、定数 C はそのまま残ります。" },
            { latex: "\\frac{dx}{dt} = Ct", correct: false, feedback: "t² の微分は 2t です。係数 2 を落とさないように。" },
            { latex: "\\frac{dx}{dt} = 2t", correct: false, feedback: "任意定数 C も係数として掛かっています。" }
          ]
        },
        {
          question: "Step 2：元の式 x = Ct² から C を消去すると？",
          options: [
            { latex: "\\frac{dx}{dt} = \\frac{2x}{t}", correct: true, feedback: "正解。C = x/t² を代入すると 2(x/t²)t = 2x/t になります。" },
            { latex: "\\frac{dx}{dt} = 2xt", correct: false, feedback: "C = x/t² を代入すると t が分母に1つ残ります。" },
            { latex: "\\frac{dx}{dt} = \\frac{x}{2t}", correct: false, feedback: "2 は分子に残ります。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "両辺を t で微分すると", latex: "\\frac{dx}{dt} = 2Ct" },
        { text: "元の式 $x = Ct^2$ より $C = \\frac{x}{t^2}$ なので、これを代入して", latex: "\\frac{dx}{dt} = 2 \\cdot \\frac{x}{t^2} \\cdot t = \\frac{2x}{t}" },
        { text: "よって求める微分方程式は", latex: "\\frac{dx}{dt} = \\frac{2x}{t}" }
      ]
    },
    {
      id: "sp-1-2",
      unitId: "u1",
      source: "課題No.1 問題3(2) [p.101 問2]",
      title: "任意定数 C の消去（反比例）",
      prompt: "次の関数から任意定数 C を消去して、満たす微分方程式を求めよ。",
      problemLatex: "x = \\frac{C}{t}",
      deductionTrap: "1/t = t⁻¹ として微分し、符号マイナスを落とさないこと。",
      steps: [
        {
          question: "Step 1：x = Ct⁻¹ を t で微分すると？",
          options: [
            { latex: "\\frac{dx}{dt} = -Ct^{-2}", correct: true, feedback: "正解。冪の微分公式 (t⁻¹)' = -t⁻² を使います。" },
            { latex: "\\frac{dx}{dt} = Ct^{-2}", correct: false, feedback: "指数 -1 が前に降りるのでマイナスがつきます。" },
            { latex: "\\frac{dx}{dt} = -\\frac{C}{t}", correct: false, feedback: "指数が1減って -2 乗になります。" }
          ]
        },
        {
          question: "Step 2：元の式より C = xt を代入して整理すると？",
          options: [
            { latex: "\\frac{dx}{dt} = -\\frac{x}{t}", correct: true, feedback: "正解。-xt · t⁻² = -x/t となります。" },
            { latex: "\\frac{dx}{dt} = -\\frac{x}{t^2}", correct: false, feedback: "C = xt の t と分母の t² が約分されます。" },
            { latex: "\\frac{dx}{dt} = \\frac{x}{t}", correct: false, feedback: "マイナス符号を忘れずに。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$x = Ct^{-1}$ として両辺を $t$ で微分すると", latex: "\\frac{dx}{dt} = -Ct^{-2}" },
        { text: "元の式より C = xt なので、これを代入して", latex: "\\frac{dx}{dt} = -xt \\cdot t^{-2} = -\\frac{x}{t}" },
        { text: "よって", latex: "\\frac{dx}{dt} = -\\frac{x}{t}" }
      ]
    },
    {
      id: "sp-1-3",
      unitId: "u1",
      source: "課題No.1 問題1 [p.101 問1]",
      title: "温度上昇モデルの立式",
      prompt: "室温 20° の部屋に冷たい物体を置いたとき、時刻 t の物体温度 x(t) の上昇する割合は、物体と室温との差に比例する（比例定数 k > 0）。微分方程式を立てよ。",
      problemLatex: "\\text{室温 } 20^\\circ,\\quad x(t) < 20,\\quad k > 0",
      deductionTrap: "「上昇する割合」なので dx/dt > 0 となる符号を選ぶこと。（x < 20 なので 20 - x > 0）",
      steps: [
        {
          question: "Step 1：「物体の温度の上昇する割合」を表す記号は？",
          options: [
            { latex: "\\frac{dx}{dt}", correct: true, feedback: "正解。時刻 t に対する温度 x の変化率です。" },
            { latex: "\\frac{dt}{dx}", correct: false, feedback: "時間 t で微分するので dx/dt です。" },
            { latex: "x(t) - 20", correct: false, feedback: "それは温度差そのもので、変化率ではありません。" }
          ]
        },
        {
          question: "Step 2：k > 0 かつ温度が上昇（dx/dt > 0）するときの正しい式は？",
          options: [
            { latex: "\\frac{dx}{dt} = k(20 - x)", correct: true, feedback: "正解。x < 20 なので 20 - x > 0 となり、dx/dt > 0（上昇）と一致します。-k(x - 20) でも同じです。" },
            { latex: "\\frac{dx}{dt} = k(x - 20)", correct: false, feedback: "x < 20 なので右辺が負（温度がさらに下がる）になってしまいます。" },
            { latex: "\\frac{dx}{dt} = -k(20 - x)", correct: false, feedback: "右辺が負になってしまい、上昇に反します。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "時刻 $t$ における物体の温度を $x(t)$ とすると、温度の上昇する割合は $\\frac{dx}{dt}$ である。", latex: "" },
        { text: "これが物体と室温との差 (20 - x) に比例する（比例定数 k > 0）ので", latex: "\\frac{dx}{dt} = k(20 - x) \\quad (= -k(x - 20))" }
      ]
    },

    // --- Unit 2: 1.2 微分方程式の解 ---
    {
      id: "sp-2-1",
      unitId: "u2",
      source: "課題No.2 問題4 [p.103 問4]",
      title: "解の検証と初期条件（特殊解）",
      prompt: "x = (t + C)eᵗ が満たす微分方程式を求め、さらに「t = 1 のとき x = 2」を満たす特殊解を求めよ。",
      problemLatex: "x = (t + C)e^t,\\quad t = 1 \\text{ のとき } x = 2",
      deductionTrap: "積の微分公式を丁寧に書き、初期条件を代入する式を省略しないこと。",
      steps: [
        {
          question: "Step 1：x = (t + C)eᵗ を積の微分公式で微分し、C を消去すると？",
          options: [
            { latex: "\\frac{dx}{dt} = e^t + x", correct: true, feedback: "正解。dx/dt = 1·eᵗ + (t+C)eᵗ = eᵗ + x となります。" },
            { latex: "\\frac{dx}{dt} = e^t", correct: false, feedback: "積の微分 (fg)' = f'g + fg' の第2項を忘れています。" },
            { latex: "\\frac{dx}{dt} = x", correct: false, feedback: "(t+C)' = 1 なので第1項 eᵗ が残ります。" }
          ]
        },
        {
          question: "Step 2：初期条件 t = 1, x = 2 を x = (t + C)eᵗ に代入して C を求めると？",
          options: [
            { latex: "C = \\frac{2}{e} - 1", correct: true, feedback: "正解。2 = (1 + C)e より 2/e = 1 + C なので C = 2/e - 1 です。" },
            { latex: "C = 2e - 1", correct: false, feedback: "e を掛けるのではなく、両辺を e で割ります。" },
            { latex: "C = 1", correct: false, feedback: "e¹ = e なので 1 ではありません（t=0 のときと混同注意）。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$x = (t+C)e^t$ を微分すると", latex: "\\frac{dx}{dt} = (t+C)'e^t + (t+C)(e^t)' = e^t + (t+C)e^t = e^t + x" },
        { text: "次に「t = 1 のとき x = 2」を代入すると", latex: "2 = (1 + C)e \\implies \\frac{2}{e} = 1 + C \\implies C = \\frac{2}{e} - 1" },
        { text: "よって求める特殊解は", latex: "x = \\left(t + \\frac{2}{e} - 1\\right)e^t" }
      ]
    },
    {
      id: "sp-2-2",
      unitId: "u2",
      source: "課題No.2 問題2・3 [p.102 問3 & 独自2]",
      title: "解の3分類と冷却モデルの特殊解",
      prompt: "dx/dt = -k(x - 15) の一般解 x = (C - 15)e^(-kt) + 15 に初期条件「t = 0 のとき x = 50」を適用し、さらに特異解の意味を確認せよ。",
      problemLatex: "x = (C - 15)e^{-kt} + 15 \\quad (t = 0 \\text{ のとき } x = 50)",
      deductionTrap: "e⁰ = 1 を明記し、C = 50 を求めたあと (50 - 15) = 35 まで計算しきること。",
      steps: [
        {
          question: "Step 1：初期条件 t = 0, x = 50 を代入して得られる特殊解は？",
          options: [
            { latex: "x = 35e^{-kt} + 15", correct: true, feedback: "正解。50 = (C - 15)·1 + 15 ⇒ C = 50 より x = (50 - 15)e^(-kt) + 15 = 35e^(-kt) + 15。" },
            { latex: "x = 50e^{-kt} + 15", correct: false, feedback: "C = 50 ですが、係数は (C - 15) = 35 です。" },
            { latex: "x = 35e^{-kt}", correct: false, feedback: "室温の +15 を落とさないように。" }
          ]
        },
        {
          question: "Step 2：一般解の任意定数にどんな値を代入しても得られない解を何と呼ぶ？",
          options: [
            { latex: "\\text{特異解}", correct: true, feedback: "正解。非線形微分方程式に多く現れ、一般解がすべての解を表すとは限らない重要概念です。" },
            { latex: "\\text{特殊解}", correct: false, feedback: "特殊解は、一般解の任意定数に特別な値を代入して得る解です。" },
            { latex: "\\text{斉次解}", correct: false, feedback: "斉次解は q(t) = 0 とした斉次形の解です。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "「t = 0 のとき x = 50」を一般解に代入すると", latex: "50 = (C - 15)e^0 + 15 \\implies 35 = C - 15 \\implies C = 50" },
        { text: "よって特殊解は", latex: "x = (50 - 15)e^{-kt} + 15 = 35e^{-kt} + 15" },
        { text: "また、一般解の任意定数にどんな値を代入しても得られない解を「特異解」という。", latex: "" }
      ]
    },

    // --- Unit 3: 1.3 変数分離形 ---
    {
      id: "sp-3-1",
      unitId: "u3",
      source: "課題No.3 問題5(3) [p.105 問5]",
      title: "変数分離形（対数同士の整理）",
      prompt: "次の変数分離形微分方程式の一般解を求めよ。",
      problemLatex: "\\frac{dx}{dt} = \\frac{2tx}{t^2 + 1}",
      deductionTrap: "右辺に log が現れたら左辺にまとめて log|x/(t²+1)| = C とし、A = ±e^C と置く流れを丁寧に書くこと。",
      steps: [
        {
          question: "Step 1：変数を分離して両辺を積分するとどうなる？",
          options: [
            { latex: "\\log|x| = \\log|t^2 + 1| + C", correct: true, feedback: "正解。分子 2t が分母 t²+1 の微分になっているので ∫ f'/f dt = log|f| が使えます。" },
            { latex: "\\log|x| = 2\\log|t^2 + 1| + C", correct: false, feedback: "(t²+1)' = 2t なので 2 は微分の中に吸収されます。" },
            { latex: "x = \\log|t^2 + 1| + C", correct: false, feedback: "左辺は ∫ (1/x) dx = log|x| です。" }
          ]
        },
        {
          question: "Step 2：log をまとめて絶対値を外し、x = の形にすると？",
          options: [
            { latex: "x = A(t^2 + 1) \\quad (A = \\pm e^C)", correct: true, feedback: "正解。log|x/(t²+1)| = C ⇒ |x/(t²+1)| = e^C ⇒ x/(t²+1) = ±e^C = A より x = A(t²+1) です。" },
            { latex: "x = (t^2 + 1) + C", correct: false, feedback: "定数 C は log の外なので、指数化すると乗数 e^C になります。" },
            { latex: "x = \\frac{A}{t^2 + 1}", correct: false, feedback: "log|x| - log|t²+1| = log|x/(t²+1)| なので t²+1 は掛け算で移項します。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$f(t) = \\frac{2t}{t^2+1},\\ g(x) = x$ の変数分離形。変数を分離して積分すると", latex: "\\int \\frac{1}{x}\\,dx = \\int \\frac{2t}{t^2+1}\\,dt" },
        { text: "分子が分母の微分になっているので", latex: "\\log|x| = \\log|t^2+1| + C" },
        { text: "対数を左辺にまとめると", latex: "\\log|x| - \\log|t^2+1| = C \\implies \\log\\left|\\frac{x}{t^2+1}\\right| = C" },
        { text: "対数の定義と絶対値の外し方より", latex: "\\left|\\frac{x}{t^2+1}\\right| = e^C \\implies \\frac{x}{t^2+1} = \\pm e^C" },
        { text: "ここで $\\pm e^C = A$ とおくと", latex: "x = A(t^2 + 1)" }
      ]
    },
    {
      id: "sp-3-2",
      unitId: "u3",
      source: "課題No.3 問題5(4) [p.105 問5]",
      title: "変数分離形（1/x² と 1/cos²t）",
      prompt: "次の変数分離形微分方程式の一般解を求めよ。",
      problemLatex: "\\frac{dx}{dt} = \\left(\\frac{x}{\\cos t}\\right)^2",
      deductionTrap: "∫ (1/x²) dx = -1/x のマイナス符号を落とさないこと。log|x²| と誤解しないこと。",
      steps: [
        {
          question: "Step 1：変数を分離して ∫ (1/x²) dx = ∫ (1/cos²t) dt を計算すると？",
          options: [
            { latex: "-\\frac{1}{x} = \\tan t + C", correct: true, feedback: "正解。x⁻² の積分は -x⁻¹ = -1/x、1/cos²t の積分は tan t です。" },
            { latex: "\\log|x^2| = \\tan t + C", correct: false, feedback: "1/x の積分だけが log|x| です。1/x² = x⁻² は冪の積分を使います。" },
            { latex: "\\frac{1}{x} = \\tan t + C", correct: false, feedback: "∫ x⁻² dx = -x⁻¹ なのでマイナスが必要です。" }
          ]
        },
        {
          question: "Step 2：x について解くと？",
          options: [
            { latex: "x = \\frac{-1}{\\tan t + C}", correct: true, feedback: "正解。両辺の逆数をとって整理します。" },
            { latex: "x = -\\frac{1}{\\tan t} + C", correct: false, feedback: "分母全体 (tan t + C) の逆数にする必要があります。" },
            { latex: "x = -\\tan t - C", correct: false, feedback: "1/x なので逆数をとる必要があります。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$f(t) = \\frac{1}{\\cos^2 t},\\ g(x) = x^2$ の変数分離形。変数を分離して積分すると", latex: "\\int \\frac{1}{x^2}\\,dx = \\int \\frac{1}{\\cos^2 t}\\,dt" },
        { text: "両辺を積分すると", latex: "-x^{-1} = \\tan t + C \\implies -\\frac{1}{x} = \\tan t + C" },
        { text: "逆数をとって整理すると", latex: "x = \\frac{-1}{\\tan t + C}" }
      ]
    },
    {
      id: "sp-3-3",
      unitId: "u3",
      source: "課題No.3 問題6(2) [p.105 問6]",
      title: "変数分離形（指数法則＋初期条件）",
      prompt: "次の初期値問題の特殊解を求めよ。",
      problemLatex: "\\frac{dx}{dt} = e^{t - x} \\quad (t = 0 \\text{ のとき } x = 0)",
      deductionTrap: "e^(t-x) = e^t / e^x に変形する1行を明記すること。",
      steps: [
        {
          question: "Step 1：指数法則で変数分離するとどの式になる？",
          options: [
            { latex: "\\int e^x\\,dx = \\int e^t\\,dt", correct: true, feedback: "正解。e^(t-x) = e^t / e^x なので両辺に e^x を掛けて分離します。" },
            { latex: "\\int e^{-x}\\,dx = \\int e^t\\,dt", correct: false, feedback: "e⁻ˣ を左辺に移項すると逆数の eˣ になります。" },
            { latex: "\\int x\\,dx = \\int t\\,dt", correct: false, feedback: "指数関数 e がついています。" }
          ]
        },
        {
          question: "Step 2：積分して初期条件 (t=0, x=0) を代入し、特殊解を求めると？",
          options: [
            { latex: "x = t", correct: true, feedback: "正解。eˣ = eᵗ + C に代入すると 1 = 1 + C ⇒ C = 0、よって eˣ = eᵗ ⇒ x = t。" },
            { latex: "x = t + 1", correct: false, feedback: "e⁰ = 1 なので 1 = 1 + C から C = 0 になります。" },
            { latex: "x = \\log(e^t + 1)", correct: false, feedback: "C = 0 になるので +1 は消えます。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$e^{t-x} = e^t e^{-x} = \\frac{e^t}{e^x}$ より、$f(t) = e^t,\\ g(x) = e^{-x}$ の変数分離形。", latex: "\\int e^x\\,dx = \\int e^t\\,dt \\implies e^x = e^t + C" },
        { text: "ここで初期条件 $t = 0,\\ x = 0$ を代入すると", latex: "e^0 = e^0 + C \\implies 1 = 1 + C \\implies C = 0" },
        { text: "よって $e^x = e^t$ となり、特殊解は", latex: "x = t" }
      ]
    },
    {
      id: "sp-3-4",
      unitId: "u3",
      source: "課題No.3 問題6(1)・独自4 [p.105 問6]",
      title: "変数分離形（log|xt|=C と log_a 1 = 0 の説明）",
      prompt: "次の初期値問題を解き、さらに log_a 1 = 0 であることを対数の定義から説明できるように確認せよ。",
      problemLatex: "\\frac{dx}{dt} = -\\frac{x}{t} \\quad (t = 1 \\text{ のとき } x = 2)",
      deductionTrap: "log|x| = -log|t| + C を左辺に集めて log|xt| = C とまとめ、xt = ±e^C = A の手順を書くこと。",
      steps: [
        {
          question: "Step 1：変数分離して積分し、対数を左辺にまとめて整理すると？",
          options: [
            { latex: "xt = A \\quad (A = \\pm e^C)", correct: true, feedback: "正解。log|x| + log|t| = C ⇒ log|xt| = C ⇒ |xt| = e^C ⇒ xt = ±e^C = A。" },
            { latex: "\\frac{x}{t} = A \\quad (A = \\pm e^C)", correct: false, feedback: "右辺は -log|t| なので左辺に移項すると +log|t|（掛け算 log|xt|）になります。" },
            { latex: "x = -t + C", correct: false, feedback: "∫(1/x)dx = log|x|、-∫(1/t)dt = -log|t| です。" }
          ]
        },
        {
          question: "Step 2：初期条件 t = 1, x = 2 を代入して特殊解を求めると？",
          options: [
            { latex: "x = \\frac{2}{t}", correct: true, feedback: "正解。2 × 1 = A ⇒ A = 2 より xt = 2、よって x = 2/t。" },
            { latex: "x = 2t", correct: false, feedback: "xt = 2 を x について解くので t で割ります。" },
            { latex: "x = \\frac{1}{2t}", correct: false, feedback: "A = 2 × 1 = 2 です。" }
          ]
        },
        {
          question: "Step 3：課題No.3 独自4「log_a 1 = 0 であることを対数の定義から説明せよ」の根拠となる式は？",
          options: [
            { latex: "a^0 = 1 \\iff 0 = \\log_a 1", correct: true, feedback: "正解。対数の定義 a^b = M ⇔ b = log_a M に a^0 = 1 をあてはめると 0 = log_a 1 となります。" },
            { latex: "a^1 = a \\iff 1 = \\log_a a", correct: false, feedback: "それは log_a a = 1 の説明です。log_a 1 = 0 は a^0 = 1 を使います。" },
            { latex: "1^0 = 1 \\iff 0 = \\log_1 1", correct: false, feedback: "底 a（a > 0, a ≠ 1）について a^0 = 1 を使います。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$f(t) = -\\frac{1}{t},\\ g(x) = x$ の変数分離形。変数を分離して積分すると", latex: "\\int \\frac{1}{x}\\,dx = -\\int \\frac{1}{t}\\,dt \\implies \\log|x| = -\\log|t| + C" },
        { text: "対数を左辺にまとめ、$\\pm e^C = A$ とおくと", latex: "\\log|x| + \\log|t| = C \\implies \\log|xt| = C \\implies |xt| = e^C \\implies xt = \\pm e^C = A" },
        { text: "初期条件 $t = 1,\\ x = 2$ を代入すると $2 \\cdot 1 = A \\implies A = 2$。よって", latex: "xt = 2 \\implies x = \\frac{2}{t}" },
        { text: "また、$a^0 = 1$ を対数の定義（$a^b = M \\iff b = \\log_a M$）にあてはめると $0 = \\log_a 1$ となる。", latex: "" }
      ]
    },

    // --- Unit 4: 1.4 1階線形微分方程式（定数変化法） ---
    {
      id: "sp-4-1",
      unitId: "u4",
      source: "課題No.4 問題2(1) [p.108 問7]",
      title: "定数変化法の基本4ステップ",
      prompt: "定数変化法を用いて、次の1階線形微分方程式の一般解を求めよ。",
      problemLatex: "\\frac{dx}{dt} + 2tx = 2t",
      deductionTrap: "①斉次形を解く → ②AをA(t)に変えて代入 → ③Aの項が打ち消し合うのを確認 → ④積分して戻す、の4段階を言葉付きで書くこと。",
      steps: [
        {
          question: "Step 1：まず斉次形 dx/dt + 2tx = 0 の一般解を求めると？",
          options: [
            { latex: "x = A e^{-t^2}", correct: true, feedback: "正解。∫ dx/x = -∫ 2t dt ⇒ log|x| = -t² + C ⇒ x = Ae^(-t²)。" },
            { latex: "x = A e^{t^2}", correct: false, feedback: "+2tx を右辺に移項すると -2tx になるのでマイナスがつきます。" },
            { latex: "x = A e^{-2t}", correct: false, feedback: "∫ 2t dt = t² です（2t ではありません）。" }
          ]
        },
        {
          question: "Step 2：x = A(t)e^(-t²) を元の式に代入して整理すると A'(t) は？",
          options: [
            { latex: "A' = 2t e^{t^2}", correct: true, feedback: "正解。A'e^(-t²) - 2tAe^(-t²) + 2tAe^(-t²) = 2t より A'e^(-t²) = 2t ⇒ A' = 2t e^(t²)。" },
            { latex: "A' = 2t e^{-t^2}", correct: false, feedback: "e^(-t²) で割るので、右辺には e^(+t²) が掛かります。" },
            { latex: "A' = 2t", correct: false, feedback: "A' に掛かっている e^(-t²) を右辺に移すのを忘れずに。" }
          ]
        },
        {
          question: "Step 3：A(t) を積分して元の x = A(t)e^(-t²) に戻すと一般解は？",
          options: [
            { latex: "x = 1 + C e^{-t^2}", correct: true, feedback: "正解。A(t) = ∫ 2t e^(t²) dt = e^(t²) + C。よって x = (e^(t²) + C)e^(-t²) = 1 + Ce^(-t²)。" },
            { latex: "x = e^{t^2} + C", correct: false, feedback: "それは A(t) のまま。最後に e^(-t²) を掛けて x に戻すのを忘れずに。" },
            { latex: "x = 1 + C", correct: false, feedback: "積分定数 C にも e^(-t²) が掛かります。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "まず斉次形 $\\frac{dx}{dt} + 2tx = 0$ を解く。", latex: "\\int \\frac{dx}{x} = -\\int 2t\\,dt \\implies \\log|x| = -t^2 + C \\implies x = \\pm e^C e^{-t^2} = A e^{-t^2} \\ (A = \\pm e^C)" },
        { text: "次に $A$ を関数 $A(t)$ に変えて $x = A(t)e^{-t^2}$ が元の式の解とすると", latex: "\\frac{dx}{dt} = A'e^{-t^2} - 2tAe^{-t^2}" },
        { text: "元の式に代入すると", latex: "A'e^{-t^2} - 2tAe^{-t^2} + 2tAe^{-t^2} = 2t \\implies A'e^{-t^2} = 2t \\implies A' = 2te^{t^2}" },
        { text: "よって A(t) を積分して", latex: "A(t) = \\int 2te^{t^2}\\,dt = e^{t^2} + C" },
        { text: "したがって一般解は", latex: "x = (e^{t^2} + C)e^{-t^2} = 1 + Ce^{-t^2}" }
      ]
    },
    {
      id: "sp-4-2",
      unitId: "u4",
      source: "課題No.4 問題3(1)",
      title: "定数変化法（三角関数＋初期条件）",
      prompt: "次の1階線形微分方程式の特殊解を定数変化法で求めよ。",
      problemLatex: "\\frac{dx}{dt} + x\\sin t = 2t e^{\\cos t} \\quad (t = 0 \\text{ のとき } x = e)",
      deductionTrap: "-∫ sin t dt = +cos t の符号ミスに注意。cos 0 = 1 より e^(cos 0) = e になる点も要チェック。",
      steps: [
        {
          question: "Step 1：斉次形 dx/dt + x sin t = 0 の一般解は？",
          options: [
            { latex: "x = A e^{\\cos t}", correct: true, feedback: "正解。∫ dx/x = -∫ sin t dt = +cos t + C なので x = A e^(cos t)。" },
            { latex: "x = A e^{-\\cos t}", correct: false, feedback: "∫ sin t dt = -cos t なので、マイナスとマイナスで +cos t になります。" },
            { latex: "x = A e^{\\sin t}", correct: false, feedback: "sin t の積分は -cos t です。" }
          ]
        },
        {
          question: "Step 2：x = A(t)e^(cos t) を元の式に代入して A(t) を求めると？",
          options: [
            { latex: "A(t) = t^2 + C", correct: true, feedback: "正解。A'e^(cos t) = 2te^(cos t) より A' = 2t、よって A(t) = t² + C。" },
            { latex: "A(t) = 2t + C", correct: false, feedback: "A' = 2t を積分すると t² + C です。" },
            { latex: "A(t) = t^2 e^{\\cos t} + C", correct: false, feedback: "両辺の e^(cos t) が綺麗に約分されます。" }
          ]
        },
        {
          question: "Step 3：初期条件 t = 0, x = e を代入して特殊解を求めると？",
          options: [
            { latex: "x = (t^2 + 1)e^{\\cos t}", correct: true, feedback: "正解。e = (0 + C)e^(cos 0) = Ce より C = 1。よって x = (t²+1)e^(cos t)。" },
            { latex: "x = (t^2 + e)e^{\\cos t}", correct: false, feedback: "e^(cos 0) = e¹ = e なので Ce = e ⇒ C = 1 です。" },
            { latex: "x = t^2 e^{\\cos t}", correct: false, feedback: "C = 1 が残ります。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "斉次形 $\\frac{dx}{dt} + x\\sin t = 0$ を解くと", latex: "\\int \\frac{dx}{x} = -\\int \\sin t\\,dt \\implies \\log|x| = \\cos t + C \\implies x = Ae^{\\cos t} \\ (A = \\pm e^C)" },
        { text: "$x = A(t)e^{\\cos t}$ とおいて元の式に代入すると", latex: "A'e^{\\cos t} - A\\sin t\\,e^{\\cos t} + Ae^{\\cos t}\\sin t = 2te^{\\cos t} \\implies A' = 2t" },
        { text: "積分して $A(t) = t^2 + C$ より一般解は", latex: "x = (t^2 + C)e^{\\cos t}" },
        { text: "初期条件 $t = 0,\\ x = e$ を代入すると", latex: "e = (0 + C)e^{\\cos 0} = Ce \\implies C = 1" },
        { text: "よって特殊解は", latex: "x = (t^2 + 1)e^{\\cos t}" }
      ]
    },
    {
      id: "sp-4-3",
      unitId: "u4",
      source: "課題No.4 問題3(2)",
      title: "定数変化法（係数 2/t と対数処理）",
      prompt: "次の1階線形微分方程式の特殊解を求めよ。",
      problemLatex: "\\frac{dx}{dt} - \\frac{2x}{t} = t \\quad (t = 1 \\text{ のとき } x = -1)",
      deductionTrap: "2 log|t| = log|t²| と係数を中に入れてから log|x/t²| = C にまとめること。",
      steps: [
        {
          question: "Step 1：斉次形 dx/dt - (2/t)x = 0 の一般解は？",
          options: [
            { latex: "x = A t^2", correct: true, feedback: "正解。log|x| = 2log|t| + C = log|t²| + C ⇒ log|x/t²| = C ⇒ x = At²。" },
            { latex: "x = 2At", correct: false, feedback: "2 log|t| は log|t²| になります（2t ではない）。" },
            { latex: "x = \\frac{A}{t^2}", correct: false, feedback: "右辺は +2/t なので t² が分子にきます。" }
          ]
        },
        {
          question: "Step 2：x = A(t)t² を代入して A(t) を求めると？",
          options: [
            { latex: "A(t) = \\log|t| + C", correct: true, feedback: "正解。A't² = t ⇒ A' = 1/t ⇒ A(t) = log|t| + C。" },
            { latex: "A(t) = \\frac{1}{2}t^2 + C", correct: false, feedback: "t を t² で割ると 1/t になります。" },
            { latex: "A(t) = -\\frac{1}{t} + C", correct: false, feedback: "1/t の積分は log|t| です。" }
          ]
        },
        {
          question: "Step 3：初期条件 t = 1, x = -1 を代入して特殊解を求めると？",
          options: [
            { latex: "x = (\\log|t| - 1)t^2", correct: true, feedback: "正解。-1 = (log 1 + C)·1² = C より C = -1。" },
            { latex: "x = (\\log|t| + 1)t^2", correct: false, feedback: "x = -1 なので C = -1 になります。" },
            { latex: "x = t^2 \\log|t| - 1", correct: false, feedback: "C にも t² が掛かっています。(log|t| - 1)t² = t²log|t| - t²。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "斉次形 $\\frac{dx}{dt} - \\frac{2x}{t} = 0$ を解くと", latex: "\\int \\frac{dx}{x} = \\int \\frac{2}{t}\\,dt \\implies \\log|x| = 2\\log|t| + C = \\log|t^2| + C" },
        { text: "対数をまとめて", latex: "\\log\\left|\\frac{x}{t^2}\\right| = C \\implies x = At^2 \\ (A = \\pm e^C)" },
        { text: "$x = A(t)t^2$ とおくと $\\frac{dx}{dt} = A't^2 + 2tA$。元の式に代入して", latex: "A't^2 + 2tA - \\frac{2}{t}At^2 = t \\implies A't^2 = t \\implies A' = \\frac{1}{t} \\implies A(t) = \\log|t| + C" },
        { text: "一般解 $x = (\\log|t| + C)t^2$ に初期条件 $t = 1,\\ x = -1$ を代入すると", latex: "-1 = (\\log 1 + C)\\cdot 1^2 = C \\implies C = -1" },
        { text: "よって特殊解は", latex: "x = (\\log|t| - 1)t^2" }
      ]
    },
    {
      id: "sp-4-4",
      unitId: "u4",
      source: "課題No.4 問題4 [p.111 練問 1-A の3]",
      title: "物理応用：空気抵抗のある落下と終端速度",
      prompt: "質量 m の物体が空気抵抗を受けながら落下するときの運動方程式 m(dv/dt) + kv = mg（初期条件 v(0) = 0, m,k > 0）を定数変化法で解き、終端速度 lim(t→∞) v(t) を求めよ。",
      problemLatex: "m\\frac{dv}{dt} + kv = mg \\quad (v(0) = 0,\\ m,k > 0)",
      deductionTrap: "まず両辺を m で割って dv/dt + (k/m)v = g の標準形にしてから定数変化法を適用すること。",
      steps: [
        {
          question: "Step 1：両辺を m で割った標準形 dv/dt + (k/m)v = g の斉次形の一般解は？",
          options: [
            { latex: "v = A e^{-\\frac{k}{m}t}", correct: true, feedback: "正解。∫ dv/v = -∫ (k/m)dt ⇒ v = Ae^(-(k/m)t)。" },
            { latex: "v = A e^{-kt}", correct: false, feedback: "両辺を質量 m で割るので係数は k/m です。" },
            { latex: "v = A e^{\\frac{k}{m}t}", correct: false, feedback: "移項でマイナスがつきます。" }
          ]
        },
        {
          question: "Step 2：定数変化法と初期条件 v(0) = 0 により得られる v(t) は？",
          options: [
            { latex: "v(t) = \\frac{mg}{k}\\left(1 - e^{-\\frac{k}{m}t}\\right)", correct: true, feedback: "正解。A' = g e^((k/m)t) ⇒ A = (mg/k)e^((k/m)t) + C ⇒ v = mg/k + Ce^(-(k/m)t)。v(0)=0 より C = -mg/k。" },
            { latex: "v(t) = \\frac{mg}{k}\\left(1 + e^{-\\frac{k}{m}t}\\right)", correct: false, feedback: "v(0) = 0 を満たすためにはマイナスが必要です。" },
            { latex: "v(t) = \\frac{g}{k}\\left(1 - e^{-\\frac{k}{m}t}\\right)", correct: false, feedback: "積分係数 m/k が g に掛かるので mg/k になります。" }
          ]
        },
        {
          question: "Step 3：m, k > 0 より t → ∞ のときの終端速度は？",
          options: [
            { latex: "\\lim_{t\\to\\infty} v(t) = \\frac{mg}{k}", correct: true, feedback: "正解。e^(-(k/m)t) → 0 なので、速度は mg/k に収束します。" },
            { latex: "\\lim_{t\\to\\infty} v(t) = \\infty", correct: false, feedback: "空気抵抗があるため一定値に収束します。" },
            { latex: "\\lim_{t\\to\\infty} v(t) = 0", correct: false, feedback: "指数部分だけが 0 に収束し、定数項 mg/k が残ります。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "両辺を m で割って標準形にする。", latex: "\\frac{dv}{dt} + \\frac{k}{m}v = g" },
        { text: "斉次形 $\\frac{dv}{dt} + \\frac{k}{m}v = 0$ を解くと", latex: "\\log|v| = -\\frac{k}{m}t + C \\implies v = Ae^{-\\frac{k}{m}t} \\ (A = \\pm e^C)" },
        { text: "$v = A(t)e^{-\\frac{k}{m}t}$ とおいて代入すると", latex: "A'e^{-\\frac{k}{m}t} = g \\implies A' = ge^{\\frac{k}{m}t} \\implies A(t) = \\frac{mg}{k}e^{\\frac{k}{m}t} + C" },
        { text: "一般解 $v = \\frac{mg}{k} + Ce^{-\\frac{k}{m}t}$ に $v(0) = 0$ を代入すると $C = -\\frac{mg}{k}$ より", latex: "v(t) = \\frac{mg}{k}\\left(1 - e^{-\\frac{k}{m}t}\\right)" },
        { text: "$m, k > 0$ より $\\lim_{t\\to\\infty} e^{-\\frac{k}{m}t} = 0$ なので終端速度は", latex: "\\lim_{t\\to\\infty} v(t) = \\frac{mg}{k}" }
      ]
    },

    // --- Unit 5: 1.5 同次形 ---
    {
      id: "sp-5-1",
      unitId: "u5",
      source: "課題No.5 問題2(2) [p.110 問9]",
      title: "同次形（部分分数分解・対数）",
      prompt: "次の同次形微分方程式の一般解を求めよ。",
      problemLatex: "\\frac{dx}{dt} = \\frac{3x^2 - t^2}{2tx}",
      deductionTrap: "u = x/t ⇒ x = ut ⇒ dx/dt = (du/dt)t + u の宣言を必ず書く。最後に u を x/t に戻すのも忘れずに。",
      steps: [
        {
          question: "Step 1：u = x/t とおいて整理すると (du/dt)t はどうなる？",
          options: [
            { latex: "\\frac{du}{dt}t = \\frac{u^2 - 1}{2u}", correct: true, feedback: "正解。(3u² - 1)/(2u) - u = (3u² - 1 - 2u²)/(2u) = (u² - 1)/(2u)。" },
            { latex: "\\frac{du}{dt}t = \\frac{3u^2 - 1}{2u}", correct: false, feedback: "左辺の +u を右辺に移項して引き算するのを忘れずに。" },
            { latex: "\\frac{du}{dt}t = \\frac{u^2 + 1}{2u}", correct: false, feedback: "分子の定数項は -1 です。" }
          ]
        },
        {
          question: "Step 2：変数分離 ∫ 2u/(u²-1) du = ∫ (1/t) dt を積分すると？",
          options: [
            { latex: "\\log|u^2 - 1| = \\log|t| + C", correct: true, feedback: "正解。部分分数分解 1/(u-1) + 1/(u+1) でも、分子が分母の微分でも同じ log|u²-1| になります。" },
            { latex: "\\frac{1}{2}\\log|u^2 - 1| = \\log|t| + C", correct: false, feedback: "(u²-1)' = 2u そのものが分子にあるので 1/2 は不要です。" },
            { latex: "u^2 - 1 = \\log|t| + C", correct: false, feedback: "分数の積分なので log がつきます。" }
          ]
        },
        {
          question: "Step 3：対数をまとめて u = x/t を戻し、x² = の形にすると？",
          options: [
            { latex: "x^2 = t^2(At + 1)", correct: true, feedback: "正解。(u²-1)/t = A ⇒ (x/t)² = At + 1 ⇒ x² = t²(At + 1)。" },
            { latex: "x^2 = At + 1", correct: false, feedback: "u² = x²/t² なので両辺に t² を掛けます。" },
            { latex: "x = t(At + 1)", correct: false, feedback: "u は2乗されています。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$u = \\frac{x}{t}$ とおくと $x = ut$ より $\\frac{dx}{dt} = \\frac{du}{dt}t + u$。また右辺は", latex: "\\frac{3(ut)^2 - t^2}{2t(ut)} = \\frac{3u^2 - 1}{2u}" },
        { text: "元の式に代入して整理すると", latex: "\\frac{du}{dt}t + u = \\frac{3u^2 - 1}{2u} \\implies \\frac{du}{dt}t = \\frac{3u^2 - 1 - 2u^2}{2u} = \\frac{u^2 - 1}{2u}" },
        { text: "変数分離して積分する（$\\frac{2u}{u^2-1} = \\frac{1}{u-1} + \\frac{1}{u+1}$）と", latex: "\\int \\left(\\frac{1}{u-1} + \\frac{1}{u+1}\\right)du = \\int \\frac{1}{t}\\,dt \\implies \\log|u^2 - 1| = \\log|t| + C" },
        { text: "対数をまとめて $\\pm e^C = A$ とおくと", latex: "\\log\\left|\\frac{u^2 - 1}{t}\\right| = C \\implies u^2 - 1 = At" },
        { text: "$u = \\frac{x}{t}$ を戻して整理すると", latex: "\\left(\\frac{x}{t}\\right)^2 = At + 1 \\implies x^2 = t^2(At + 1)" }
      ]
    },
    {
      id: "sp-5-2",
      unitId: "u5",
      source: "課題No.5 問題3(1) [p.110 問10]",
      title: "同次形（指数関数 e^(-x/t)＋初期条件）",
      prompt: "次の同次形微分方程式の特殊解を求めよ。",
      problemLatex: "\\frac{dx}{dt} = \\frac{x}{t} + e^{-\\frac{x}{t}} \\quad (t = 1 \\text{ のとき } x = 0)",
      deductionTrap: "両辺の u が綺麗に消える。最後 e^(x/t) = log|t|+1 から対数の定義で x/t を取り出す。",
      steps: [
        {
          question: "Step 1：u = x/t とおいて整理し、変数分離して積分すると？",
          options: [
            { latex: "e^u = \\log|t| + C", correct: true, feedback: "正解。(du/dt)t + u = u + e^(-u) ⇒ ∫ e^u du = ∫ (1/t) dt ⇒ e^u = log|t| + C。" },
            { latex: "-e^{-u} = \\log|t| + C", correct: false, feedback: "e^(-u) で割ると左辺は e^(+u) になります。" },
            { latex: "e^u = t + C", correct: false, feedback: "右辺は ∫ (1/t) dt = log|t| + C です。" }
          ]
        },
        {
          question: "Step 2：初期条件 t = 1, x = 0 を代入して C を求め、x = の形にすると？",
          options: [
            { latex: "x = t\\log(\\log|t| + 1)", correct: true, feedback: "正解。e⁰ = log 1 + C ⇒ C = 1。よって e^(x/t) = log|t| + 1 ⇒ x = t log(log|t| + 1)。" },
            { latex: "x = t\\log(\\log|t|)", correct: false, feedback: "e⁰ = 1、log 1 = 0 なので C = 1 が残ります。" },
            { latex: "x = \\log(\\log|t| + 1)", correct: false, feedback: "左辺は x/t なので最後に t を掛けます。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$u = \\frac{x}{t}$ とおくと $x = ut,\\ \\frac{dx}{dt} = \\frac{du}{dt}t + u$。代入すると", latex: "\\frac{du}{dt}t + u = u + e^{-u} \\implies \\int e^u\\,du = \\int \\frac{1}{t}\\,dt" },
        { text: "積分して $u = \\frac{x}{t}$ を戻すと", latex: "e^{\\frac{x}{t}} = \\log|t| + C" },
        { text: "初期条件 $t = 1,\\ x = 0$ を代入すると", latex: "e^0 = \\log 1 + C \\implies 1 = 0 + C \\implies C = 1" },
        { text: "対数の定義（$a^b = M \\iff b = \\log_a M$）より", latex: "e^{\\frac{x}{t}} = \\log|t| + 1 \\implies \\frac{x}{t} = \\log(\\log|t| + 1) \\implies x = t\\log(\\log|t| + 1)" }
      ]
    },
    {
      id: "sp-5-3",
      unitId: "u5",
      source: "課題No.5 問題4 [p.111 練問 1-A 1(3)]",
      title: "同次形（1/(2u-1) の係数 1/2 に注意）",
      prompt: "次の同次形微分方程式の一般解を求めよ。",
      problemLatex: "\\frac{dx}{dt} = \\frac{t - x}{t}",
      deductionTrap: "∫ 1/(2u-1) du = (1/2)log|2u-1| の係数 1/2 を絶対に忘れないこと。両辺2倍して整理する。",
      steps: [
        {
          question: "Step 1：u = x/t とおいて整理すると (du/dt)t は？",
          options: [
            { latex: "\\frac{du}{dt}t = 1 - 2u", correct: true, feedback: "正解。(du/dt)t + u = 1 - u より (du/dt)t = 1 - 2u。" },
            { latex: "\\frac{du}{dt}t = 1", correct: false, feedback: "右辺の -u からさらに u を引くので 1 - 2u です。" },
            { latex: "\\frac{du}{dt}t = 2u - 1", correct: false, feedback: "符号が逆です。1 - 2u = -(2u - 1) となります。" }
          ]
        },
        {
          question: "Step 2：∫ 1/(2u-1) du = -∫ (1/t) dt を積分して整理すると？",
          options: [
            { latex: "(2u - 1)t^2 = A", correct: true, feedback: "正解。(1/2)log|2u-1| = -log|t| + C ⇒ 両辺2倍して log|2u-1| + log|t²| = C' ⇒ (2u-1)t² = A。" },
            { latex: "(2u - 1)t = A", correct: false, feedback: "左辺の係数 1/2 を消すため両辺2倍するので、t が t² になります。" },
            { latex: "\\frac{2u - 1}{t^2} = A", correct: false, feedback: "右辺は -log|t²| なので左辺に移項すると +log|t²|（掛け算）になります。" }
          ]
        },
        {
          question: "Step 3：u = x/t を戻して x = の形にすると？",
          options: [
            { latex: "x = \\frac{A + t^2}{2t}", correct: true, feedback: "正解。(2x/t - 1)t² = A ⇒ 2xt - t² = A ⇒ x = (A + t²)/(2t)。" },
            { latex: "x = \\frac{A - t^2}{2t}", correct: false, feedback: "-t² を右辺に移項するので +t² です。" },
            { latex: "x = \\frac{A + t}{2}", correct: false, feedback: "t² が掛かっています。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$u = \\frac{x}{t}$ とおくと $x = ut,\\ \\frac{dx}{dt} = \\frac{du}{dt}t + u$。代入すると", latex: "\\frac{du}{dt}t + u = \\frac{t - ut}{t} = 1 - u \\implies \\frac{du}{dt}t = 1 - 2u = -(2u - 1)" },
        { text: "変数分離して積分すると", latex: "\\int \\frac{du}{2u - 1} = -\\int \\frac{dt}{t} \\implies \\frac{1}{2}\\log|2u - 1| = -\\log|t| + C" },
        { text: "両辺を 2 倍し $C' = 2C$ とおくと", latex: "\\log|2u - 1| = -\\log|t^2| + C' \\implies \\log|(2u - 1)t^2| = C'" },
        { text: "$\\pm e^{C'} = A$ とおき $u = \\frac{x}{t}$ を戻すと", latex: "\\left(\\frac{2x}{t} - 1\\right)t^2 = A \\implies 2xt - t^2 = A \\implies x = \\frac{A + t^2}{2t}" }
      ]
    },
    {
      id: "sp-5-4",
      unitId: "u5",
      source: "課題No.5 問題3(2) [p.110 問10]",
      title: "同次形（左辺に t が掛かった形＋初期条件）",
      prompt: "次の同次形微分方程式の特殊解を求めよ。",
      problemLatex: "t\\frac{dx}{dt} = 2x - 3t \\quad (t = 1 \\text{ のとき } x = 5)",
      deductionTrap: "x = ut を代入して両辺を t で割るとスッキリ整理できる。初期条件は u を x/t に戻してから代入するとミスしにくい。",
      steps: [
        {
          question: "Step 1：u = x/t（x = ut）を代入して整理すると (du/dt)t は？",
          options: [
            { latex: "\\frac{du}{dt}t = u - 3", correct: true, feedback: "正解。t((du/dt)t + u) = 2ut - 3t ⇒ (du/dt)t + u = 2u - 3 ⇒ (du/dt)t = u - 3。" },
            { latex: "\\frac{du}{dt}t = 2u - 3", correct: false, feedback: "左辺の +u を右辺へ移項して引くのを忘れずに。" },
            { latex: "\\frac{du}{dt}t = u + 3", correct: false, feedback: "定数項は -3 です。" }
          ]
        },
        {
          question: "Step 2：変数分離して解き、u = x/t を戻して一般解を求めると？",
          options: [
            { latex: "x = t(At + 3)", correct: true, feedback: "正解。log|u-3| = log|t| + C ⇒ (u-3)/t = A ⇒ u = At + 3 ⇒ x = t(At + 3)。" },
            { latex: "x = At + 3", correct: false, feedback: "u = x/t なので最後に t を掛けます。" },
            { latex: "x = t\\left(\\frac{A}{t} + 3\\right)", correct: false, feedback: "log|u-3| - log|t| = C なので (u-3)/t = A です。" }
          ]
        },
        {
          question: "Step 3：初期条件 t = 1, x = 5 を代入して特殊解を求めると？",
          options: [
            { latex: "x = t(2t + 3)", correct: true, feedback: "正解。5 = 1(A + 3) より A = 2。よって x = t(2t + 3)。" },
            { latex: "x = t(5t + 3)", correct: false, feedback: "A + 3 = 5 なので A = 2 です。" },
            { latex: "x = t(8t + 3)", correct: false, feedback: "A = 5 - 3 = 2 です。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$u = \\frac{x}{t}$ とおくと $x = ut,\\ \\frac{dx}{dt} = \\frac{du}{dt}t + u$。元の式に代入して両辺を $t$ で割ると", latex: "t\\left(\\frac{du}{dt}t + u\\right) = 2ut - 3t \\implies \\frac{du}{dt}t + u = 2u - 3 \\implies \\frac{du}{dt}t = u - 3" },
        { text: "変数分離して積分し、対数をまとめて $\\pm e^C = A$ とおくと", latex: "\\int \\frac{du}{u - 3} = \\int \\frac{dt}{t} \\implies \\log|u - 3| = \\log|t| + C \\implies \\log\\left|\\frac{u - 3}{t}\\right| = C \\implies \\frac{u - 3}{t} = A" },
        { text: "$u = \\frac{x}{t}$ を戻して一般解を得ると", latex: "u = At + 3 \\implies \\frac{x}{t} = At + 3 \\implies x = t(At + 3)" },
        { text: "初期条件 $t = 1,\\ x = 5$ を代入すると $5 = 1\\cdot(A + 3) \\implies A = 2$。よって", latex: "x = t(2t + 3)" }
      ]
    },

    // --- Unit 6: 復習（微積分の計算） ---
    {
      id: "sp-6-1",
      unitId: "u6",
      source: "課題No.2 問題5(3)",
      title: "置換積分（ルートを含む分数）",
      prompt: "t = 2x + 1 と置換して、次の不定積分を求めよ。",
      problemLatex: "\\int \\frac{x}{\\sqrt{2x + 1}}\\,dx",
      deductionTrap: "dx = (1/2)dt と x = (t-1)/2 の両方を忘れずに代入すること。",
      steps: [
        {
          question: "Step 1：t = 2x + 1 とおくと、与式は t の積分でどう表せる？",
          options: [
            { latex: "\\frac{1}{4}\\int \\left(t^{\\frac{1}{2}} - t^{-\\frac{1}{2}}\\right)dt", correct: true, feedback: "正解。(1/√t)·((t-1)/2)·(1/2)dt = (1/4)(t^(1/2) - t^(-1/2))dt。" },
            { latex: "\\frac{1}{2}\\int \\left(t^{\\frac{1}{2}} - t^{-\\frac{1}{2}}\\right)dt", correct: false, feedback: "x=(t-1)/2 の 1/2 と dx=(1/2)dt の 1/2 で合計 1/4 になります。" },
            { latex: "\\frac{1}{4}\\int \\left(t - 1\\right)dt", correct: false, feedback: "分母の √t = t^(1/2) で割り算します。" }
          ]
        },
        {
          question: "Step 2：積分して x に戻すと？",
          options: [
            { latex: "\\frac{1}{4}\\left\\{\\frac{2}{3}(2x+1)^{\\frac{3}{2}} - 2(2x+1)^{\\frac{1}{2}}\\right\\} + C", correct: true, feedback: "正解。（整理して (1/6)(2x+1)^(3/2) - (1/2)(2x+1)^(1/2) + C でもOK）" },
            { latex: "\\frac{1}{4}\\left\\{\\frac{3}{2}(2x+1)^{\\frac{3}{2}} - \\frac{1}{2}(2x+1)^{\\frac{1}{2}}\\right\\} + C", correct: false, feedback: "積分の係数は新しい指数の逆数（2/3 と 2）です。" },
            { latex: "\\frac{1}{6}(2x+1)^{\\frac{3}{2}} + C", correct: false, feedback: "第2項 -t^(-1/2) の積分を忘れています。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$t = 2x + 1$ とおくと $dt = 2dx,\\ dx = \\frac{1}{2}dt$、また $x = \\frac{t - 1}{2}$ より", latex: "\\int \\frac{x}{\\sqrt{2x+1}}\\,dx = \\int \\frac{1}{\\sqrt{t}} \\cdot \\frac{t-1}{2} \\cdot \\frac{1}{2}\\,dt = \\frac{1}{4}\\int \\left(t^{\\frac{1}{2}} - t^{-\\frac{1}{2}}\\right)dt" },
        { text: "それぞれ積分して t = 2x + 1 を戻すと", latex: "= \\frac{1}{4}\\left(\\frac{2}{3}t^{\\frac{3}{2}} - 2t^{\\frac{1}{2}}\\right) + C = \\frac{1}{4}\\left\\{\\frac{2}{3}(2x+1)^{\\frac{3}{2}} - 2(2x+1)^{\\frac{1}{2}}\\right\\} + C" }
      ]
    },
    {
      id: "sp-6-2",
      unitId: "u6",
      source: "課題No.1 問題4(3)・課題No.2 問題5(2)",
      title: "置換積分（三角関数）と商の微分",
      prompt: "復習の頻出2題：∫ cos⁴x sin x dx の置換積分と、y = log(2x+1)/x の商の微分を確認せよ。",
      problemLatex: "\\int \\cos^4 x\\sin x\\,dx,\\qquad y = \\frac{\\log(2x+1)}{x}",
      deductionTrap: "t = cos x の微分は -sin x（マイナス符号注意）。商の微分は分母を 2 乗し、最後を通分して整理すること。",
      steps: [
        {
          question: "Step 1：t = cos x と置換して ∫ cos⁴x sin x dx を計算すると？",
          options: [
            { latex: "-\\frac{1}{5}\\cos^5 x + C", correct: true, feedback: "正解。dt = -sin x dx より ∫ t⁴(-dt) = -(1/5)t⁵ + C = -(1/5)cos⁵x + C。" },
            { latex: "\\frac{1}{5}\\cos^5 x + C", correct: false, feedback: "(cos x)' = -sin x なのでマイナス符号が必要です。" },
            { latex: "-\\frac{1}{5}\\sin^5 x + C", correct: false, feedback: "t = cos x と置換しているので cos⁵x に戻します。" }
          ]
        },
        {
          question: "Step 2：y = log(2x+1)/x を商の微分公式で微分し、分数の形に整理すると？",
          options: [
            { latex: "y' = \\frac{2x - (2x+1)\\log(2x+1)}{x^2(2x+1)}", correct: true, feedback: "正解。分子は (2/(2x+1))x - log(2x+1)·1。分母分子に (2x+1) を掛けて整理します。" },
            { latex: "y' = \\frac{x - (2x+1)\\log(2x+1)}{x^2(2x+1)}", correct: false, feedback: "{log(2x+1)}' = 2/(2x+1) です。合成関数の微分係数 2 を落とさないように。" },
            { latex: "y' = \\frac{2x + (2x+1)\\log(2x+1)}{x^2(2x+1)}", correct: false, feedback: "商の微分 (f/g)' = (f'g - fg')/g² なので分子は引き算です。" }
          ]
        }
      ],
      modelAnswer: [
        { text: "$t = \\cos x$ とおくと $\\frac{dt}{dx} = -\\sin x \\implies dt = -\\sin x\\,dx$ より", latex: "\\int \\cos^4 x\\sin x\\,dx = \\int t^4(-dt) = -\\frac{1}{5}t^5 + C = -\\frac{1}{5}\\cos^5 x + C" },
        { text: "$y = \\frac{\\log(2x+1)}{x}$ を商の微分公式で微分すると", latex: "y' = \\frac{\\frac{2}{2x+1}\\cdot x - \\log(2x+1)\\cdot 1}{x^2} = \\frac{2x - (2x+1)\\log(2x+1)}{x^2(2x+1)}" }
      ]
    }
  ],

  // ==========================================================================
  // 3. 試験モード（令和3年度 後期中間試験 完全再現 ＋ 予想模試100点満点）
  // ==========================================================================
  exams: [
    {
      id: "exam-r3",
      title: "令和3年度 微分積分III・後期中間試験",
      timeLimitMin: 60,
      totalPoints: 100,
      description: "令和3年度 後期中間試験（100点満点）。途中式・言葉・図を含めて記述し、採点基準に沿って自己採点する。",
      questions: [
        {
          num: "大問 1",
          title: "型の判別（変数分離形・同次形・どちらでもない）",
          points: 15,
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "次の微分方程式は変数分離形か同次形かどちらでもないのか答えよ。（答えのみ可）",
              latex: "\\frac{dx}{dt} = \\frac{x}{t} - \\frac{t}{x}",
              answerShort: "同次形",
              solutionSteps: [
                { text: "右辺は $u = \\frac{x}{t}$ を用いて $u - \\frac{1}{u}$ と表せるので", latex: "\\text{同次形}" }
              ],
              rubric: ["「同次形」と明記している（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "次の微分方程式は変数分離形か同次形かどちらでもないのか答えよ。（答えのみ可）",
              latex: "\\frac{dx}{dt} = 4x + \\frac{x}{t}",
              answerShort: "変数分離形",
              solutionSteps: [
                { text: "右辺を $x$ でくくると $\\left(4 + \\frac{1}{t}\\right)x$ となり $f(t)g(x)$ の形になるので", latex: "\\text{変数分離形}" }
              ],
              rubric: ["「変数分離形」と明記している（5点）"]
            },
            {
              label: "(3)",
              points: 5,
              prompt: "次の微分方程式は変数分離形か同次形かどちらでもないのか答えよ。（答えのみ可）",
              latex: "\\frac{dx}{dt} = \\frac{4}{t} + \\frac{x}{t}",
              answerShort: "変数分離形",
              solutionSteps: [
                { text: "右辺を $\\frac{1}{t}$ でくくると $\\frac{1}{t}(4 + x)$ となり $f(t)g(x)$ の形になるので", latex: "\\text{変数分離形}" }
              ],
              rubric: ["「変数分離形」と明記している（5点）※1/t でくくれることに気づけたか。"]
            }
          ]
        },
        {
          num: "大問 2",
          title: "変数分離形（tan t の積分と初期条件）",
          points: 25,
          introLatex: "\\frac{dx}{dt} = x \\tan t",
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "公式の右辺を積分定数 C を入れて答えよ。（答えのみ可）",
              latex: "\\int \\frac{f'(t)}{f(t)}\\,dt =",
              answerShort: "log|f(t)| + C",
              solutionSteps: [
                { text: "絶対値と積分定数 C を忘れずに", latex: "\\log|f(t)| + C" }
              ],
              rubric: ["絶対値記号 |f(t)| をつけている（2点）", "log|f(t)| + C（積分定数 C 込み）が正しい（3点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "tan t = sin t / cos t であることから、次の不定積分を求めよ。",
              latex: "\\int \\tan t\\,dt",
              answerShort: "-log|cos t| + C",
              solutionSteps: [
                { text: "$(\\cos t)' = -\\sin t$ に注意すると", latex: "\\int \\tan t\\,dt = \\int \\frac{\\sin t}{\\cos t}\\,dt = -\\int \\frac{(\\cos t)'}{\\cos t}\\,dt = -\\log|\\cos t| + C" }
              ],
              rubric: ["sin t / cos t の変形と負号の処理が途中式にある（2点）", "-log|cos t| + C が正しい（3点）"]
            },
            {
              label: "(3)",
              points: 10,
              prompt: "微分方程式 dx/dt = x tan t の一般解を求めよ。",
              latex: "\\frac{dx}{dt} = x\\tan t",
              answerShort: "x = A / cos t",
              solutionSteps: [
                { text: "変数分離して両辺を積分すると", latex: "\\int \\frac{1}{x}\\,dx = \\int \\tan t\\,dt \\implies \\log|x| = -\\log|\\cos t| + C" },
                { text: "対数を左辺にまとめると", latex: "\\log|x| + \\log|\\cos t| = C \\implies \\log|x\\cos t| = C" },
                { text: "対数の定義と絶対値の外し方より", latex: "|x\\cos t| = e^C \\implies x\\cos t = \\pm e^C" },
                { text: "$\\pm e^C = A$（任意定数）とおくと", latex: "x = \\frac{A}{\\cos t}" }
              ],
              rubric: ["変数分離と積分 ∫(1/x)dx = ∫tan t dt が正しい（3点）", "log|x cos t| = C の対数整理ができている（3点）", "A = ±e^C の置き換えを明記し x = A / cos t を導いている（4点）"]
            },
            {
              label: "(4)",
              points: 5,
              prompt: "初期条件「t = π/3 の時、x = 4」を満たす特殊解を求めよ。",
              latex: "t = \\frac{\\pi}{3} \\text{ のとき } x = 4",
              answerShort: "x = 2 / cos t",
              solutionSteps: [
                { text: "一般解に $t = \\frac{\\pi}{3},\\ x = 4$ を代入すると（$\\cos\\frac{\\pi}{3} = \\frac{1}{2}$）", latex: "4 = \\frac{A}{\\cos(\\pi/3)} = \\frac{A}{1/2} = 2A \\implies A = 2" },
                { text: "よって求める特殊解は", latex: "x = \\frac{2}{\\cos t}" }
              ],
              rubric: ["初期条件の代入式 4 = A / (1/2) を書き A = 2 を求めた（3点）", "特殊解 x = 2 / cos t を正しく書いた（2点）"]
            }
          ]
        },
        {
          num: "大問 3",
          title: "1階線形微分方程式（定数変化法＋部分積分）",
          points: 20,
          introLatex: "\\frac{dx}{dt} - x\\cot t = t\\sin^2 t",
          subQuestions: [
            {
              label: "(1)",
              points: 10,
              prompt: "斉次形 dx/dt - x cot t = 0 の一般解を求めよ。（ここで cot t = cos t / sin t である）",
              latex: "\\frac{dx}{dt} - x\\cot t = 0",
              answerShort: "x = A sin t",
              solutionSteps: [
                { text: "変数分離すると", latex: "\\int \\frac{1}{x}\\,dx = \\int \\cot t\\,dt = \\int \\frac{\\cos t}{\\sin t}\\,dt = \\int \\frac{(\\sin t)'}{\\sin t}\\,dt" },
                { text: "両辺を積分して対数をまとめると", latex: "\\log|x| = \\log|\\sin t| + C \\implies \\log\\left|\\frac{x}{\\sin t}\\right| = C" },
                { text: "絶対値を外し $\\pm e^C = A$ とおくと", latex: "\\frac{x}{\\sin t} = \\pm e^C = A \\implies x = A\\sin t" }
              ],
              rubric: ["変数分離と ∫(cos t / sin t)dt = log|sin t| + C が正しい（4点）", "log|x / sin t| = C の整理と A = ±e^C の明記がある（3点）", "一般解 x = A sin t が正しい（3点）"]
            },
            {
              label: "(2)",
              points: 10,
              prompt: "定数変化法により、dx/dt - x cot t = t sin²t の一般解を求めよ。",
              latex: "\\frac{dx}{dt} - x\\cot t = t\\sin^2 t",
              answerShort: "x = (-t cos t + sin t + C) sin t",
              solutionSteps: [
                { text: "(1) の任意定数 $A$ を関数 $A(t)$ に変えて $x = A(t)\\sin t$ とおくと", latex: "\\frac{dx}{dt} = A'\\sin t + A\\cos t" },
                { text: "元の微分方程式に代入すると", latex: "A'\\sin t + A\\cos t - A\\sin t\\cdot\\frac{\\cos t}{\\sin t} = t\\sin^2 t \\implies A'\\sin t = t\\sin^2 t \\implies A' = t\\sin t" },
                { text: "瞬間部分積分（または部分積分）で A(t) を求めると", latex: "A(t) = \\int t\\sin t\\,dt = -t\\cos t + \\sin t + C" },
                { text: "よって元の式の一般解は", latex: "x = (-t\\cos t + \\sin t + C)\\sin t" }
              ],
              rubric: ["x = A(t)sin t を代入し A' = t sin t を正しく導いた（4点）", "部分積分で A(t) = -t cos t + sin t + C を正確に求めた（4点）", "最後に sin t を掛けて一般解 x = (-t cos t + sin t + C) sin t を書いた（2点）"]
            }
          ]
        },
        {
          num: "大問 4",
          title: "同次形微分方程式（u = x/t の誘導付き）",
          points: 20,
          introLatex: "\\frac{dx}{dt} + 3\\frac{x}{t} = \\frac{4x^2 - t^2}{xt} \\quad \\cdots \\text{★}",
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "u = x/t とおく時、右辺を u の式で表せ。",
              latex: "\\frac{4x^2 - t^2}{xt}",
              answerShort: "(4u² - 1) / u  または  4u - 1/u",
              solutionSteps: [
                { text: "$x = ut$ を代入（または分母分子を $t^2$ で割る）と", latex: "\\frac{4(ut)^2 - t^2}{(ut)t} = \\frac{t^2(4u^2 - 1)}{ut^2} = \\frac{4u^2 - 1}{u} \\left(= 4u - \\frac{1}{u}\\right)" }
              ],
              rubric: ["x = ut 代入または t² で割る途中式がある（2点）", "(4u² - 1)/u または 4u - 1/u が正しい（3点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "u = x/t とおく時、元の微分方程式★を u の微分方程式に直せ。",
              latex: "\\frac{dx}{dt} + 3\\frac{x}{t} = \\frac{4x^2 - t^2}{xt}",
              answerShort: "(du/dt)t = -1/u",
              solutionSteps: [
                { text: "$x = ut$ より $\\frac{dx}{dt} = \\frac{du}{dt}t + u$。★に代入すると", latex: "\\frac{du}{dt}t + u + 3u = 4u - \\frac{1}{u}" },
                { text: "両辺の 4u を消去して整理すると", latex: "\\frac{du}{dt}t = -\\frac{1}{u}" }
              ],
              rubric: ["dx/dt = (du/dt)t + u の導出・代入がある（2点）", "(du/dt)t = -1/u（または du/dt = -1/(ut)）まで整理できている（3点）"]
            },
            {
              label: "(3)",
              points: 10,
              prompt: "この微分方程式の一般解を求めよ。",
              latex: "",
              answerShort: "x² = 2t²(C - log|t|) または x²/(2t²) = -log|t| + C",
              solutionSteps: [
                { text: "変数分離して両辺を積分すると", latex: "\\int u\\,du = -\\int \\frac{1}{t}\\,dt \\implies \\frac{1}{2}u^2 = -\\log|t| + C" },
                { text: "$u = \\frac{x}{t}$ を戻すと", latex: "\\frac{x^2}{2t^2} = -\\log|t| + C" },
                { text: "整理すると（$2C = C_1$ としても可）", latex: "x^2 = 2t^2(C - \\log|t|)" }
              ],
              rubric: ["変数分離と積分 (1/2)u² = -log|t| + C が正しい（5点）", "u = x/t を元に戻して x と t の関係式にしている（5点）"]
            }
          ]
        },
        {
          num: "大問 5",
          title: "ニュートンの冷却の法則（応用・8分後の温度）",
          points: 20,
          introText: "75° に温められた物体を室温 15° の部屋に放置した時、物体の温度の下降する割合（変化率）は、物体の温度と室温の差に比例するという。時刻 t における物体の温度を x(t)、比例定数を k (k > 0) とする。",
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "この現象を微分方程式で表せ。（答えのみ可。ヒント：「物体の温度の下降する割合（変化率）」は dx/dt である。）",
              latex: "",
              answerShort: "dx/dt = -k(x - 15)",
              solutionSteps: [
                { text: "温度は下降（$\\frac{dx}{dt} < 0$）し、$x - 15 > 0$ なので負号をつけて", latex: "\\frac{dx}{dt} = -k(x - 15) \\quad (= k(15 - x))" }
              ],
              rubric: ["負号を正しくつけ dx/dt = -k(x - 15) または k(15 - x) としている（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "(1) の微分方程式の一般解を求めよ。",
              latex: "",
              answerShort: "x = Ae^(-kt) + 15",
              solutionSteps: [
                { text: "変数分離して積分すると", latex: "\\int \\frac{1}{x - 15}\\,dx = \\int (-k)\\,dt \\implies \\log|x - 15| = -kt + C" },
                { text: "$|x - 15| = e^{-kt+C} = e^C e^{-kt}$ より $\\pm e^C = A$ とおいて", latex: "x - 15 = Ae^{-kt} \\implies x = Ae^{-kt} + 15" }
              ],
              rubric: ["変数分離と積分の途中式がある（2点）", "A = ±e^C を用いて x = Ae^(-kt) + 15 を導いた（3点）"]
            },
            {
              label: "(3)",
              points: 5,
              prompt: "初期条件「t = 0 の時、x = 75」を満たす特殊解を求めよ。",
              latex: "t = 0 \\text{ のとき } x = 75",
              answerShort: "x = 60e^(-kt) + 15",
              solutionSteps: [
                { text: "一般解に $t = 0,\\ x = 75$ を代入すると", latex: "75 = Ae^0 + 15 = A + 15 \\implies A = 60" },
                { text: "よって特殊解は", latex: "x = 60e^{-kt} + 15" }
              ],
              rubric: ["代入式から A = 60 を導いた（3点）", "x = 60e^(-kt) + 15 と明記した（2点）"]
            },
            {
              label: "(4)",
              points: 5,
              prompt: "放置してから 2 分後に物体は 45° だったとする。この時、放置してから 8 分後には物体は何度になっているか答えよ。",
              latex: "x(2) = 45 \\implies x(8) = \\ ?",
              answerShort: "18.75°（または 75/4 °）",
              solutionSteps: [
                { text: "$t = 2,\\ x = 45$ を特殊解に代入して $e^{-2k}$ の値を求めると", latex: "45 = 60e^{-2k} + 15 \\implies 30 = 60e^{-2k} \\implies e^{-2k} = \\frac{1}{2}" },
                { text: "$t = 8$ のとき $e^{-8k} = (e^{-2k})^4$ を利用すると", latex: "x(8) = 60e^{-8k} + 15 = 60\\left(e^{-2k}\\right)^4 + 15 = 60\\cdot\\left(\\frac{1}{2}\\right)^4 + 15" },
                { text: "計算して", latex: "= \\frac{60}{16} + 15 = \\frac{15}{4} + 15 = 3.75 + 15 = 18.75^\\circ \\ \\left(\\frac{75}{4}^\\circ\\right)" }
              ],
              rubric: ["e^(-2k) = 1/2 を正しく求めた（2点）", "e^(-8k) = (e^(-2k))^4 を使って 18.75° (75/4°) を正確に計算した（3点）"]
            }
          ]
        }
      ]
    },
    {
      id: "exam-mock1",
      title: "予想模試（類題セット）",
      timeLimitMin: 60,
      totalPoints: 100,
      description: "過去問と全く同じ出題構造・配点（15+25+20+20+20=100点）で関数や数値を入れ替えたオリジナル模試。過去問と同じ出題構成・配点（15+25+20+20+20=100点）で関数や数値を変えた演習セット。",
      questions: [
        {
          num: "大問 1",
          title: "型の判別（変数分離形・同次形・どちらでもない）",
          points: 15,
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "変数分離形か同次形かどちらでもないか答えよ。",
              latex: "\\frac{dx}{dt} = \\frac{2x}{t} + \\frac{5}{t}",
              answerShort: "変数分離形",
              solutionSteps: [
                { text: "$\\frac{1}{t}(2x + 5)$ とくくれるので", latex: "\\text{変数分離形}" }
              ],
              rubric: ["「変数分離形」と答えている（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "変数分離形か同次形かどちらでもないか答えよ。",
              latex: "\\frac{dx}{dt} = \\frac{x^2 + t^2}{tx}",
              answerShort: "同次形",
              solutionSteps: [
                { text: "$\\frac{x}{t} + \\frac{t}{x} = u + \\frac{1}{u}$ となるので", latex: "\\text{同次形}" }
              ],
              rubric: ["「同次形」と答えている（5点）"]
            },
            {
              label: "(3)",
              points: 5,
              prompt: "変数分離形か同次形かどちらでもないか答えよ。",
              latex: "\\frac{dx}{dt} = \\frac{x}{t} + t",
              answerShort: "どちらでもない",
              solutionSteps: [
                { text: "積に分離できず、余分な t があるため x/t だけの式にもならない（1階線形）ので", latex: "\\text{どちらでもない}" }
              ],
              rubric: ["「どちらでもない」と答えている（5点）"]
            }
          ]
        },
        {
          num: "大問 2",
          title: "変数分離形（f'/f 型積分と初期条件）",
          points: 25,
          introLatex: "\\frac{dx}{dt} = \\frac{3t^2}{t^3 + 1} x",
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "公式 ∫ f'(t)/f(t) dt の右辺を積分定数 C を入れて答えよ。",
              latex: "\\int \\frac{f'(t)}{f(t)}\\,dt =",
              answerShort: "log|f(t)| + C",
              solutionSteps: [
                { text: "基本公式", latex: "\\log|f(t)| + C" }
              ],
              rubric: ["log|f(t)| + C を正確に書いた（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "不定積分を求めよ。",
              latex: "\\int \\frac{3t^2}{t^3 + 1}\\,dt",
              answerShort: "log|t³ + 1| + C",
              solutionSteps: [
                { text: "$(t^3 + 1)' = 3t^2$ なので", latex: "\\int \\frac{(t^3+1)'}{t^3+1}\\,dt = \\log|t^3 + 1| + C" }
              ],
              rubric: ["分子が分母の微分であることに触れ log|t³ + 1| + C を書いた（5点）"]
            },
            {
              label: "(3)",
              points: 10,
              prompt: "一般解を求めよ。",
              latex: "\\frac{dx}{dt} = \\frac{3t^2}{t^3 + 1} x",
              answerShort: "x = A(t³ + 1)",
              solutionSteps: [
                { text: "変数分離して積分すると", latex: "\\int \\frac{1}{x}\\,dx = \\int \\frac{3t^2}{t^3+1}\\,dt \\implies \\log|x| = \\log|t^3+1| + C" },
                { text: "対数をまとめて $\\pm e^C = A$ とおくと", latex: "\\log\\left|\\frac{x}{t^3+1}\\right| = C \\implies x = A(t^3 + 1)" }
              ],
              rubric: ["変数分離と積分（3点）", "log|x/(t³+1)| = C と A = ±e^C の明記（4点）", "一般解 x = A(t³ + 1)（3点）"]
            },
            {
              label: "(4)",
              points: 5,
              prompt: "初期条件「t = 1 のとき x = 6」を満たす特殊解を求めよ。",
              latex: "t = 1 \\text{ のとき } x = 6",
              answerShort: "x = 3(t³ + 1)",
              solutionSteps: [
                { text: "代入すると $6 = A(1^3 + 1) = 2A \\implies A = 3$。よって", latex: "x = 3(t^3 + 1)" }
              ],
              rubric: ["A = 3 の導出（3点）", "特殊解 x = 3(t³ + 1)（2点）"]
            }
          ]
        },
        {
          num: "大問 3",
          title: "1階線形微分方程式（定数変化法＋部分積分）",
          points: 20,
          introLatex: "\\frac{dx}{dt} + x\\tan t = t\\cos^2 t",
          subQuestions: [
            {
              label: "(1)",
              points: 10,
              prompt: "斉次形 dx/dt + x tan t = 0 の一般解を求めよ。",
              latex: "\\frac{dx}{dt} + x\\tan t = 0",
              answerShort: "x = A cos t",
              solutionSteps: [
                { text: "変数分離すると", latex: "\\int \\frac{1}{x}\\,dx = -\\int \\frac{\\sin t}{\\cos t}\\,dt = \\int \\frac{(\\cos t)'}{\\cos t}\\,dt" },
                { text: "積分して対数をまとめると", latex: "\\log|x| = \\log|\\cos t| + C \\implies \\log\\left|\\frac{x}{\\cos t}\\right| = C \\implies x = A\\cos t \\ (A = \\pm e^C)" }
              ],
              rubric: ["負号と (cos t)' = -sin t の処理が正確（5点）", "x = A cos t を導出（5点）"]
            },
            {
              label: "(2)",
              points: 10,
              prompt: "定数変化法により元の式の一般解を求めよ。",
              latex: "\\frac{dx}{dt} + x\\tan t = t\\cos^2 t",
              answerShort: "x = (t sin t + cos t + C) cos t",
              solutionSteps: [
                { text: "$x = A(t)\\cos t$ とおくと $\\frac{dx}{dt} = A'\\cos t - A\\sin t$。代入して", latex: "A'\\cos t - A\\sin t + A\\cos t\\cdot\\frac{\\sin t}{\\cos t} = t\\cos^2 t \\implies A' = t\\cos t" },
                { text: "瞬間部分積分で A(t) を求めると", latex: "A(t) = \\int t\\cos t\\,dt = t\\sin t + \\cos t + C" },
                { text: "よって一般解は", latex: "x = (t\\sin t + \\cos t + C)\\cos t" }
              ],
              rubric: ["A' = t cos t を導いた（4点）", "A(t) = t sin t + cos t + C の部分積分が正確（4点）", "cos t を掛けて一般解とした（2点）"]
            }
          ]
        },
        {
          num: "大問 4",
          title: "同次形微分方程式（u = x/t）",
          points: 20,
          introLatex: "\\frac{dx}{dt} + 2\\frac{x}{t} = \\frac{3x^2 + t^2}{xt} \\quad \\cdots \\text{★}",
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "u = x/t とおく時、右辺を u の式で表せ。",
              latex: "\\frac{3x^2 + t^2}{xt}",
              answerShort: "(3u² + 1)/u または 3u + 1/u",
              solutionSteps: [
                { text: "x = ut を代入して約分すると", latex: "\\frac{3u^2 + 1}{u} = 3u + \\frac{1}{u}" }
              ],
              rubric: ["途中式とともに 3u + 1/u を導いた（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "元の微分方程式★を u の微分方程式に直せ。",
              latex: "\\frac{dx}{dt} + 2\\frac{x}{t} = \\frac{3x^2 + t^2}{xt}",
              answerShort: "(du/dt)t = 1/u",
              solutionSteps: [
                { text: "$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ を代入すると", latex: "\\frac{du}{dt}t + u + 2u = 3u + \\frac{1}{u} \\implies \\frac{du}{dt}t = \\frac{1}{u}" }
              ],
              rubric: ["(du/dt)t = 1/u を正しく導いた（5点）"]
            },
            {
              label: "(3)",
              points: 10,
              prompt: "一般解を求めよ。",
              latex: "",
              answerShort: "x² = 2t²(log|t| + C)",
              solutionSteps: [
                { text: "変数分離して積分すると", latex: "\\int u\\,du = \\int \\frac{1}{t}\\,dt \\implies \\frac{1}{2}u^2 = \\log|t| + C" },
                { text: "$u = \\frac{x}{t}$ を戻して整理すると", latex: "\\frac{x^2}{2t^2} = \\log|t| + C \\implies x^2 = 2t^2(\\log|t| + C)" }
              ],
              rubric: ["積分 (1/2)u² = log|t| + C（5点）", "u = x/t を戻して x² = 2t²(log|t| + C)（5点）"]
            }
          ]
        },
        {
          num: "大問 5",
          title: "ニュートンの冷却の法則（温度上昇版・応用）",
          points: 20,
          introText: "冷蔵庫から取り出した 4° の飲み物を室温 28° の部屋に放置した時、飲み物の温度の上昇する割合は、室温と飲み物の温度の差に比例する。時刻 t の温度を x(t)、比例定数を k (k > 0) とする。",
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "この現象を微分方程式で表せ。（答えのみ可。ヒント：「温度の上昇する割合（変化率）」は dx/dt である。）",
              latex: "",
              answerShort: "dx/dt = k(28 - x)",
              solutionSteps: [
                { text: "温度が上昇（$\\frac{dx}{dt} > 0$）し、$28 - x > 0$ なので", latex: "\\frac{dx}{dt} = k(28 - x) \\quad (= -k(x - 28))" }
              ],
              rubric: ["dx/dt = k(28 - x) または -k(x - 28)（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "(1) の微分方程式の一般解を求めよ。",
              latex: "",
              answerShort: "x = 28 + Ae^(-kt)",
              solutionSteps: [
                { text: "変数分離して積分すると $\\log|x - 28| = -kt + C$ より", latex: "x = 28 + Ae^{-kt} \\quad (A = \\pm e^C)" }
              ],
              rubric: ["途中式と x = 28 + Ae^(-kt)（5点）"]
            },
            {
              label: "(3)",
              points: 5,
              prompt: "初期条件「t = 0 の時、x = 4」を満たす特殊解を求めよ。",
              latex: "t = 0 \\text{ のとき } x = 4",
              answerShort: "x = 28 - 24e^(-kt)",
              solutionSteps: [
                { text: "$4 = 28 + A \\implies A = -24$。よって", latex: "x = 28 - 24e^{-kt}" }
              ],
              rubric: ["A = -24 の導出と特殊解 x = 28 - 24e^(-kt)（5点）"]
            },
            {
              label: "(4)",
              points: 5,
              prompt: "3分後に飲み物は 16° だった。9分後には何度になっているか？",
              latex: "x(3) = 16 \\implies x(9) = \\ ?",
              answerShort: "25°",
              solutionSteps: [
                { text: "$t = 3,\\ x = 16$ を代入すると", latex: "16 = 28 - 24e^{-3k} \\implies 24e^{-3k} = 12 \\implies e^{-3k} = \\frac{1}{2}" },
                { text: "$t = 9$ のとき $e^{-9k} = (e^{-3k})^3 = \\frac{1}{8}$ より", latex: "x(9) = 28 - 24 \\cdot \\frac{1}{8} = 28 - 3 = 25^\\circ" }
              ],
              rubric: ["e^(-3k) = 1/2 を求めた（2点）", "e^(-9k) = (1/2)³ = 1/8 から 25° を導いた（3点）"]
            }
          ]
        }
      ]
    }
  ],

  // ==========================================================================
  // 4. 必須公式フラッシュカード（課題No.1〜5＋過去問の暗記必須項目）
  // ==========================================================================
  flashcards: [
    {
      id: "fc-1",
      category: "対数・絶対値",
      frontTitle: "対数の定義（課題No.3 独自1）",
      frontLatex: "a^b = M \\iff b = \\ ?",
      backLatex: "b = \\log_a M",
      tip: "変数分離で log|x| = t³ + C から |x| = e^(t³+C) に直す根幹ルール。"
    },
    {
      id: "fc-2",
      category: "対数・絶対値",
      frontTitle: "絶対値の外し方（課題No.3 独自2）",
      frontLatex: "|a| = b \\iff a = \\ ?",
      backLatex: "a = \\pm b",
      tip: "|x| = e^C e^(t³) ⇒ x = ±e^C e^(t³) = A e^(t³) の1ステップを省略しない。"
    },
    {
      id: "fc-3",
      category: "対数・絶対値",
      frontTitle: "対数の指数法則（課題No.3 独自3）",
      frontLatex: "\\log_a M^p = \\ ?",
      backLatex: "p \\log_a M",
      tip: "2 log|t| = log|t²| と逆向きに使う場面が超多い（課題No.4 問3(2)など）。"
    },
    {
      id: "fc-4",
      category: "積分公式",
      frontTitle: "分数の最重要積分（過去問 2(1)）",
      frontLatex: "\\int \\frac{f'(t)}{f(t)}\\,dt = \\ ?",
      backLatex: "\\log|f(t)| + C",
      tip: "絶対値 |f(t)| と積分定数 +C を絶対に落とさないこと。"
    },
    {
      id: "fc-5",
      category: "積分公式",
      frontTitle: "tan t の積分（過去問 2(2)）",
      frontLatex: "\\int \\tan t\\,dt = \\ ?",
      backLatex: "-\\log|\\cos t| + C",
      tip: "tan t = sin t / cos t = -(cos t)' / cos t だからマイナスがつく。"
    },
    {
      id: "fc-6",
      category: "積分公式",
      frontTitle: "cot t の積分（過去問 3(1)）",
      frontLatex: "\\int \\cot t\\,dt = \\ ?",
      backLatex: "\\log|\\sin t| + C",
      tip: "cot t = cos t / sin t = (sin t)' / sin t なのでこちらはプラス。"
    },
    {
      id: "fc-7",
      category: "解法ルール",
      frontTitle: "同次形の置換セット（課題No.5・過去問4）",
      frontLatex: "u = \\frac{x}{t} \\implies x = \\ ?,\\quad \\frac{dx}{dt} = \\ ?",
      backLatex: "x = ut,\\quad \\frac{dx}{dt} = \\frac{du}{dt}t + u",
      tip: "積の微分 (ut)' = u't + u·1。必ず最初にこの3点セットを書いてから代入。"
    },
    {
      id: "fc-8",
      category: "定義（文章題）",
      frontTitle: "一般解・特殊解・特異解の違い（課題No.2 独自2）",
      frontLatex: "\\text{「特異解」とは何か？}",
      backLatex: "\\text{一般解の任意定数にどんな値を代入しても得られない解}",
      tip: "非線形微分方程式に多く現れる。よって「一般解が全ての解を表すわけではない」。"
    },
    {
      id: "fc-9",
      category: "定義（文章題）",
      frontTitle: "斉次形と非斉次形（課題No.4 独自1）",
      frontLatex: "\\frac{dx}{dt} + P(t)x = q(t) \\text{ が斉次形となる条件は？}",
      backLatex: "q(t) = 0 \\quad \\left(\\frac{dx}{dt} + P(t)x = 0\\right)",
      tip: "定数変化法ではまず右辺を 0 にした斉次形を変数分離で解く。"
    },
    {
      id: "fc-10",
      category: "積分公式",
      frontTitle: "1/cos²t と 1/x² の積分（課題No.3 問5(4)）",
      frontLatex: "\\int \\frac{1}{\\cos^2 t}\\,dt,\\quad \\int \\frac{1}{x^2}\\,dx",
      backLatex: "\\tan t + C,\\quad -\\frac{1}{x} + C",
      tip: "∫(1/x²)dx を log|x²| と誤答するミスが最多。x⁻² なので -x⁻¹。"
    }
  ],

  // ==========================================================================
  // 5. 鈴木先生流「瞬間部分積分（+, - と ↓, ↑ の表）」インタラクティブ・ラボ
  // 課題No.1(4), 課題No.2(4), 課題No.3(1), 過去問大問3(2) の4つを収録。
  // ==========================================================================
  tabularIntegrals: [
    {
      id: "tab-1",
      source: "令和3年度 過去問 大問3(2) ",
      title: "∫ t sin t dt",
      integralLatex: "\\int t \\sin t\\,dt",
      type: "terminating",
      note: "左列（微分）が 0 になるまで進め、斜め（↘）に符号付きで掛けるだけ。",
      rows: [
        { sign: "+", left: "t", right: "\\sin t", product: null },
        { sign: "-", left: "1", right: "-\\cos t", product: "(+1)(t)(-\\cos t) = -t\\cos t" },
        { sign: "+", left: "0", right: "-\\sin t", product: "(-1)(1)(-\\sin t) = +\\sin t" }
      ],
      resultLatex: "\\int t\\sin t\\,dt = -t\\cos t + \\sin t + C"
    },
    {
      id: "tab-2",
      source: "課題No.1 問題4(4)",
      title: "∫₀^(π/6) x sin 2x dx",
      integralLatex: "\\int_0^{\\frac{\\pi}{6}} x \\sin 2x\\,dx",
      type: "terminating",
      note: "sin 2x を積分するたびに係数 1/2 が掛かることに注意。",
      rows: [
        { sign: "+", left: "x", right: "\\sin 2x", product: null },
        { sign: "-", left: "1", right: "-\\frac{1}{2}\\cos 2x", product: "-\\frac{1}{2}x\\cos 2x" },
        { sign: "+", left: "0", right: "-\\frac{1}{4}\\sin 2x", product: "+\\frac{1}{4}\\sin 2x" }
      ],
      resultLatex: "\\left[-\\frac{1}{2}x\\cos 2x + \\frac{1}{4}\\sin 2x\\right]_0^{\\frac{\\pi}{6}} = -\\frac{\\pi}{24} + \\frac{\\sqrt{3}}{8}"
    },
    {
      id: "tab-3",
      source: "課題No.2 問題5(4)",
      title: "∫₀^(π/3) x² cos 2x dx（3段パターン）",
      integralLatex: "\\int_0^{\\frac{\\pi}{3}} x^2 \\cos 2x\\,dx",
      type: "terminating",
      note: "x² は3回微分して 0 になる。通常の部分積分を2回やるより圧倒的に速く符号ミスしない。",
      rows: [
        { sign: "+", left: "x^2", right: "\\cos 2x", product: null },
        { sign: "-", left: "2x", right: "\\frac{1}{2}\\sin 2x", product: "+\\frac{1}{2}x^2\\sin 2x" },
        { sign: "+", left: "2", right: "-\\frac{1}{4}\\cos 2x", product: "+\\frac{1}{2}x\\cos 2x" },
        { sign: "-", left: "0", right: "-\\frac{1}{8}\\sin 2x", product: "-\\frac{1}{4}\\sin 2x" }
      ],
      resultLatex: "\\left[\\frac{1}{2}x^2\\sin 2x + \\frac{1}{2}x\\cos 2x - \\frac{1}{4}\\sin 2x\\right]_0^{\\frac{\\pi}{3}} = \\frac{\\sqrt{3}\\pi^2}{36} - \\frac{\\pi}{12} - \\frac{\\sqrt{3}}{8}"
    },
    {
      id: "tab-4",
      source: "課題No.3 問題7(1)",
      title: "∫₁ᵉ x log x dx（途中で横にかける形）",
      integralLatex: "\\int_1^e x \\log x\\,dx",
      type: "stop_horizontal",
      note: "log x は微分しても 0 にならない。そこで左列に log x、右列に x を置き、1段進めたら「横にかけて積分」する（課題No.3解答例の重要テクニック）。",
      rows: [
        { sign: "+", left: "\\log x", right: "x", product: null },
        { sign: "-", left: "\\frac{1}{x}", right: "\\frac{1}{2}x^2", product: "+\\frac{1}{2}x^2\\log x \\quad (\\text{斜め})", horizontal: "-\\int \\frac{1}{x}\\cdot\\frac{1}{2}x^2\\,dx = -\\frac{1}{2}\\int x\\,dx \\quad (\\text{横})" }
      ],
      resultLatex: "\\left[\\frac{1}{2}x^2\\log x\\right]_1^e - \\frac{1}{2}\\left[\\frac{1}{2}x^2\\right]_1^e = \\frac{1}{2}e^2 - \\frac{1}{4}(e^2 - 1) = \\frac{e^2 + 1}{4}"
    }
  ]
};


// ============================================================================
// かみ砕き解説データ（ヒント・「なぜこう変形する？」詳細解説・具体例）
// ============================================================================
window.CALC3_EXPLANATIONS = {
  // ---------- 1. 型判別 16問の「2ステップ判定チェック」 ----------
  classifyChecks: {
    "cls-1": {
      sepCheck: "掛け算 $f(t)g(x)$ にしようとしても、引き算 $\\frac{x}{t} - \\frac{t}{x}$ に共通因数がなく分離できない（×）",
      homCheck: "$x = ut$ を代入すると $\\frac{ut}{t} - \\frac{t}{ut} = u - \\frac{1}{u}$ となり、$t$ が完全に約分で消える（○ → 同次形）"
    },
    "cls-2": {
      sepCheck: "2つの項の両方に $x$ があるので、$x$ でくくると $\\left(4 + \\frac{1}{t}\\right) \\cdot x$ と「$t$ だけの式 × $x$ だけの式」になる（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れると $4ut + u$ となり $t$ が残るので同次形ではない（×）"
    },
    "cls-3": {
      sepCheck: "分母がどちらも $t$ なので、$\\frac{1}{t}$ でくくると $\\frac{1}{t} \\cdot (4 + x)$ と「$t$ だけの式 × $x$ だけの式」になる（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れると $\\frac{4}{t} + u$ となり、$\\frac{4}{t}$ の $t$ が消えないので同次形ではない（×）"
    },
    "cls-4": {
      sepCheck: "もともと $(3t^2) \\times (x)$ の掛け算の形そのまま（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れると $3t^3 u$ で $t$ が残る（×）"
    },
    "cls-5": {
      sepCheck: "指数の引き算は割り算・掛け算に分解できる：$e^{t-x} = e^t \\cdot e^{-x}$。これで「$t$ だけ × $x$ だけ」になる（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れても $e^{t(1-u)}$ で $t$ が消えない（×）"
    },
    "cls-6": {
      sepCheck: "$x$ と $e^t$ の足し算で共通因数がなく、掛け算に分けられない（×）",
      homCheck: "$x = ut$ を入れても $ut + e^t$ となり $t$ が消えない（×）→ 両方×なので「どちらでもない」（1階線形・定数変化法で解く）"
    },
    "cls-7": {
      sepCheck: "分子が $3x^2 - t^2$ の引き算で、$t$ と $x$ の積に分解できない（×）",
      homCheck: "$x = ut$ を入れると $\\frac{3u^2t^2 - t^2}{2t^2u} = \\frac{t^2(3u^2-1)}{2t^2u} = \\frac{3u^2-1}{2u}$ となり、$t^2$ が約分で完全に消える（○ → 同次形）"
    },
    "cls-8": {
      sepCheck: "足し算でくくれず、$e^{-x/t}$ も $t$ と $x$ の積に分けられない（×）",
      homCheck: "$x = ut$ を入れると $u + e^{-u}$ となり、$t$ が一切残らない（○ → 同次形）"
    },
    "cls-9": {
      sepCheck: "$\\frac{x}{t} + t$ は共通因数でくくれず積にならない（×）",
      homCheck: "$x = ut$ を入れると $u + t$ となり、後ろの $+t$ が消えない（×）→ 分子の次数が $x$（1次）と $t^2$（2次）でズレているため「どちらでもない」"
    },
    "cls-10": {
      sepCheck: "$1 - \\frac{x}{t}$ は足し算・引き算のままで、$(t\\text{だけ}) \\times (x\\text{だけ})$ にできない（×）",
      homCheck: "$x = ut$ を入れると $\\frac{t - ut}{t} = 1 - u$ となり $t$ が完全に消える（○ → 同次形）"
    },
    "cls-11": {
      sepCheck: "分子の $x$ を横に外せば $\\frac{2t}{t^2+1} \\cdot x$ と「$t$ だけの式 × $x$ だけの式」になる（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れると $\\frac{2t^2 u}{t^2+1}$ で $t^2$ が約分しきれず残る（×）"
    },
    "cls-12": {
      sepCheck: "両方の項に $2t$ が入っているのでくくると $2t \\cdot (1 - x)$ と綺麗に積に分かれる（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れると $2t - 2t^2u$ で $t$ が残る（×）"
    },
    "cls-13": {
      sepCheck: "分数と引き算が混ざり、$(t\\text{だけ}) \\times (x\\text{だけ})$ にくくれない（×）",
      homCheck: "$x = ut$ を入れると $\\frac{4u^2t^2 - t^2}{ut^2} - 3u = 4u - \\frac{1}{u} - 3u = u - \\frac{1}{u}$ となり $t$ が完全に消える（○ → 同次形）"
    },
    "cls-14": {
      sepCheck: "$x + t$ は共通因数がないので掛け算にできない（×）",
      homCheck: "$x = ut$ を入れると $ut + t = t(u + 1)$ となり $t$ が消えない（×）→「どちらでもない」（1階線形 $\\frac{dx}{dt} - x = t$ として解く）"
    },
    "cls-15": {
      sepCheck: "2乗を分母・分子に分けると $\\frac{1}{\\cos^2 t} \\cdot x^2$ と「$t$ だけの式 × $x$ だけの式」になる（○ → 変数分離形）",
      homCheck: "$x = ut$ を入れると $\\frac{u^2t^2}{\\cos^2 t}$ で $t$ が消えない（×）"
    },
    "cls-16": {
      sepCheck: "$x\\cot t$ と $t\\sin^2 t$ の足し算で、共通因数がないため積にできない（×）",
      homCheck: "$x = ut$ を入れても $ut\\cot t + t\\sin^2 t$ となり $t$ が消えない（×）→「どちらでもない」（1階線形・定数変化法）"
    }
  },

  // ---------- 2. 単元演習 19問の「ステップ別ヒント」＆「解答例1行ごとのくわしい解説」 ----------
  stepDetails: {
    "sp-1-1": {
      hints: [
        "文字 $C$ は「ただの定数（数字と同じ扱い）」なのでそのまま前に残し、$t^2$ だけを $t$ で微分します。",
        "「微分方程式を作る」＝「$C$ を式から消す」ことです。元の式 $x = Ct^2$ を $C = \\cdots$ の形に変形して、Step 1 の式に代入しましょう。"
      ],
      lineExplains: [
        "$t^2$ を $t$ で微分すると $2t$。$C$ は定数なのでそのまま掛かります。",
        "微分方程式には任意定数 $C$ を残してはいけません。元の式 $x = Ct^2$ の両辺を $t^2$ で割って $C = \\frac{x}{t^2}$ を作り、$2Ct$ の $C$ に入れ替えて $t$ を1つ約分しています。",
        "これで $C$ が消え、$x, t, \\frac{dx}{dt}$ だけの式（微分方程式）が完成です。"
      ]
    },
    "sp-1-2": {
      hints: [
        "分数のまま微分するより、$\\frac{1}{t} = t^{-1}$ と負の指数に直してから $(t^n)' = nt^{n-1}$ を使うとミスしにくいです。",
        "元の式 $x = \\frac{C}{t}$ の両辺に $t$ を掛けると $C = xt$ になります。これを Step 1 の式に代入しましょう。"
      ],
      lineExplains: [
        "$(t^{-1})' = -1 \\cdot t^{-1-1} = -t^{-2}$ を使っています。指数 $-1$ が前に出て、指数が1減って $-2$ になります。",
        "$C = xt$ を代入すると $-xt \\cdot t^{-2}$。$t^1 \\cdot t^{-2} = t^{-1} = \\frac{1}{t}$ なので $-\\frac{x}{t}$ になります。",
        "任意定数 $C$ が消えたのでこれで完成です。"
      ]
    },
    "sp-1-3": {
      hints: [
        "「時刻 $t$ が少し増えたとき、温度 $x$ がどれくらい増えるか」という変化率（上昇する割合）は微分係数で表します。",
        "冷たい物体が室温 $20^\\circ$ に近づくので「温度は上昇（$\\frac{dx}{dt} > 0$）」します。今 $x < 20$ なので、$20 - x$ と $x - 20$ のどちらがプラスになるか考えましょう。"
      ],
      lineExplains: [
        "問題文の「温度の上昇する割合」を数式に翻訳したものが $\\frac{dx}{dt}$ です。テストではどの部分が変化率かを言葉で書いておくと確実です。",
        "$k > 0$ で、物体は室温より冷たい（$x < 20$）ので $20 - x > 0$ です。よって $k(20 - x) > 0$ となり、$\\frac{dx}{dt} > 0$（温度が上がる）という現象と符号が一致します。"
      ]
    },
    "sp-2-1": {
      hints: [
        "$(t + C)$ と $e^t$ の「掛け算」なので、積の微分公式 $(fg)' = f'g + fg'$ を使います。",
        "$t = 1, x = 2$ をそのまま $x = (t + C)e^t$ に当てはめ、両辺を $e^1 (= e)$ で割って $C$ を求めます。"
      ],
      lineExplains: [
        "積の微分公式 $(fg)' = f'g + fg'$ を適用しています。$(t+C)' = 1$、$(e^t)' = e^t$ です。すると後半の $(t+C)e^t$ が元の $x$ そのものになっているので $x$ に置き換えます。",
        "「$t=1$ のとき $x=2$」とは、$x$ に $2$、$t$ に $1$ を入れるという意味です。$2 = (1+C)e$ の両辺を $e$ で割って $1$ を移項します。",
        "求めた $C = \\frac{2}{e} - 1$ を元の一般解 $x = (t+C)e^t$ の $C$ に戻せば特殊解になります。"
      ]
    },
    "sp-2-2": {
      hints: [
        "一般解 $x = (C - 15)e^{-kt} + 15$ に $t = 0, x = 50$ を入れます。$e^0 = 1$ になるのがポイントです。",
        "教科書 p.102 の3種類の解（一般解・特殊解・特異解）の定義を思い出しましょう。任意定数に何を入れても出てこない「例外的な解」です。"
      ],
      lineExplains: [
        "$e^0 = 1$ なので $(C - 15) \\cdot 1 + 15 = 50$。両辺から $15$ を引いて $C - 15 = 35$、よって $C = 50$ です。",
        "求めた $C = 50$ を一般解に戻し、括弧の中 $50 - 15 = 35$ を計算して整理します。",
        "たとえば $y' = \\sqrt{y}$ の一般解は放物線群ですが、$y = 0$ は任意定数に何を入れても得られない「特異解」になります。一般解が必ずしも全ての解を含むわけではありません。"
      ]
    },
    "sp-3-1": {
      hints: [
        "$x$ を左辺（分母）、$dt$ を右辺へ移して両辺に $\\int$ をつけます。右辺の分子 $2t$ は、分母 $t^2+1$ を微分した形になっています！",
        "右辺の $\\log|t^2+1|$ を左辺へ移項し、「$\\log A - \\log B = \\log\\frac{A}{B}$」で1つの $\\log$ にまとめてから、$e^C$ の形にします。"
      ],
      lineExplains: [
        "変数分離の基本操作です：$\\frac{dx}{dt} = \\frac{2t}{t^2+1}x$ の両辺を $x$ で割り、$dt$ を掛けて「左辺は $x$ だけ、右辺は $t$ だけ」に分けて積分記号をつけます。",
        "左辺は公式 $\\int \\frac{1}{x}dx = \\log|x|$。右辺は $(t^2+1)' = 2t$ なので公式 $\\int \\frac{f'(t)}{f(t)}dt = \\log|f(t)|$ がそのまま使えます（積分定数 $C$ は片方だけでOK）。",
        "対数の引き算ルール「$\\log A - \\log B = \\log\\frac{A}{B}$」を使って、2つある $\\log$ を1つに合体させます。",
        "微積の $\\log$ は底が $e$ です。対数の定義「$\\log_e M = C \\iff M = e^C$」で $\\log$ を外し、さらに絶対値「$|a| = b \\iff a = \\pm b$」で絶対値を外します。",
        "$\\pm e^C$ は $0$ 以外の任意の定数を表すので、スッキリさせるために1文字 $A$ と置き直し、両辺に $(t^2+1)$ を掛けて $x =$ の形にします。"
      ]
    },
    "sp-3-2": {
      hints: [
        "左辺の $\\frac{1}{x^2}$ は $x^{-2}$ と見ます。$\\int x^n dx = \\frac{1}{n+1}x^{n+1}$ に $n = -2$ を当てはめましょう（$\\log$ ではありません！）。",
        "$-\\frac{1}{x} = \\tan t + C$ は「$-\\frac{1}{x} = \\frac{\\tan t + C}{1}$」と考え、両辺の上下をひっくり返してマイナスを右辺に移します。"
      ],
      lineExplains: [
        "両辺を $x^2$ で割り、$dt$ を掛けて変数を分離します。$(\\frac{x}{\\cos t})^2 = \\frac{x^2}{\\cos^2 t}$ です。",
        "左辺：$\\int x^{-2}dx = \\frac{1}{-2+1}x^{-1} = -\\frac{1}{x}$。右辺：$(\tan t)' = \\frac{1}{\\cos^2 t}$ の逆なので $\\tan t + C$ になります。",
        "両辺に $-1$ を掛けて $\\frac{1}{x} = -(\\tan t + C)$ とし、さらに両辺の逆数をとっています。分母全体 $(\\tan t + C)$ をひと塊でひっくり返すのがポイントです。"
      ]
    },
    "sp-3-3": {
      hints: [
        "まず指数法則で $e^{t-x} = e^t \\cdot e^{-x} = \\frac{e^t}{e^x}$ と分けます。両辺に $e^x$ と $dt$ を掛ければ変数分離できます。",
        "積分すると $e^x = e^t + C$ になります。これに $t = 0, x = 0$ を入れて $C$ を求めましょう（$e^0 = 1$）。"
      ],
      lineExplains: [
        "$e^{t-x} = \\frac{e^t}{e^x}$ なので、両辺に $e^x$ を掛けると左辺が $e^x dx$、右辺が $e^t dt$ になります。$e^x$ の積分はそのまま $e^x$ です。",
        "$t = 0, x = 0$ を入れると $e^0 = e^0 + C$、つまり $1 = 1 + C$ となり $C = 0$ が求まります。",
        "$e^x = e^t$ なので、指数の肩どうしが等しくなり $x = t$ となります。"
      ]
    },
    "sp-3-4": {
      hints: [
        "変数分離すると $\\log|x| = -\\log|t| + C$ になります。右辺の $-\\log|t|$ を左辺へ移項すると足し算になり、「$\\log A + \\log B = \\log(AB)$」でまとまります。",
        "一般解 $xt = A$ に $t = 1, x = 2$ を代入して $A$ を求め、最後に $x =$ の形にします。",
        "対数の定義は「$a^b = M \\iff b = \\log_a M$」です。「$a$ を何乗したら $1$ になるか？」を式で書けばOKです。"
      ],
      lineExplains: [
        "両辺を $x$ で割り、$dt$ を掛けて積分します。右辺のマイナスは積分の外に出して $-\\int \\frac{1}{t}dt = -\\log|t|$ です。",
        "$-\\log|t|$ を左辺に移すと $+\\log|t|$。対数の足し算ルール「$\\log|x| + \\log|t| = \\log|xt|$」で1つにまとめ、対数の定義と絶対値の外し方で $xt = \\pm e^C = A$ とします。",
        "$t=1, x=2$ を $xt = A$ に入れると $2 \\times 1 = A$ より $A = 2$。両辺を $t$ で割って $x = \\frac{2}{t}$ です。",
        "0乗すると何でも1になる（$a^0 = 1$）という事実を、対数の定義 $a^b = M \\iff b = \\log_a M$ に当てはめるだけで $0 = \\log_a 1$ が説明できます。"
      ]
    },
    "sp-4-1": {
      hints: [
        "定数変化法のStep 1は「右辺を $0$ にした式（斉次形）」を変数分離で解くことです。$\\frac{dx}{dt} = -2tx$ を解きましょう。",
        "Step 2は定数 $A$ を関数 $A(t)$ に変えて $x = A(t)e^{-t^2}$ を積の微分し、元の式に代入します。このとき $A$ を含む項は必ず消えて $A' e^{-t^2} = 2t$ だけ残ります。",
        "Step 3は $A' = 2t e^{t^2}$ を積分します。$(e^{t^2})' = 2t e^{t^2}$ に気づくと一瞬です！求めた $A(t)$ を最後に $x = A(t)e^{-t^2}$ へ戻すのを忘れずに。"
      ],
      lineExplains: [
        "まず右辺を $0$ にした斉次形を変数分離で解きます。$\\int 2t\\,dt = t^2$ にマイナスがついて $-t^2 + C$。対数と絶対値を外して $x = Ae^{-t^2}$ を得ます。",
        "ここから定数変化法です。$A$ を $t$ の関数 $A(t)$ に変え、積の微分 $(fg)' = f'g + fg'$ と合成関数の微分 $(e^{-t^2})' = -2t e^{-t^2}$ を使って $\\frac{dx}{dt}$ を計算します。",
        "元の式 $\\frac{dx}{dt} + 2tx = 2t$ に代入すると、$-2tAe^{-t^2}$ と $+2tAe^{-t^2}$ が綺麗に打ち消し合って消えます！残った $A'e^{-t^2} = 2t$ の両辺に $e^{+t^2}$ を掛けて $A' = 2te^{t^2}$ とします。",
        "$(e^{t^2})' = 2te^{t^2}$ の逆演算（または $s = t^2$ と置換して $ds = 2t\\,dt$）なので、$\\int 2te^{t^2}dt = e^{t^2} + C$ になります。",
        "求めた $A(t)$ を $x = A(t)e^{-t^2}$ に戻して展開します。$e^{t^2} \\cdot e^{-t^2} = e^0 = 1$ になるので $1 + Ce^{-t^2}$ と綺麗に整理されます。"
      ]
    },
    "sp-4-2": {
      hints: [
        "斉次形 $\\frac{dx}{dt} = -x\\sin t$ を変数分離します。$\\int \\sin t\\,dt = -\\cos t$ なので、前のマイナスと打ち消し合って「$+\\cos t$」になる点に注意！",
        "$x = A(t)e^{\\cos t}$ を元の式に代入すると $A' e^{\\cos t} = 2t e^{\\cos t}$ になり、両辺の $e^{\\cos t}$ がそのまま約分で消えます。",
        "一般解 $x = (t^2 + C)e^{\\cos t}$ に $t = 0, x = e$ を代入します。$\\cos 0 = 1$ なので $e^{\\cos 0} = e^1 = e$ です。"
      ],
      lineExplains: [
        "斉次形を変数分離すると $-\\int \\sin t\\,dt = -(-\\cos t) + C = \\cos t + C$。マイナスが2回掛かってプラスになります。",
        "$(e^{\\cos t})' = (-\\sin t)e^{\\cos t}$ より、積の微分をして元の式へ代入すると $A$ の項が打ち消し合います。両辺を $e^{\\cos t}$ で割ると $A' = 2t$ だけが残ります。",
        "$A' = 2t$ を積分して $A(t) = t^2 + C$。これを $x = A(t)e^{\\cos t}$ に戻したものが一般解です。",
        "$t = 0$ のとき $\\cos 0 = 1$ なので $e^{\\cos 0} = e^1 = e$。よって $e = C \\cdot e$ の両辺を $e$ で割ると $C = 1$ です。",
        "求めた $C = 1$ を一般解に戻せば特殊解が完成します。"
      ]
    },
    "sp-4-3": {
      hints: [
        "斉次形 $\\frac{dx}{dt} = \\frac{2}{t}x$ を変数分離すると $\\log|x| = 2\\log|t| + C$ になります。対数の性質「$p\\log M = \\log M^p$」を使って $2\\log|t| = \\log|t^2|$ に直してからまとめましょう！",
        "$x = A(t)t^2$ を元の式に代入すると $A' t^2 = t$ になります。両辺を $t^2$ で割ると $A' = \\frac{1}{t}$ です。",
        "一般解 $x = (\\log|t| + C)t^2$ に $t = 1, x = -1$ を代入します（$\\log 1 = 0$）。"
      ],
      lineExplains: [
        "$2\\log|t|$ のままでは $\\log|x|$ と合体できないため、公式 $p\\log M = \\log M^p$ で係数 $2$ を中に入れて $\\log|t^2|$ に変形するのが最大のポイントです。",
        "$\\log|x| - \\log|t^2| = \\log|\\frac{x}{t^2}| = C$ から対数と絶対値を外し、$x = At^2$ を得ます。",
        "$x = A(t)t^2$ を積の微分して元の式に入れると $+2tA$ と $-\\frac{2}{t}At^2 (= -2tA)$ が打ち消し合います。残った $A't^2 = t$ から $A' = \\frac{1}{t}$、積分して $A(t) = \\log|t| + C$ です。",
        "$\\log 1 = 0$、$1^2 = 1$ なので、$-1 = (0 + C) \\times 1 = C$ より $C = -1$ がすぐ求まります。",
        "$C = -1$ を一般解の括弧の中に戻します（$t^2$ は括弧全体に掛かるので忘れずに）。"
      ]
    },
    "sp-4-4": {
      hints: [
        "定数変化法の標準形は「$\\frac{dv}{dt}$ の係数が $1$」の形です。まず両辺を質量 $m$ で割ってから斉次形を解きましょう。",
        "斉次形の解 $v = Ae^{-\\frac{k}{m}t}$ を $v = A(t)e^{-\\frac{k}{m}t}$ にして元の式に代入し、$A' = g e^{\\frac{k}{m}t}$ を積分します（係数 $\\frac{m}{k}$ が前に出ます）。",
        "終端速度とは「ずっと長い時間が経ったとき（$t \\to \\infty$）の速度」です。$m, k > 0$ のとき $e^{-\\frac{k}{m}t}$ がどうなるか考えましょう。"
      ],
      lineExplains: [
        "微分方程式の係数 $m$ を消して $\\frac{dv}{dt} + P(t)v = q(t)$ の形に整えます。ここで $P = \\frac{k}{m}$、$q = g$（どちらも定数）です。",
        "斉次形を変数分離すると $\\int \\frac{dv}{v} = -\\int \\frac{k}{m}dt \\implies \\log|v| = -\\frac{k}{m}t + C$ となり、$v = Ae^{-\\frac{k}{m}t}$ を得ます。",
        "定数変化法で代入すると $A'e^{-\\frac{k}{m}t} = g \\implies A' = ge^{\\frac{k}{m}t}$。積分公式 $\\int e^{at}dt = \\frac{1}{a}e^{at}$ に $a = \\frac{k}{m}$ を当てはめると逆数の $\\frac{m}{k}$ が掛かります。",
        "一般解 $v = \\frac{mg}{k} + Ce^{-\\frac{k}{m}t}$ に $t=0, v=0$ を代入すると $0 = \\frac{mg}{k} + C \\implies C = -\\frac{mg}{k}$。これを戻して $\\frac{mg}{k}$ でくくっています。",
        "$\\frac{k}{m} > 0$ なので $t$ を大きくすると指数部分が $-\\infty$ になり、$e^{-\\frac{k}{m}t} \\to 0$。よって速度は一定値 $\\frac{mg}{k}$ に近づきます。"
      ]
    },
    "sp-5-1": {
      hints: [
        "同次形は必ず「$u = \\frac{x}{t} \\implies x = ut \\implies \\frac{dx}{dt} = \\frac{du}{dt}t + u$」と置き換えます。代入後、左辺の $+u$ を右辺へ移項して通分しましょう。",
        "$\\frac{2u}{u^2 - 1}$ は、分子 $2u$ が分母 $u^2-1$ の微分になっているので公式 $\\int \\frac{f'}{f}du = \\log|f|$ でも、部分分数分解でも同じ $\\log|u^2-1|$ になります。",
        "対数をまとめて $\\frac{u^2-1}{t} = A$ とした後、最後に $u = \\frac{x}{t}$ を戻して両辺に $t^2$ を掛けましょう。"
      ],
      lineExplains: [
        "$x = ut$ を $t$ で積の微分すると $(u \\cdot t)' = u' \\cdot t + u \\cdot 1 = \\frac{du}{dt}t + u$ になります。右辺にも $x = ut$ を入れると分母分子の $t^2$ が約分されて $u$ だけの式になります。",
        "左辺の $+u$ を右辺へ移項し、分母 $2u$ で通分します：$u = \\frac{2u^2}{2u}$ なので $\\frac{3u^2-1}{2u} - \\frac{2u^2}{2u} = \\frac{u^2-1}{2u}$ となります。",
        "逆数 $\\frac{2u}{u^2-1}$ を左辺に、$\\frac{1}{t}dt$ を右辺に集めて変数分離します。課題の解答例では部分分数分解 $\\frac{1}{u-1} + \\frac{1}{u+1}$ を使っていますが、結果は $\\log|(u-1)(u+1)| = \\log|u^2-1|$ と同じです。",
        "右辺の $\\log|t|$ を左辺へ移項して $\\log|\\frac{u^2-1}{t}| = C$ とまとめ、対数と絶対値を外して $A = \\pm e^C$ と置きます。",
        "忘れずに $u = \\frac{x}{t}$ を戻します。$u^2 = \\frac{x^2}{t^2}$ なので、$-1$ を移項して両辺に $t^2$ を掛けると $x^2 = t^2(At + 1)$ になります。"
      ]
    },
    "sp-5-2": {
      hints: [
        "$u = \\frac{x}{t}$ とおくと $\\frac{du}{dt}t + u = u + e^{-u}$ となり、両辺の $u$ がそのまま消えます！$e^{-u} = \\frac{1}{e^u}$ なので両辺に $e^u$ を掛けて変数分離しましょう。",
        "初期条件 $t = 1, x = 0$ を $e^{x/t} = \\log|t| + C$ に代入して $C$ を求めた後、対数の定義「$e^b = M \\iff b = \\log M$」で肩の $\\frac{x}{t}$ を下ろします。"
      ],
      lineExplains: [
        "両辺に $+u$ があるのでそのまま消去でき、$\\frac{du}{dt}t = e^{-u} = \\frac{1}{e^u}$。両辺に $e^u$ を掛け、$t$ で割って $dt$ を掛けると変数分離が完了します。",
        "左辺の積分は $e^u$、右辺は $\\log|t| + C$。ここで $u$ を $\\frac{x}{t}$ に戻しておきます。",
        "$t=1, x=0$ を代入すると $\\frac{x}{t} = 0$ なので $e^0 = 1$、$\\log 1 = 0$。よって $1 = 0 + C \\implies C = 1$ です。",
        "指数の肩にある $\\frac{x}{t}$ を取り出すために、対数の定義 $e^b = M \\iff b = \\log M$ を使って $\\frac{x}{t} = \\log(\\log|t| + 1)$ とし、最後に両辺へ $t$ を掛けます。"
      ]
    },
    "sp-5-3": {
      hints: [
        "$u = \\frac{x}{t}$ を代入すると $\\frac{du}{dt}t + u = 1 - u$。左辺の $+u$ を右辺に移項すると $1 - 2u$ になります。",
        "$\\int \\frac{1}{2u - 1}du$ は合成関数の積分で「$u$ の係数 $2$ の逆数 $\\frac{1}{2}$」が前に出ます！その後、分数を消すために両辺を $2$ 倍しましょう。",
        "$(2u - 1)t^2 = A$ の $u$ に $\\frac{x}{t}$ を代入して括弧を展開し、$x =$ の形に整理します。"
      ],
      lineExplains: [
        "$\\frac{t - ut}{t} = \\frac{t(1 - u)}{t} = 1 - u$。左辺の $+u$ を移項して $1 - 2u = -(2u - 1)$ と符号をくくり出すと積分しやすくなります。",
        "$(2u - 1)' = 2$ なので、$\\int \\frac{du}{2u - 1} = \\frac{1}{2}\\log|2u - 1|$ となります（$\\frac{1}{2}$ を落とすミスが非常に多いので要注意！）。",
        "両辺を $2$ 倍すると左辺の $\\frac{1}{2}$ が消え、右辺の $-2\\log|t|$ は対数法則で $-\\log|t^2|$ になります。これを左辺へ移項して掛け算 $\\log|(2u-1)t^2| = C'$ にまとめます。",
        "対数と絶対値を外して $(2u-1)t^2 = A$ とし、$u = \\frac{x}{t}$ を戻して分配法則で展開すると $2xt - t^2 = A$。$-t^2$ を移項して $2t$ で割れば完成です。"
      ]
    },
    "sp-5-4": {
      hints: [
        "$x = ut, \\frac{dx}{dt} = \\frac{du}{dt}t + u$ をそのまま代入すると、全ての項に $t$ が掛かっているので両辺を $t$ で割れます。",
        "$\\int \\frac{du}{u-3} = \\int \\frac{dt}{t}$ を積分して $\\log$ を左辺にまとめ、$u = At + 3$ を得たら $u = \\frac{x}{t}$ を戻しましょう。",
        "一般解 $x = t(At + 3)$ に $t = 1, x = 5$ を代入して $A$ を求めます。"
      ],
      lineExplains: [
        "左辺の $t\\left(\\frac{du}{dt}t + u\\right)$ と右辺の $2ut - 3t = t(2u - 3)$ の両辺を $t$ で割り、さらに $+u$ を右辺へ移項して $2u - 3 - u = u - 3$ を得ます。",
        "変数分離して両辺を積分し、$\\log|u-3| - \\log|t| = \\log|\\frac{u-3}{t}| = C$ から $\\frac{u-3}{t} = \\pm e^C = A$ とします。",
        "$u = At + 3$ の $u$ を $\\frac{x}{t}$ に戻し、両辺に $t$ を掛けて一般解 $x = t(At + 3)$ を作ります。",
        "初期条件 $t = 1, x = 5$ を代入すると $5 = 1 \\cdot (A + 3) \\implies A = 2$。これを一般解に戻して完成です。"
      ]
    },
    "sp-6-1": {
      hints: [
        "指示どおり $t = 2x + 1$ とおき、「$x =$ の式」と「$dx =$ の式」の2つを準備して全部 $t$ に書き換えます。",
        "$\\frac{t - 1}{\\sqrt{t}}$ は $\\frac{t}{t^{1/2}} - \\frac{1}{t^{1/2}} = t^{1/2} - t^{-1/2}$ と2つの項にバラしてから公式 $\\int t^n dt = \\frac{1}{n+1}t^{n+1}$ を使います。"
      ],
      lineExplains: [
        "$t = 2x + 1$ を両辺微分して $dt = 2dx \\implies dx = \\frac{1}{2}dt$。また $2x = t - 1 \\implies x = \\frac{t-1}{2}$。これらを代入すると係数 $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$ が外に出ます。",
        "$t^{1/2}$ を積分すると指数が $+1$ されて $t^{3/2}$、その逆数 $\\frac{2}{3}$ が前に出ます。$t^{-1/2}$ は指数が $t^{1/2}$ になり、逆数 $2$ が前に出ます。最後に $t$ を $2x+1$ に戻します。"
      ]
    },
    "sp-6-2": {
      hints: [
        "$\\cos x$ の微分が $-\\sin x$ なので、$t = \\cos x$ と置換すると後ろの $\\sin x\\,dx$ が丸ごと $-dt$ に変わります。",
        "商の微分公式 $\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$ を使います。分子の $\\{\\log(2x+1)\\}'$ は合成関数の微分で係数 $2$ が掛かる点に注意！"
      ],
      lineExplains: [
        "$t = \\cos x$ とすると $\\frac{dt}{dx} = -\\sin x$ より $\\sin x\\,dx = -dt$。これで $\\int t^4(-dt) = -\\frac{1}{5}t^5 + C$ と単純な多項式の積分になり、最後に $t = \\cos x$ を戻します。",
        "商の微分より分子は $\\frac{2}{2x+1}\\cdot x - \\log(2x+1)\\cdot 1$。分数の中に分数（繁分数）が残るため、分母・分子の両方に $(2x+1)$ を掛けて1つの分数に整理しています。"
      ]
    }
  },

  // ---------- 3. 過去問・予想模試 32小問の「方針＆1行ごとのかみ砕き解説」 ----------
  examExplains: {
    "exam-r3": {
      "0_0": {
        overview: "まず掛け算 $f(t)g(x)$ にできるか見て、無理なら $x = ut$ を入れて $t$ が消えるか確認します。",
        lineNotes: ["$x = ut$ を入れると $\\frac{ut}{t} - \\frac{t}{ut} = u - \\frac{1}{u}$ となり、$t$ が完全に消えるので同次形です。"]
      },
      "0_1": {
        overview: "足し算に見えても「共通因数でくくれないか」を必ずチェックします。",
        lineNotes: ["両方の項に $x$ が入っているので、$x$ でくくると $(t\\text{だけの式}) \\times (x\\text{だけの式})$ になり変数分離形です。"]
      },
      "0_2": {
        overview: "過去問のひっかけ問題。分母が両方 $t$ なので $\\frac{1}{t}$ でくくれます！",
        lineNotes: ["$\\frac{1}{t}$ でくくると $\\frac{1}{t} \\cdot (4 + x)$ と積に分離できるため変数分離形です。なお $x = ut$ を入れても $\\frac{4}{t} + u$ で $t$ が残るため同次形ではありません。"]
      },
      "1_0": {
        overview: "合成関数の微分 $(\\log|f(t)|)' = \\frac{f'(t)}{f(t)}$ の逆そのままの最重要公式です。",
        lineNotes: ["真数条件（中身が負のときも成り立つように）の絶対値 $|f(t)|$ と積分定数 $+C$ を絶対に忘れないこと。"]
      },
      "1_1": {
        overview: "(1) の公式 $\\int \\frac{f'(t)}{f(t)}dt = \\log|f(t)| + C$ をすぐ使う誘導問題です。",
        lineNotes: ["分母 $\\cos t$ を微分すると $-\\sin t$ になります。分子は $+\\sin t$ なので、前にマイナスを補って $-\\frac{(\\cos t)'}{\\cos t}$ に揃えてから (1) の公式を適用します。"]
      },
      "1_2": {
        overview: "右辺は $x$ と $\\tan t$ の積なので変数分離形。(2) の結果をそのまま右辺の積分に使います。",
        lineNotes: [
          "両辺を $x$ で割り、$dt$ を掛けて「左辺は $x$、右辺は $t$」に分けて積分します。右辺は (2) の答えをそのまま使えます。",
          "右辺の $-\\log|\\cos t|$ を左辺へ移項し、対数の足し算ルール「$\\log A + \\log B = \\log(AB)$」で1つの $\\log$ に合体させます。",
          "微積の $\\log$ は底が $e$ なので「$\\log_e M = C \\iff M = e^C$」で $\\log$ を外し、「$|a| = b \\iff a = \\pm b$」で絶対値を外します。",
          "$\\pm e^C$ を任意定数 $A$ と置き直し、両辺を $\\cos t$ で割って $x =$ の形にすれば完成です。"
        ]
      },
      "1_3": {
        overview: "(3) で求めた一般解に、与えられた $t$ と $x$ の値を代入して任意定数 $A$ を1つに決めます。",
        lineNotes: [
          "$\\frac{\\pi}{3} = 60^\\circ$ なので $\\cos\\frac{\\pi}{3} = \\frac{1}{2}$。分母が $\\frac{1}{2}$ になると分子が $2$ 倍されるので $\\frac{A}{1/2} = 2A$ となります。",
          "求めた $A = 2$ を一般解 $x = \\frac{A}{\\cos t}$ に戻せば特殊解の完成です。"
        ]
      },
      "2_0": {
        overview: "定数変化法の準備として、まず右辺を $0$ にした「斉次形」を変数分離で解きます。",
        lineNotes: [
          "$-x\\cot t$ を右辺に移項して変数分離します。$\\cot t = \\frac{\\cos t}{\\sin t}$ は分母 $\\sin t$ を微分するとそのまま分子 $\\cos t$ になるため、大問2(1) の公式が使えます。",
          "右辺の $\\log|\\sin t|$ を左辺へ移項し、引き算ルール「$\\log A - \\log B = \\log\\frac{A}{B}$」で1つの $\\log$ にまとめます。",
          "対数と絶対値を外して $\\pm e^C = A$ と置き、両辺に $\\sin t$ を掛けて $x = A\\sin t$ を得ます。"
        ]
      },
      "2_1": {
        overview: "(1) の任意定数 $A$ を関数 $A(t)$ に変えて元の式に代入する「定数変化法」＋最後に瞬間部分積分を使います。",
        lineNotes: [
          "$A(t)$ と $\\sin t$ の積なので、積の微分公式 $(fg)' = f'g + fg'$ を適用します。",
          "元の式へ代入すると、$A\\cos t$ と $-A\\sin t \\cdot \\frac{\\cos t}{\\sin t} (= -A\\cos t)$ が綺麗に打ち消し合います！残った $A'\\sin t = t\\sin^2 t$ の両辺を $\\sin t$ で割ると $A' = t\\sin t$ になります。",
          "$\\int t\\sin t\\,dt$ は瞬間部分積分（左：$t \\to 1 \\to 0$、右：$\\sin t \\to -\\cos t \\to -\\sin t$、符号：$+, -, +$）で斜めに掛けると $-t\\cos t + \\sin t + C$ になります。",
          "求めた $A(t)$ を最初の仮定 $x = A(t)\\sin t$ に戻して完了です（括弧をつけて全体に $\\sin t$ を掛けるのを忘れずに！）。"
        ]
      },
      "3_0": {
        overview: "同次形の置き換え準備。$u = \\frac{x}{t}$ つまり $x = ut$ を右辺に代入して $t$ を約分します。",
        lineNotes: ["$x = ut$ を入れると分母・分子どちらも $t^2$ がくくり出せて綺麗に約分されます。次の (2) で左辺の $+4u$ と消えるので $4u - \\frac{1}{u}$ の形にしておくとさらに見通しが良いです。"]
      },
      "3_1": {
        overview: "同次形の定番3点セット「$u = \\frac{x}{t},\\ x = ut,\\ \\frac{dx}{dt} = \\frac{du}{dt}t + u$」を★に代入して整理します。",
        lineNotes: [
          "左辺の $\\frac{dx}{dt}$ を $\\frac{du}{dt}t + u$ に、$3\\frac{x}{t}$ を $3u$ に置き換えると、左辺は $\\frac{du}{dt}t + 4u$ になります。",
          "右辺にも $4u$ があるため両辺から $4u$ を引くと消えてしまい、$\\frac{du}{dt}t = -\\frac{1}{u}$ という非常にシンプルな変数分離形になります！"
        ]
      },
      "3_2": {
        overview: "(2) で作った $u$ と $t$ の変数分離形を積分し、最後に必ず $u = \\frac{x}{t}$ を元に戻します。",
        lineNotes: [
          "両辺に $u$ を掛け、$t$ で割って $dt$ を掛けると $\\int u\\,du = -\\int \\frac{1}{t}dt$。それぞれ積分すると $\\frac{1}{2}u^2 = -\\log|t| + C$ です。",
          "解答は元の文字 $x, t$ で表す必要があるため、$u$ を $\\frac{x}{t}$ に戻します（$u^2 = \\frac{x^2}{t^2}$）。",
          "両辺に $2t^2$ を掛けて分母を払うと綺麗な形になります（$\\frac{x^2}{2t^2} = -\\log|t| + C$ のままでも数学的に同値ですが、整理しておくと親切です）。"
        ]
      },
      "4_0": {
        overview: "温度は $75^\\circ$ から室温 $15^\\circ$ へ向かって「下がる」ため、変化率 $\\frac{dx}{dt}$ が負になるように符号をつけます。",
        lineNotes: ["$x > 15$ より $x - 15 > 0$、かつ $k > 0$ なので、下降（$\\frac{dx}{dt} < 0$）を表すにはマイナスをつけて $-k(x - 15)$ とします。"]
      },
      "4_1": {
        overview: "(1) は $(x - 15)$ だけの式と定数 $(-k)$ の積なので変数分離形で解けます。",
        lineNotes: [
          "両辺を $(x - 15)$ で割り $dt$ を掛けて積分します。$(x - 15)' = 1$ なので左辺はそのまま $\\log|x - 15|$、右辺は定数 $-k$ の積分なので $-kt + C$ です。",
          "対数を外して $|x - 15| = e^{-kt+C} = e^C e^{-kt}$。絶対値を外して $\\pm e^C = A$ と置き、$-15$ を移項して $x = Ae^{-kt} + 15$ を得ます。"
        ]
      },
      "4_2": {
        overview: "一般解に初期条件「$t = 0, x = 75$」を代入して $A$ を求めます。",
        lineNotes: [
          "$e^0 = 1$ なので $75 = A \\cdot 1 + 15$。よって $A = 75 - 15 = 60$（ちょうど最初の温度差です！）。",
          "$A = 60$ を一般解に戻せば特殊解の完成です。"
        ]
      },
      "4_3": {
        overview: "$k$ を $\\log$ で無理に求めず、$e^{-2k}$ を「ひとつの塊」として指数法則 $e^{-8k} = (e^{-2k})^4$ を使うのが最大のコツです！",
        lineNotes: [
          "$t = 2, x = 45$ を代入して $15$ を引くと $30 = 60e^{-2k}$。両辺を $60$ で割ると $e^{-2k} = \\frac{1}{2}$ が出ます（2分で温度差が半分になるという意味）。",
          "$8$ 分後は $2$ 分のちょうど $4$ 倍なので、指数法則 $(a^m)^n = a^{mn}$ より $e^{-8k} = (e^{-2k})^4 = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$ となります。",
          "$\\frac{60}{16} = \\frac{15}{4} = 3.75$ に室温 $15$ を足して $18.75^\\circ$（分数なら $\\frac{75}{4}^\\circ$）が答えです。"
        ]
      }
    },
    "exam-mock1": {
      "0_0": {
        overview: "分母が両方 $t$ なので、共通因数 $\\frac{1}{t}$ でくくれるかに気づけるかがポイントです。",
        lineNotes: ["$\\frac{1}{t} \\cdot (2x + 5)$ と「$t$ だけ × $x$ だけ」の積になるので変数分離形です。"]
      },
      "0_1": {
        overview: "分母・分子のすべての項が2次（$x^2, t^2, tx$）なので同次形を疑います。",
        lineNotes: ["$x = ut$ を入れると $\\frac{u^2t^2 + t^2}{ut^2} = u + \\frac{1}{u}$ となり $t$ が完全に消えるため同次形です。"]
      },
      "0_2": {
        overview: "共通因数でくくれるか → $x = ut$ を入れて $t$ が消えるか、の順に確認します。",
        lineNotes: ["くくり出し不可（変数分離×）、$x = ut$ を入れても $u + t$ で $t$ が残る（同次形×）ため「どちらでもない」です。"]
      },
      "1_0": {
        overview: "分数の最重要積分公式です。",
        lineNotes: ["絶対値 $|f(t)|$ と積分定数 $+C$ を両方含めて答えます。"]
      },
      "1_1": {
        overview: "分母 $t^3 + 1$ を微分した $3t^2$ がそのまま分子に乗っています。",
        lineNotes: ["(1) の公式をそのまま適用すれば $\\log|t^3 + 1| + C$ になります。"]
      },
      "1_2": {
        overview: "変数分離して (2) の積分結果を使い、対数を左辺にまとめて整理します。",
        lineNotes: [
          "両辺を $x$ で割り $dt$ を掛けて積分すると、左辺は $\\log|x|$、右辺は (2) の結果 $\\log|t^3+1| + C$ になります。",
          "対数の引き算ルールで $\\log\\left|\\frac{x}{t^3+1}\\right| = C$ とまとめ、対数・絶対値を外して $A = \\pm e^C$ と置きます。"
        ]
      },
      "1_3": {
        overview: "一般解に $t = 1, x = 6$ を代入して $A$ を確定させます。",
        lineNotes: ["$1^3 + 1 = 2$ なので $6 = 2A \\implies A = 3$。一般解に戻して $x = 3(t^3 + 1)$ です。"]
      },
      "2_0": {
        overview: "1階線形微分方程式の定数変化法。まず右辺を $0$ にした斉次形を変数分離で解きます。",
        lineNotes: [
          "$+x\\tan t$ を移項すると $-x\\frac{\\sin t}{\\cos t}$。$-\\sin t = (\\cos t)'$ なのでマイナスが丸ごと分子の微分に吸収されます！",
          "よって符号はプラスのまま $\\log|\\cos t| + C$ になり、対数をまとめて $x = A\\cos t$ を得ます。"
        ]
      },
      "2_1": {
        overview: "$A$ を $A(t)$ に変えて元の式に代入し、瞬間部分積分で $A(t)$ を求めます。",
        lineNotes: [
          "積の微分をして代入すると $-A\\sin t$ と $+A\\sin t$ が打ち消し合い、$A'\\cos t = t\\cos^2 t \\implies A' = t\\cos t$ となります。",
          "瞬間部分積分（左：$t \\to 1 \\to 0$、右：$\\cos t \\to \\sin t \\to -\\cos t$、符号：$+, -, +$）より $A(t) = t\\sin t + \\cos t + C$ です。",
          "求めた $A(t)$ を $x = A(t)\\cos t$ に戻して完了です。"
        ]
      },
      "3_0": {
        overview: "右辺の $x$ に $ut$ を代入して $t^2$ を約分します。",
        lineNotes: ["$\\frac{3(ut)^2 + t^2}{(ut)t} = \\frac{t^2(3u^2 + 1)}{ut^2} = \\frac{3u^2+1}{u} = 3u + \\frac{1}{u}$ となります。"]
      },
      "3_1": {
        overview: "同次形の基本式 $\\frac{dx}{dt} = \\frac{du}{dt}t + u$ を代入すると両辺の $3u$ が綺麗に消えます。",
        lineNotes: ["左辺は $\\frac{du}{dt}t + u + 2u = \\frac{du}{dt}t + 3u$、右辺は $3u + \\frac{1}{u}$。両辺から $3u$ を引いて完成です。"]
      },
      "3_2": {
        overview: "変数分離して積分し、最後に $u = \\frac{x}{t}$ を元に戻します。",
        lineNotes: [
          "両辺に $u$ を掛け $t$ で割って積分すると $\\frac{1}{2}u^2 = \\log|t| + C$。",
          "$u = \\frac{x}{t}$ を代入して両辺に $2t^2$ を掛けると $x^2 = 2t^2(\\log|t| + C)$ になります。"
        ]
      },
      "4_0": {
        overview: "今度は冷たい飲み物が室温 $28^\\circ$ へ向かって「上昇」するモデル。$\\frac{dx}{dt} > 0$ となる符号を選びます。",
        lineNotes: ["$x < 28$ より $28 - x > 0$ なので、$k(28 - x) > 0$ となり温度上昇と一致します。"]
      },
      "4_1": {
        overview: "$-k(x - 28)$ の形にして変数分離で解きます。",
        lineNotes: ["$\\int \\frac{1}{x-28}dx = \\int (-k)dt \\implies \\log|x-28| = -kt + C$ より $x - 28 = Ae^{-kt}$ となります。"]
      },
      "4_2": {
        overview: "初期条件 $t = 0, x = 4$ を代入して $A$ を決めます。",
        lineNotes: ["$e^0 = 1$ より $4 = 28 + A \\implies A = -24$。室温より $24^\\circ$ 低いのでマイナスになります。"]
      },
      "4_3": {
        overview: "3分後の条件から $e^{-3k}$ を塊のまま求め、9分後は $e^{-9k} = (e^{-3k})^3$ で計算します。",
        lineNotes: [
          "$16 = 28 - 24e^{-3k}$ より $24e^{-3k} = 12 \\implies e^{-3k} = \\frac{1}{2}$（3分で温度差が半分）。",
          "9分後は3分の3倍なので $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$。温度差は $24 \\times \\frac{1}{8} = 3^\\circ$ まで縮むので、$28 - 3 = 25^\\circ$ です。"
        ]
      }
    }
  },

  // ---------- 4. 公式カード 10枚の「具体例と成り立つ理由」 ----------
  flashcardExamples: {
    "fc-1": "【具体例】$\\log|x| = t^3 + C$ は底 $e$ が省略されているので $\\log_e|x| = t^3 + C$。定義より $|x| = e^{t^3+C}$ と $\\log$ を外せます。",
    "fc-2": "【具体例】$|x| = e^C e^{t^3}$ から絶対値を外すと $x = \\pm e^C e^{t^3}$。ここで $\\pm e^C$ をまとめて $A$ と書くのが鈴木先生の定型です。",
    "fc-3": "【具体例】$2\\log|t|$ を $\\log|x|$ とまとめたいとき、まず係数 $2$ を肩に乗せて $\\log|t^2|$ にしてから $\\log|\\frac{x}{t^2}|$ と合体させます。",
    "fc-4": "【具体例】$\\int \\frac{2t}{t^2+1}dt$ は分母 $(t^2+1)' = 2t$ がそのまま分子にあるので、置換なしで一発で $\\log|t^2+1| + C$ になります。",
    "fc-5": "【導出】$\\tan t = \\frac{\\sin t}{\\cos t}$。分母の微分は $(\\cos t)' = -\\sin t$ なのでマイナスを補い、$-\\int \\frac{(\\cos t)'}{\\cos t}dt = -\\log|\\cos t| + C$。",
    "fc-6": "【導出】$\\cot t = \\frac{\\cos t}{\\sin t}$。分母の微分 $(\\sin t)' = \\cos t$ がそのまま分子にあるので、マイナスなしで $\\log|\\sin t| + C$。",
    "fc-7": "【なぜこうなる？】$u = \\frac{x}{t}$ の両辺に $t$ を掛けて $x = ut$。これを $t$ で積の微分 $(u\\cdot t)' = u'\\cdot t + u\\cdot 1$ すると $\\frac{du}{dt}t + u$ になります。",
    "fc-8": "【整理】一般解＝任意定数 $C$ を含む解／特殊解＝$C$ に特定の値を入れた解／特異解＝$C$ に何を入れても絶対に出てこない例外的な解。",
    "fc-9": "【なぜ斉次形から解く？】右辺を $0$ にすると必ず変数分離形で解けるからです。その後で定数 $A$ を関数 $A(t)$ に変えて右辺 $q(t)$ に合わせます。",
    "fc-10": "【ミス注意】$\\frac{1}{x}$ だけ特別に $\\log|x|$ で、$\\frac{1}{x^2} = x^{-2}$ は普通の冪の積分 $\\frac{1}{-2+1}x^{-1} = -\\frac{1}{x}$ になります！"
  }
};


// ============================================================================
// 無限模擬テスト自動生成エンジン（100点満点・全問数学的成立保証・解説つき）
// ============================================================================
window.generateInfiniteExam = function (serialNumber) {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const coef = (n) => (n === 1 ? "" : String(n));
  const signedTerm = (n, sym) => (n >= 0 ? `+ ${coef(n)}${sym}` : `- ${coef(-n)}${sym}`);
  const fmtNum = (val) => {
    const rounded = Math.round(val * 1000) / 1000;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  };

  // ==================== 大問 1（15点：5点×3）型の判別 ====================
  function makeQ1() {
    // 変数分離形プール
    const sepPool = [
      () => {
        const a = randInt(2, 6), b = randInt(2, 6);
        return {
          latex: `\\frac{dx}{dt} = ${a}x + \\frac{${b}x}{t}`,
          answer: "変数分離形",
          overview: "足し算に見えても共通因数 $x$ でくくれないか確認します。",
          steps: [{
            text: "右辺を共通因数 $x$ でくくると積の形になるので",
            latex: `\\frac{dx}{dt} = \\left(${a} + \\frac{${b}}{t}\\right)x \\implies \\text{変数分離形}`,
            note: `両方の項に $x$ が含まれているのでくくり出せます。$f(t) = ${a} + \\frac{${b}}{t},\\ g(x) = x$ に分離できるため変数分離形です。`
          }]
        };
      },
      () => {
        const a = randInt(2, 7), b = randInt(1, 5);
        const bx = b === 1 ? "x" : `${b}x`;
        return {
          latex: `\\frac{dx}{dt} = \\frac{${a}}{t} + \\frac{${bx}}{t}`,
          answer: "変数分離形",
          overview: "ひっかけ定番！分母がどちらも $t$ なので $\\frac{1}{t}$ でくくれます。",
          steps: [{
            text: "右辺を $\\frac{1}{t}$ でくくると積の形になるので",
            latex: `\\frac{dx}{dt} = \\frac{1}{t}(${a} + ${bx}) \\implies \\text{変数分離形}`,
            note: `$f(t) = \\frac{1}{t},\\ g(x) = ${a} + ${bx}$ の積に分離できます。$x = ut$ を入れても $\\frac{${a}}{t} + ${b === 1 ? "u" : b + "u"}$ で $t$ が残るため同次形ではありません。`
          }]
        };
      },
      () => {
        const a = randInt(2, 5), n = pick([1, 2]);
        const tn = n === 1 ? "t" : "t^2";
        return {
          latex: `\\frac{dx}{dt} = ${a}${tn} - ${a}${tn}x`,
          answer: "変数分離形",
          overview: "1階線形にも見えますが、まず共通因数でくくれるか確認しましょう。",
          steps: [{
            text: `右辺を $${a}${tn}$ でくくると積の形になるので`,
            latex: `\\frac{dx}{dt} = ${a}${tn}(1 - x) \\implies \\text{変数分離形}`,
            note: `$f(t) = ${a}${tn},\\ g(x) = 1 - x$ と積に分かれるため変数分離形です。`
          }]
        };
      },
      () => {
        const a = randInt(1, 4), b = randInt(1, 4);
        const at = a === 1 ? "t" : `${a}t`;
        const bx = b === 1 ? "x" : `${b}x`;
        return {
          latex: `\\frac{dx}{dt} = e^{${at} - ${bx}}`,
          answer: "変数分離形",
          overview: "指数の引き算は指数法則で掛け算に分解できます。",
          steps: [{
            text: "指数法則 $e^{A-B} = e^A \\cdot e^{-B}$ を用いると",
            latex: `e^{${at} - ${bx}} = e^{${at}} \\cdot e^{-${bx}} \\implies \\text{変数分離形}`,
            note: `$f(t) = e^{${at}},\\ g(x) = e^{-${bx}}$ の積になるため変数分離形です。`
          }]
        };
      }
    ];

    // 同次形プール
    const homPool = [
      () => {
        const a = randInt(1, 4), b = randInt(1, 4);
        const ax = a === 1 ? "x" : `${a}x`;
        const bt = b === 1 ? "t" : `${b}t`;
        return {
          latex: `\\frac{dx}{dt} = \\frac{${ax}}{t} - \\frac{${bt}}{x}`,
          answer: "同次形",
          overview: "掛け算に分離できないので、$x = ut$ を代入して $t$ が完全に消えるか試します。",
          steps: [{
            text: "$u = \\frac{x}{t}$（$x = ut$）を代入すると $t$ がすべて消えるので",
            latex: `${coef(a)}u - \\frac{${b}}{u} \\implies \\text{同次形}`,
            note: `右辺が $u = \\frac{x}{t}$ だけの式で表せるため同次形です。引き算で共通因数がないため変数分離はできません。`
          }]
        };
      },
      () => {
        const a = randInt(2, 5), b = randInt(1, 5), c = randInt(1, 4);
        const sign = pick(["+", "-"]);
        return {
          latex: `\\frac{dx}{dt} = \\frac{${a}x^2 ${sign} ${coef(b)}t^2}{${coef(c)}tx}`,
          answer: "同次形",
          overview: "分母・分子のすべての項が2次（次数が揃っている）なので $x = ut$ を試します。",
          steps: [{
            text: "$x = ut$ を代入して分母分子を $t^2$ で約分すると",
            latex: `\\frac{${a}u^2 ${sign} ${b}}{${coef(c)}u} \\implies \\text{同次形}`,
            note: `すべての項が2次なので $t^2$ が完全に約分され、$u$ だけの式になるため同次形です。`
          }]
        };
      },
      () => {
        const a = randInt(1, 5), b = randInt(1, 5);
        const sign = pick(["+", "-"]);
        return {
          latex: `\\frac{dx}{dt} = \\frac{${coef(a)}x ${sign} ${coef(b)}t}{t}`,
          answer: "同次形",
          overview: "分数を2つに分けて $\\frac{x}{t}$ だけの式になるか確認します。",
          steps: [{
            text: "分母 $t$ で割って $u = \\frac{x}{t}$ で表すと",
            latex: `${coef(a)}\\frac{x}{t} ${sign} ${b} = ${coef(a)}u ${sign} ${b} \\implies \\text{同次形}`,
            note: `分母分子のすべての項が1次なので $t$ が消えて $u$ だけの式になります（$f(t)g(x)$ の積にはならないため変数分離形ではありません）。`
          }]
        };
      },
      () => {
        const a = randInt(1, 4), b = randInt(1, 3);
        return {
          latex: `\\frac{dx}{dt} = ${coef(a)}\\frac{x}{t} + e^{-${coef(b)}\\frac{x}{t}}`,
          answer: "同次形",
          overview: "式全体が $\\frac{x}{t}$ の塊だけで書かれているかに注目します。",
          steps: [{
            text: "$u = \\frac{x}{t}$ とおくと $t$ が残らずに表せるので",
            latex: `${coef(a)}u + e^{-${coef(b)}u} \\implies \\text{同次形}`,
            note: `掛け算には分離できませんが、$u = \\frac{x}{t}$ だけの関数になるため同次形です。`
          }]
        };
      }
    ];

    // どちらでもないプール
    const neitherPool = [
      () => {
        const a = randInt(1, 5), b = randInt(1, 5);
        return {
          latex: `\\frac{dx}{dt} = ${coef(a)}x + ${coef(b)}t`,
          answer: "どちらでもない",
          overview: "共通因数でくくれるか → $x = ut$ で $t$ が消えるか、の2つを確認します。",
          steps: [{
            text: "積に分離できず、$x = ut$ を入れても $t$ が残るので",
            latex: `${coef(a)}ut + ${coef(b)}t = t(${coef(a)}u + ${b}) \\implies \\text{どちらでもない}`,
            note: `共通因数がないため変数分離×、$x=ut$ を入れても外側の $t$ が消えないため同次形×。よって「どちらでもない」（1階線形）です。`
          }]
        };
      },
      () => {
        const a = randInt(1, 4), b = randInt(1, 4);
        return {
          latex: `\\frac{dx}{dt} = \\frac{${coef(a)}x + ${coef(b)}t^2}{t}`,
          answer: "どちらでもない",
          overview: "分数なので同次形に見えますが、分子の次数が揃っているかをチェックします。",
          steps: [{
            text: "割り算して $x = ut$ を入れると余分な $t$ が残るので",
            latex: `${coef(a)}\\frac{x}{t} + ${coef(b)}t = ${coef(a)}u + ${coef(b)}t \\implies \\text{どちらでもない}`,
            note: `分子に1次の $x$ と2次の $t^2$ が混ざっているため $t$ が消えません。積にも分けられないため「どちらでもない」です。`
          }]
        };
      },
      () => {
        const a = randInt(1, 4), b = randInt(1, 3);
        return {
          latex: `\\frac{dx}{dt} = ${coef(a)}x + e^{${coef(b)}t}`,
          answer: "どちらでもない",
          overview: "足し算でくくり出せるか、$x = ut$ で $t$ が消えるかを確認します。",
          steps: [{
            text: "積にも $u = \\frac{x}{t}$ だけの式にもならないので",
            latex: `\\frac{dx}{dt} - ${coef(a)}x = e^{${coef(b)}t} \\implies \\text{どちらでもない}`,
            note: `$x$ と $e^{${coef(b)}t}$ の足し算はくくれず（変数分離×）、$x=ut$ でも $t$ が消えない（同次形×）ため「どちらでもない」（1階線形）です。`
          }]
        };
      }
    ];

    const picked = shuffle([pick(sepPool)(), pick(homPool)(), pick(neitherPool)()]);
    return {
      num: "大問 1",
      title: "型の判別（変数分離形・同次形・どちらでもない）",
      points: 15,
      subQuestions: picked.map((item, idx) => ({
        label: `(${idx + 1})`,
        points: 5,
        prompt: "次の微分方程式は変数分離形か同次形かどちらでもないのか答えよ。（答えのみ可）",
        latex: item.latex,
        answerShort: item.answer,
        overview: item.overview,
        solutionSteps: item.steps.map((s) => ({ text: s.text, latex: s.latex })),
        lineNotes: item.steps.map((s) => s.note),
        rubric: [`「${item.answer}」と正しく判別できている（5点）`]
      }))
    };
  }

  // ==================== 大問 2（25点：5+5+10+5）変数分離形 ====================
  function makeQ2() {
    const family = pick(["tan", "poly", "cot", "exp"]);

    const sub1 = {
      label: "(1)",
      points: 5,
      prompt: "公式の右辺を積分定数 C を入れて答えよ。（答えのみ可）",
      latex: "\\int \\frac{f'(t)}{f(t)}\\,dt =",
      answerShort: "log|f(t)| + C",
      overview: "合成関数の微分 $(\\log|f(t)|)' = \\frac{f'(t)}{f(t)}$ の逆となる最重要公式です。",
      solutionSteps: [{ text: "絶対値と積分定数 $C$ を忘れずに", latex: "\\log|f(t)| + C" }],
      lineNotes: ["真数が負の場合も扱えるよう絶対値 $|f(t)|$ をつけ、不定積分なので $+C$ を必ず書きます。"],
      rubric: ["絶対値記号 $|f(t)|$ がついている（2点）", "$\\log|f(t)| + C$ が正確である（3点）"]
    };

    if (family === "tan") {
      const m = pick([1, 2, 3]);
      const A = randInt(2, 5);
      const x0 = A * Math.pow(2, m);
      const cosPow = m === 1 ? "\\cos t" : `\\cos^{${m}} t`;
      const mStr = coef(m);
      return {
        num: "大問 2",
        title: "変数分離形（tan t の積分と初期条件）",
        points: 25,
        introLatex: `\\frac{dx}{dt} = ${mStr}x\\tan t`,
        subQuestions: [
          sub1,
          {
            label: "(2)",
            points: 5,
            prompt: "tan t = sin t / cos t であることから、次の不定積分を求めよ。",
            latex: `\\int ${mStr}\\tan t\\,dt`,
            answerShort: `-${mStr}log|cos t| + C`,
            overview: "(1) の公式を使えるように、分母 $\\cos t$ の微分 $-\\sin t$ を分子に作ります。",
            solutionSteps: [{
              text: "$(\\cos t)' = -\\sin t$ に注意して負号を補うと",
              latex: `\\int ${mStr}\\tan t\\,dt = ${mStr}\\int \\frac{\\sin t}{\\cos t}\\,dt = -${mStr}\\int \\frac{(\\cos t)'}{\\cos t}\\,dt = -${mStr}\\log|\\cos t| + C`
            }],
            lineNotes: ["分子の $\\sin t$ は $(\\cos t)' = -\\sin t$ と符号が逆なので、積分の前にマイナスを出して (1) の公式に当てはめます。"],
            rubric: ["$\\frac{\\sin t}{\\cos t}$ の変形と負号の処理が途中式にある（2点）", `$-${mStr}\\log|\\cos t| + C$ が正しい（3点）`]
          },
          {
            label: "(3)",
            points: 10,
            prompt: "一般解を求めよ。",
            latex: `\\frac{dx}{dt} = ${mStr}x\\tan t`,
            answerShort: `x = A / ${m === 1 ? "cos t" : `cos^${m} t`}`,
            overview: "変数分離して (2) の積分を使い、対数を左辺に1つにまとめてから $\\log$ と絶対値を外します。",
            solutionSteps: [
              { text: "変数分離して両辺を積分すると", latex: `\\int \\frac{1}{x}\\,dx = \\int ${mStr}\\tan t\\,dt \\implies \\log|x| = -${mStr}\\log|\\cos t| + C` },
              { text: "対数の性質を使って左辺にまとめると", latex: `\\log|x| + \\log|${cosPow}| = C \\implies \\log|x${cosPow}| = C` },
              { text: "対数の定義と絶対値の外し方より $\\pm e^C = A$ とおくと", latex: `|x${cosPow}| = e^C \\implies x${cosPow} = \\pm e^C = A \\implies x = \\frac{A}{${cosPow}}` }
            ],
            lineNotes: [
              "両辺を $x$ で割り $dt$ を掛けて積分します。右辺は (2) の結果をそのまま使います。",
              m === 1
                ? "$-\\log|\\cos t|$ を左辺へ移項し、「$\\log A + \\log B = \\log(AB)$」で合体させます。"
                : `係数 $${m}$ を対数法則「$p\\log M = \\log M^p$」で肩に乗せて $\\log|\\cos^{${m}} t|$ にしてから左辺で合体させます。`,
              `底 $e$ の対数の定義で $\\log$ を外し、絶対値を $\\pm$ で外して $\\pm e^C = A$ と置き、最後に $${cosPow}$ で割ります。`
            ],
            rubric: ["変数分離と積分が正しい（3点）", `対数をまとめて $\\log|x${cosPow}| = C$ を導いた（3点）`, `$A = \\pm e^C$ を明記し $x = \\frac{A}{${cosPow}}$ を求めた（4点）`]
          },
          {
            label: "(4)",
            points: 5,
            prompt: `初期条件「t = π/3 の時、x = ${x0}」を満たす特殊解を求めよ。`,
            latex: `t = \\frac{\\pi}{3} \\text{ のとき } x = ${x0}`,
            answerShort: `x = ${A} / ${m === 1 ? "cos t" : `cos^${m} t`}`,
            overview: "(3) の一般解に $t = \\frac{\\pi}{3},\\ x = " + x0 + "$ を代入して $A$ を求めます。",
            solutionSteps: [
              { text: `$\\cos\\frac{\\pi}{3} = \\frac{1}{2}$ を一般解に代入すると`, latex: `${x0} = \\frac{A}{(1/2)^{${m}}} = ${Math.pow(2, m)}A \\implies A = ${A}` },
              { text: "よって求める特殊解は", latex: `x = \\frac{${A}}{${cosPow}}` }
            ],
            lineNotes: [
              `分母の $\\left(\\frac{1}{2}\\right)^{${m}} = \\frac{1}{${Math.pow(2, m)}}$ で割ると $${Math.pow(2, m)}A$ になります。両辺を $${Math.pow(2, m)}$ で割って $A = ${A}$ です。`,
              "求めた $A$ を一般解に戻せば特殊解の完成です。"
            ],
            rubric: [`代入式から $A = ${A}$ を導いた（3点）`, `特殊解 $x = \\frac{${A}}{${cosPow}}$ を正しく書いた（2点）`]
          }
        ]
      };
    }

    if (family === "poly") {
      const n = pick([2, 3]);
      const b = randInt(1, 5);
      const A = randInt(2, 5);
      const t0 = pick([0, 1]);
      const denomVal = Math.pow(t0, n) + b;
      const x0 = A * denomVal;
      const numStr = n === 2 ? "2t" : "3t^2";
      const denStr = `t^{${n}} + ${b}`;
      return {
        num: "大問 2",
        title: "変数分離形（分数関数の積分と初期条件）",
        points: 25,
        introLatex: `\\frac{dx}{dt} = \\frac{${numStr}}{${denStr}} x`,
        subQuestions: [
          sub1,
          {
            label: "(2)",
            points: 5,
            prompt: "次の不定積分を求めよ。",
            latex: `\\int \\frac{${numStr}}{${denStr}}\\,dt`,
            answerShort: `log|t^${n} + ${b}| + C`,
            overview: `分母 $${denStr}$ を微分すると分子 $${numStr}$ そのままになっていることに気づけば一瞬です。`,
            solutionSteps: [{
              text: `$(${denStr})' = ${numStr}$ より (1) の公式を用いて`,
              latex: `\\int \\frac{(${denStr})'}{${denStr}}\\,dt = \\log|${denStr}| + C`
            }],
            lineNotes: ["分子がちょうど分母の微分になっているため、置換なしでそのまま $\\log|\\text{分母}| + C$ になります。"],
            rubric: ["分子が分母の微分であることを示し $\\log|t^" + n + "+" + b + "| + C$ を求めた（5点）"]
          },
          {
            label: "(3)",
            points: 10,
            prompt: "一般解を求めよ。",
            latex: `\\frac{dx}{dt} = \\frac{${numStr}}{${denStr}} x`,
            answerShort: `x = A(t^${n} + ${b})`,
            overview: "変数分離して (2) を使い、対数を左辺に引き算でまとめて整理します。",
            solutionSteps: [
              { text: "変数分離して両辺を積分すると", latex: `\\int \\frac{1}{x}\\,dx = \\int \\frac{${numStr}}{${denStr}}\\,dt \\implies \\log|x| = \\log|${denStr}| + C` },
              { text: "対数を左辺にまとめて", latex: `\\log|x| - \\log|${denStr}| = C \\implies \\log\\left|\\frac{x}{${denStr}}\\right| = C` },
              { text: "対数と絶対値を外し $\\pm e^C = A$ とおくと", latex: `\\frac{x}{${denStr}} = \\pm e^C = A \\implies x = A(${denStr})` }
            ],
            lineNotes: [
              "両辺を $x$ で割り $dt$ を掛けて積分します。",
              "対数の引き算ルール「$\\log A - \\log B = \\log\\frac{A}{B}$」で1つに合体させます。",
              "底 $e$ の定義で $\\log$ を外し、絶対値を外して $\\pm e^C = A$ と置き、分母を両辺に掛けます。"
            ],
            rubric: ["変数分離と積分が正しい（3点）", "対数整理と $A = \\pm e^C$ の明記がある（4点）", `一般解 $x = A(${denStr})$ が正しい（3点）`]
          },
          {
            label: "(4)",
            points: 5,
            prompt: `初期条件「t = ${t0} の時、x = ${x0}」を満たす特殊解を求めよ。`,
            latex: `t = ${t0} \\text{ のとき } x = ${x0}`,
            answerShort: `x = ${A}(t^${n} + ${b})`,
            overview: `一般解に $t = ${t0},\\ x = ${x0}$ を代入して $A$ を求めます。`,
            solutionSteps: [
              { text: `一般解に $t = ${t0},\\ x = ${x0}$ を代入すると`, latex: `${x0} = A(${t0}^{${n}} + ${b}) = ${denomVal}A \\implies A = ${A}` },
              { text: "よって求める特殊解は", latex: `x = ${A}(${denStr})` }
            ],
            lineNotes: [
              `$${t0}^{${n}} + ${b} = ${denomVal}$ なので両辺を $${denomVal}$ で割って $A = ${A}$ です。`,
              "求めた $A$ を一般解に戻せば完了です。"
            ],
            rubric: [`$A = ${A}$ の導出過程がある（3点）`, `特殊解 $x = ${A}(${denStr})$ が正しい（2点）`]
          }
        ]
      };
    }

    if (family === "cot") {
      const m = pick([1, 2]);
      const c = randInt(2, 5);
      const A = c * Math.pow(2, m);
      const sinPow = m === 1 ? "\\sin t" : `\\sin^{${m}} t`;
      const mStr = coef(m);
      return {
        num: "大問 2",
        title: "変数分離形（cot t の積分と初期条件）",
        points: 25,
        introLatex: `\\frac{dx}{dt} = ${mStr}x\\cot t`,
        subQuestions: [
          sub1,
          {
            label: "(2)",
            points: 5,
            prompt: "cot t = cos t / sin t であることから、次の不定積分を求めよ。",
            latex: `\\int ${mStr}\\cot t\\,dt`,
            answerShort: `${mStr}log|sin t| + C`,
            overview: "分母 $\\sin t$ を微分するとそのまま分子 $\\cos t$ になるため、符号はプラスのまま (1) が使えます。",
            solutionSteps: [{
              text: "$(\\sin t)' = \\cos t$ より",
              latex: `\\int ${mStr}\\cot t\\,dt = ${mStr}\\int \\frac{\\cos t}{\\sin t}\\,dt = ${mStr}\\int \\frac{(\\sin t)'}{\\sin t}\\,dt = ${mStr}\\log|\\sin t| + C`
            }],
            lineNotes: ["$\\tan t$ と違ってこちらは $(\\sin t)' = +\\cos t$ なのでマイナスがつかない点に注意します。"],
            rubric: ["$\\frac{\\cos t}{\\sin t}$ の変形が途中式にある（2点）", `$${mStr}\\log|\\sin t| + C$ が正しい（3点）`]
          },
          {
            label: "(3)",
            points: 10,
            prompt: "一般解を求めよ。",
            latex: `\\frac{dx}{dt} = ${mStr}x\\cot t`,
            answerShort: `x = A ${m === 1 ? "sin t" : `sin^${m} t`}`,
            overview: "変数分離して (2) を使い、対数を左辺にまとめて整理します。",
            solutionSteps: [
              { text: "変数分離して両辺を積分すると", latex: `\\int \\frac{1}{x}\\,dx = \\int ${mStr}\\cot t\\,dt \\implies \\log|x| = ${mStr}\\log|\\sin t| + C` },
              { text: "対数を左辺にまとめて", latex: `\\log|x| - \\log|${sinPow}| = C \\implies \\log\\left|\\frac{x}{${sinPow}}\\right| = C` },
              { text: "$\\pm e^C = A$ とおくと", latex: `\\frac{x}{${sinPow}} = \\pm e^C = A \\implies x = A${sinPow}` }
            ],
            lineNotes: [
              "両辺を $x$ で割り $dt$ を掛けて積分します。",
              m === 1 ? "引き算ルールで $\\log|\\frac{x}{\\sin t}| = C$ にまとめます。" : `まず $2\\log|\\sin t| = \\log|\\sin^2 t|$ と係数を肩に乗せてから左辺でまとめます。`,
              "対数と絶対値を外して $A = \\pm e^C$ と置き、分母を払います。"
            ],
            rubric: ["変数分離と積分が正しい（3点）", "対数整理と $A = \\pm e^C$ の明記がある（4点）", `一般解 $x = A${sinPow}$ が正しい（3点）`]
          },
          {
            label: "(4)",
            points: 5,
            prompt: `初期条件「t = π/6 の時、x = ${c}」を満たす特殊解を求めよ。`,
            latex: `t = \\frac{\\pi}{6} \\text{ のとき } x = ${c}`,
            answerShort: `x = ${A} ${m === 1 ? "sin t" : `sin^${m} t`}`,
            overview: `$\\sin\\frac{\\pi}{6} = \\frac{1}{2}$ を使って $A$ を求めます。`,
            solutionSteps: [
              { text: `$t = \\frac{\\pi}{6},\\ x = ${c}$ を代入すると（$\\sin\\frac{\\pi}{6} = \\frac{1}{2}$）`, latex: `${c} = A\\left(\\frac{1}{2}\\right)^{${m}} = \\frac{A}{${Math.pow(2, m)}} \\implies A = ${A}` },
              { text: "よって求める特殊解は", latex: `x = ${A}${sinPow}` }
            ],
            lineNotes: [
              `両辺に $${Math.pow(2, m)}$ を掛けて $A = ${c} \\times ${Math.pow(2, m)} = ${A}$ を得ます。`,
              "求めた $A$ を一般解に戻せば完了です。"
            ],
            rubric: [`$A = ${A}$ の導出がある（3点）`, `特殊解 $x = ${A}${sinPow}$ が正しい（2点）`]
          }
        ]
      };
    }

    // family === "exp"
    const b = randInt(1, 4);
    const A = randInt(2, 5);
    const x0 = A * (1 + b);
    return {
      num: "大問 2",
      title: "変数分離形（指数関数の分数積分と初期条件）",
      points: 25,
      introLatex: `\\frac{dx}{dt} = \\frac{e^t}{e^t + ${b}} x`,
      subQuestions: [
        sub1,
        {
          label: "(2)",
          points: 5,
          prompt: "次の不定積分を求めよ。",
          latex: `\\int \\frac{e^t}{e^t + ${b}}\\,dt`,
          answerShort: `log(e^t + ${b}) + C`,
          overview: `分母 $e^t + ${b}$ を微分するとそのまま分子 $e^t$ になるため (1) の公式が使えます。`,
          solutionSteps: [{
            text: `$(e^t + ${b})' = e^t$ より`,
            latex: `\\int \\frac{(e^t + ${b})'}{e^t + ${b}}\\,dt = \\log(e^t + ${b}) + C`
          }],
          lineNotes: [`$e^t + ${b} > 0$ なので絶対値記号は外しても、$|e^t + ${b}|$ のままでも正解です。`],
          rubric: [`$\\log(e^t + ${b}) + C$ を途中式とともに導いた（5点）`]
        },
        {
          label: "(3)",
          points: 10,
          prompt: "一般解を求めよ。",
          latex: `\\frac{dx}{dt} = \\frac{e^t}{e^t + ${b}} x`,
          answerShort: `x = A(e^t + ${b})`,
          overview: "変数分離して対数を左辺にまとめ、$A = \\pm e^C$ と置いて整理します。",
          solutionSteps: [
            { text: "変数分離して積分すると", latex: `\\log|x| = \\log(e^t + ${b}) + C` },
            { text: "対数をまとめて $\\pm e^C = A$ とおくと", latex: `\\log\\left|\\frac{x}{e^t + ${b}}\\right| = C \\implies x = A(e^t + ${b})` }
          ],
          lineNotes: [
            "両辺を $x$ で割り $dt$ を掛けて積分します。",
            "引き算ルールで1つの $\\log$ にまとめ、対数と絶対値を外します。"
          ],
          rubric: ["変数分離と積分（3点）", "対数整理と $A = \\pm e^C$ の明記（4点）", `一般解 $x = A(e^t + ${b})$（3点）`]
        },
        {
          label: "(4)",
          points: 5,
          prompt: `初期条件「t = 0 の時、x = ${x0}」を満たす特殊解を求めよ。`,
          latex: `t = 0 \\text{ のとき } x = ${x0}`,
          answerShort: `x = ${A}(e^t + ${b})`,
          overview: "$e^0 = 1$ を忘れずに代入して $A$ を求めます。",
          solutionSteps: [
            { text: `$t = 0,\\ x = ${x0}$ を代入すると（$e^0 = 1$）`, latex: `${x0} = A(1 + ${b}) = ${1 + b}A \\implies A = ${A}` },
            { text: "よって特殊解は", latex: `x = ${A}(e^t + ${b})` }
          ],
          lineNotes: [`$e^0 = 1$ より括弧の中は $${1 + b}$。両辺を $${1 + b}$ で割って $A = ${A}$ です。`, "求めた $A$ を戻せば完成です。"],
          rubric: [`$A = ${A}$ の導出（3点）`, `特殊解 $x = ${A}(e^t + ${b})$（2点）`]
        }
      ]
    };
  }

  // ==================== 大問 3（20点：10+10）1階線形・定数変化法 ====================
  function makeQ3() {
    const family = pick(["cot", "tan", "exp_lin", "pow_t", "sin_exp"]);

    if (family === "cot") {
      const a = randInt(1, 4);
      const aStr = coef(a);
      const inner = a === 1 ? "-t\\cos t + \\sin t + C" : `${a}(-t\\cos t + \\sin t) + C`;
      return {
        num: "大問 3",
        title: "1階線形微分方程式（定数変化法・部分積分）",
        points: 20,
        introLatex: `\\frac{dx}{dt} - x\\cot t = ${aStr}t\\sin^2 t`,
        subQuestions: [
          {
            label: "(1)",
            points: 10,
            prompt: "斉次形 dx/dt - x cot t = 0 の一般解を求めよ。（cot t = cos t / sin t）",
            latex: "\\frac{dx}{dt} - x\\cot t = 0",
            answerShort: "x = A sin t",
            overview: "定数変化法の準備として、まず右辺を $0$ にした斉次形を変数分離で解きます。",
            solutionSteps: [
              { text: "変数分離して積分すると", latex: "\\int \\frac{1}{x}\\,dx = \\int \\frac{\\cos t}{\\sin t}\\,dt \\implies \\log|x| = \\log|\\sin t| + C" },
              { text: "対数をまとめ $\\pm e^C = A$ とおくと", latex: "\\log\\left|\\frac{x}{\\sin t}\\right| = C \\implies x = A\\sin t" }
            ],
            lineNotes: [
              "$-x\\cot t$ を移項して変数分離します。$(\\sin t)' = \\cos t$ なのでそのまま $\\log|\\sin t|$ です。",
              "対数の引き算で1つにまとめ、対数と絶対値を外して $A = \\pm e^C$ と置きます。"
            ],
            rubric: ["変数分離と積分 $\\log|x| = \\log|\\sin t| + C$（4点）", "対数整理と $A = \\pm e^C$ の明記（3点）", "一般解 $x = A\\sin t$（3点）"]
          },
          {
            label: "(2)",
            points: 10,
            prompt: "定数変化法により元の微分方程式の一般解を求めよ。",
            latex: `\\frac{dx}{dt} - x\\cot t = ${aStr}t\\sin^2 t`,
            answerShort: `x = (${inner}) sin t`,
            overview: "$x = A(t)\\sin t$ を元の式へ代入して $A'(t)$ を求め、瞬間部分積分で積分します。",
            solutionSteps: [
              { text: "$x = A(t)\\sin t$ とおくと $\\frac{dx}{dt} = A'\\sin t + A\\cos t$。元の式に代入して", latex: `A'\\sin t + A\\cos t - A\\sin t\\cdot\\frac{\\cos t}{\\sin t} = ${aStr}t\\sin^2 t \\implies A'\\sin t = ${aStr}t\\sin^2 t \\implies A' = ${aStr}t\\sin t` },
              { text: "瞬間部分積分で $A(t)$ を求めると", latex: `A(t) = \\int ${aStr}t\\sin t\\,dt = ${inner}` },
              { text: "よって一般解は", latex: `x = (${inner})\\sin t` }
            ],
            lineNotes: [
              "$A\\cos t$ の項が綺麗に打ち消し合い、両辺を $\\sin t$ で割ると $A' = " + aStr + "t\\sin t$ だけ残ります。",
              "瞬間部分積分（左：$t \\to 1 \\to 0$、右：$\\sin t \\to -\\cos t \\to -\\sin t$、符号：$+, -, +$）より $\\int t\\sin t\\,dt = -t\\cos t + \\sin t$ です。",
              "最後に $A(t)$ を $x = A(t)\\sin t$ へ戻して完了です（括弧をつけて全体に $\\sin t$ を掛ける）。"
            ],
            rubric: [`$A' = ${aStr}t\\sin t$ を導いた（4点）`, `部分積分で $A(t) = ${inner}$ を正確に求めた（4点）`, "最後に $\\sin t$ を掛けて一般解を書いた（2点）"]
          }
        ]
      };
    }

    if (family === "tan") {
      const a = randInt(1, 4);
      const aStr = coef(a);
      const inner = a === 1 ? "t\\sin t + \\cos t + C" : `${a}(t\\sin t + \\cos t) + C`;
      return {
        num: "大問 3",
        title: "1階線形微分方程式（定数変化法・部分積分）",
        points: 20,
        introLatex: `\\frac{dx}{dt} + x\\tan t = ${aStr}t\\cos^2 t`,
        subQuestions: [
          {
            label: "(1)",
            points: 10,
            prompt: "斉次形 dx/dt + x tan t = 0 の一般解を求めよ。",
            latex: "\\frac{dx}{dt} + x\\tan t = 0",
            answerShort: "x = A cos t",
            overview: "移項して変数分離します。$-\\sin t = (\\cos t)'$ なのでマイナスが綺麗に吸収されます。",
            solutionSteps: [
              { text: "変数分離すると", latex: "\\int \\frac{1}{x}\\,dx = -\\int \\frac{\\sin t}{\\cos t}\\,dt = \\int \\frac{(\\cos t)'}{\\cos t}\\,dt \\implies \\log|x| = \\log|\\cos t| + C" },
              { text: "対数をまとめ $\\pm e^C = A$ とおくと", latex: "\\log\\left|\\frac{x}{\\cos t}\\right| = C \\implies x = A\\cos t" }
            ],
            lineNotes: [
              "$-\\sin t$ がちょうど $(\\cos t)'$ なので、積分すると符号はプラスの $\\log|\\cos t|$ になります。",
              "対数の引き算でまとめて絶対値を外せば $x = A\\cos t$ です。"
            ],
            rubric: ["負号処理と積分 $\\log|x| = \\log|\\cos t| + C$（5点）", "$x = A\\cos t$ を正しく導いた（5点）"]
          },
          {
            label: "(2)",
            points: 10,
            prompt: "定数変化法により元の微分方程式の一般解を求めよ。",
            latex: `\\frac{dx}{dt} + x\\tan t = ${aStr}t\\cos^2 t`,
            answerShort: `x = (${inner}) cos t`,
            overview: "$x = A(t)\\cos t$ を代入して $A'$ を求め、瞬間部分積分で積分します。",
            solutionSteps: [
              { text: "$x = A(t)\\cos t$ とおくと $\\frac{dx}{dt} = A'\\cos t - A\\sin t$。代入して", latex: `A'\\cos t - A\\sin t + A\\cos t\\cdot\\frac{\\sin t}{\\cos t} = ${aStr}t\\cos^2 t \\implies A' = ${aStr}t\\cos t` },
              { text: "瞬間部分積分で $A(t)$ を求めると", latex: `A(t) = \\int ${aStr}t\\cos t\\,dt = ${inner}` },
              { text: "よって一般解は", latex: `x = (${inner})\\cos t` }
            ],
            lineNotes: [
              "$-A\\sin t$ と $+A\\sin t$ が打ち消し合い、両辺を $\\cos t$ で割ると $A' = " + aStr + "t\\cos t$ になります。",
              "瞬間部分積分（左：$t \\to 1 \\to 0$、右：$\\cos t \\to \\sin t \\to -\\cos t$、符号：$+, -, +$）より $\\int t\\cos t\\,dt = t\\sin t + \\cos t$ です。",
              "$A(t)$ を $x = A(t)\\cos t$ に戻して完成です。"
            ],
            rubric: [`$A' = ${aStr}t\\cos t$ を導いた（4点）`, `部分積分で $A(t) = ${inner}$ を正確に求めた（4点）`, "最後に $\\cos t$ を掛けて一般解を書いた（2点）"]
          }
        ]
      };
    }

    if (family === "exp_lin") {
      const k = randInt(1, 3);
      const c = randInt(1, 3);
      const deg = pick([1, 2]);
      const kStr = coef(k);
      if (deg === 1) {
        const rhsCoef = 2 * c;
        return {
          num: "大問 3",
          title: "1階線形微分方程式（定数変化法・指数関数）",
          points: 20,
          introLatex: `\\frac{dx}{dt} - ${kStr}x = ${rhsCoef}t e^{${kStr}t}`,
          subQuestions: [
            {
              label: "(1)",
              points: 10,
              prompt: `斉次形 dx/dt - ${kStr}x = 0 の一般解を求めよ。`,
              latex: `\\frac{dx}{dt} - ${kStr}x = 0`,
              answerShort: `x = Ae^(${kStr}t)`,
              overview: "右辺を $0$ にした斉次形を変数分離で解きます。",
              solutionSteps: [
                { text: "変数分離して積分すると", latex: `\\int \\frac{1}{x}\\,dx = \\int ${k}\\,dt \\implies \\log|x| = ${kStr}t + C` },
                { text: "$\\pm e^C = A$ とおくと", latex: `|x| = e^{${kStr}t + C} = e^C e^{${kStr}t} \\implies x = Ae^{${kStr}t}` }
              ],
              lineNotes: ["定数 $" + k + "$ の積分は $" + kStr + "t + C$ です。", "指数法則 $e^{" + kStr + "t+C} = e^C e^{" + kStr + "t}$ で分離し、$\\pm e^C = A$ と置きます。"],
              rubric: [`変数分離と積分 $\\log|x| = ${kStr}t + C$（5点）`, `$A = \\pm e^C$ を明記し $x = Ae^{${kStr}t}$ を導いた（5点）`]
            },
            {
              label: "(2)",
              points: 10,
              prompt: "定数変化法により元の微分方程式の一般解を求めよ。",
              latex: `\\frac{dx}{dt} - ${kStr}x = ${rhsCoef}t e^{${kStr}t}`,
              answerShort: `x = (${coef(c)}t² + C)e^(${kStr}t)`,
              overview: "$x = A(t)e^{" + kStr + "t}$ を積の微分して代入すると、指数部分が綺麗に約分されます。",
              solutionSteps: [
                { text: `$x = A(t)e^{${kStr}t}$ とおくと $\\frac{dx}{dt} = A'e^{${kStr}t} + ${kStr}Ae^{${kStr}t}$。元の式に代入して`, latex: `A'e^{${kStr}t} = ${rhsCoef}t e^{${kStr}t} \\implies A' = ${rhsCoef}t` },
                { text: "積分して $A(t)$ を求め、$x$ に戻すと", latex: `A(t) = ${coef(c)}t^2 + C \\implies x = (${coef(c)}t^2 + C)e^{${kStr}t}` }
              ],
              lineNotes: [
                `$+${kStr}Ae^{${kStr}t}$ と $-${kStr}Ae^{${kStr}t}$ が打ち消し合い、両辺を $e^{${kStr}t}$ で割ると $A' = ${rhsCoef}t$ だけ残ります。`,
                `$\\int ${rhsCoef}t\\,dt = ${coef(c)}t^2 + C$。最後に $e^{${kStr}t}$ を括弧全体に掛けて一般解にします。`
              ],
              rubric: [`$A' = ${rhsCoef}t$ を導いた（5点）`, `積分して $x = (${coef(c)}t^2 + C)e^{${kStr}t}$ を得た（5点）`]
            }
          ]
        };
      }
      const rhsCoef = 3 * c;
      return {
        num: "大問 3",
        title: "1階線形微分方程式（定数変化法・指数関数）",
        points: 20,
        introLatex: `\\frac{dx}{dt} + ${kStr}x = ${rhsCoef}t^2 e^{-${kStr}t}`,
        subQuestions: [
          {
            label: "(1)",
            points: 10,
            prompt: `斉次形 dx/dt + ${kStr}x = 0 の一般解を求めよ。`,
            latex: `\\frac{dx}{dt} + ${kStr}x = 0`,
            answerShort: `x = Ae^(-${kStr}t)`,
            overview: "移項してマイナス符号に注意しながら変数分離で解きます。",
            solutionSteps: [
              { text: "変数分離して積分すると", latex: `\\int \\frac{1}{x}\\,dx = -\\int ${k}\\,dt \\implies \\log|x| = -${kStr}t + C` },
              { text: "$\\pm e^C = A$ とおくと", latex: `x = Ae^{-${kStr}t}` }
            ],
            lineNotes: [`$+${kStr}x$ を右辺に移すのでマイナスがつきます。`, "$e^{-" + kStr + "t + C} = e^C e^{-" + kStr + "t}$ より $\\pm e^C = A$ と置きます。"],
            rubric: [`変数分離と積分 $\\log|x| = -${kStr}t + C$（5点）`, `$x = Ae^{-${kStr}t}$ を導いた（5点）`]
          },
          {
            label: "(2)",
            points: 10,
            prompt: "定数変化法により元の微分方程式の一般解を求めよ。",
            latex: `\\frac{dx}{dt} + ${kStr}x = ${rhsCoef}t^2 e^{-${kStr}t}`,
            answerShort: `x = (${coef(c)}t³ + C)e^(-${kStr}t)`,
            overview: "$x = A(t)e^{-" + kStr + "t}$ を代入すると $e^{-" + kStr + "t}$ が両辺で消えます。",
            solutionSteps: [
              { text: `$x = A(t)e^{-${kStr}t}$ を代入すると $A$ の項が打ち消し合い`, latex: `A'e^{-${kStr}t} = ${rhsCoef}t^2 e^{-${kStr}t} \\implies A' = ${rhsCoef}t^2` },
              { text: "積分して一般解を求めると", latex: `A(t) = ${coef(c)}t^3 + C \\implies x = (${coef(c)}t^3 + C)e^{-${kStr}t}` }
            ],
            lineNotes: [
              `積の微分の $-${kStr}Ae^{-${kStr}t}$ と元の式の $+${kStr}Ae^{-${kStr}t}$ が消え、両辺を $e^{-${kStr}t}$ で割ります。`,
              `$\\int ${rhsCoef}t^2\\,dt = ${coef(c)}t^3 + C$。忘れずに $e^{-${kStr}t}$ を掛けて戻します。`
            ],
            rubric: [`$A' = ${rhsCoef}t^2$ を導いた（5点）`, `一般解 $x = (${coef(c)}t^3 + C)e^{-${kStr}t}$ を得た（5点）`]
          }
        ]
      };
    }

    if (family === "pow_t") {
      const m = pick([2, 3]);
      const c = randInt(1, 4);
      const tPow = `t^{${m}}`;
      const rhsPow = m === 2 ? "t" : "t^2";
      const cStr = coef(c);
      return {
        num: "大問 3",
        title: "1階線形微分方程式（定数変化法・対数処理）",
        points: 20,
        introLatex: `\\frac{dx}{dt} - \\frac{${m}}{t}x = ${cStr}${rhsPow}`,
        subQuestions: [
          {
            label: "(1)",
            points: 10,
            prompt: `斉次形 dx/dt - (${m}/t)x = 0 の一般解を求めよ。`,
            latex: `\\frac{dx}{dt} - \\frac{${m}}{t}x = 0`,
            answerShort: `x = A t^${m}`,
            overview: `対数法則 $${m}\\log|t| = \\log|t^{${m}}|$ で係数を中に入れてからまとめるのがポイントです。`,
            solutionSteps: [
              { text: "変数分離して積分すると", latex: `\\int \\frac{1}{x}\\,dx = \\int \\frac{${m}}{t}\\,dt \\implies \\log|x| = ${m}\\log|t| + C = \\log|${tPow}| + C` },
              { text: "対数をまとめ $\\pm e^C = A$ とおくと", latex: `\\log\\left|\\frac{x}{${tPow}}\\right| = C \\implies x = A${tPow}` }
            ],
            lineNotes: [
              `$p\\log M = \\log M^p$ を使って $${m}\\log|t|$ を $\\log|${tPow}|$ に直してから左辺と合体させます。`,
              "対数と絶対値を外して $A = \\pm e^C$ と置けば $x = A" + tPow + "$ です。"
            ],
            rubric: [`$${m}\\log|t| = \\log|${tPow}|$ の処理ができている（5点）`, `一般解 $x = A${tPow}$ を導いた（5点）`]
          },
          {
            label: "(2)",
            points: 10,
            prompt: "定数変化法により元の微分方程式の一般解を求めよ。",
            latex: `\\frac{dx}{dt} - \\frac{${m}}{t}x = ${cStr}${rhsPow}`,
            answerShort: `x = (${cStr}log|t| + C) t^${m}`,
            overview: `$x = A(t)${tPow}$ を代入すると $A' = \\frac{${c}}{t}$ というシンプルな形になります。`,
            solutionSteps: [
              { text: `$x = A(t)${tPow}$ を積の微分して元の式に代入すると`, latex: `A'${tPow} + ${m}A${rhsPow} - \\frac{${m}}{t}A${tPow} = ${cStr}${rhsPow} \\implies A'${tPow} = ${cStr}${rhsPow} \\implies A' = \\frac{${c}}{t}` },
              { text: "積分して一般解を求めると", latex: `A(t) = ${cStr}\\log|t| + C \\implies x = (${cStr}\\log|t| + C)${tPow}` }
            ],
            lineNotes: [
              `$+${m}A${rhsPow}$ と $-${m}A${rhsPow}$ が消え、両辺を $${tPow}$ で割ると $\\frac{${cStr}${rhsPow}}{${tPow}} = \\frac{${c}}{t}$ です。`,
              `$\\int \\frac{${c}}{t}dt = ${cStr}\\log|t| + C$。最後に $${tPow}$ を括弧全体に掛けて戻します。`
            ],
            rubric: [`$A' = \\frac{${c}}{t}$ を導いた（5点）`, `一般解 $x = (${cStr}\\log|t| + C)${tPow}$ を正しく書いた（5点）`]
          }
        ]
      };
    }

    // family === "sin_exp"
    const c = randInt(1, 3);
    const rhsCoef = 2 * c;
    return {
      num: "大問 3",
      title: "1階線形微分方程式（定数変化法・三角関数）",
      points: 20,
      introLatex: `\\frac{dx}{dt} + x\\sin t = ${rhsCoef}t e^{\\cos t}`,
      subQuestions: [
        {
          label: "(1)",
          points: 10,
          prompt: "斉次形 dx/dt + x sin t = 0 の一般解を求めよ。",
          latex: "\\frac{dx}{dt} + x\\sin t = 0",
          answerShort: "x = A e^(cos t)",
          overview: "$-\\int \\sin t\\,dt = +\\cos t$ の符号に気をつけて変数分離します。",
          solutionSteps: [
            { text: "変数分離して積分すると", latex: "\\int \\frac{1}{x}\\,dx = -\\int \\sin t\\,dt \\implies \\log|x| = \\cos t + C" },
            { text: "$\\pm e^C = A$ とおくと", latex: "x = Ae^{\\cos t}" }
          ],
          lineNotes: [
            "$\\int \\sin t\\,dt = -\\cos t$ なので、前のマイナスと合わせて $+\\cos t$ になります。",
            "$|x| = e^{\\cos t + C} = e^C e^{\\cos t}$ から絶対値を外して $A = \\pm e^C$ と置きます。"
          ],
          rubric: ["符号ミスなく $\\log|x| = \\cos t + C$ を求めた（5点）", "$x = Ae^{\\cos t}$ を導いた（5点）"]
        },
        {
          label: "(2)",
          points: 10,
          prompt: "定数変化法により元の微分方程式の一般解を求めよ。",
          latex: `\\frac{dx}{dt} + x\\sin t = ${rhsCoef}t e^{\\cos t}`,
          answerShort: `x = (${coef(c)}t² + C)e^(cos t)`,
          overview: "$x = A(t)e^{\\cos t}$ を代入すると $e^{\\cos t}$ が両辺で約分されます。",
          solutionSteps: [
            { text: "$x = A(t)e^{\\cos t}$ を元の式に代入すると", latex: `A'e^{\\cos t} - A\\sin t\\,e^{\\cos t} + Ae^{\\cos t}\\sin t = ${rhsCoef}t e^{\\cos t} \\implies A' = ${rhsCoef}t` },
            { text: "積分して一般解を求めると", latex: `A(t) = ${coef(c)}t^2 + C \\implies x = (${coef(c)}t^2 + C)e^{\\cos t}` }
          ],
          lineNotes: [
            "$(e^{\\cos t})' = (-\\sin t)e^{\\cos t}$ なので $A$ の項が綺麗に消え、両辺を $e^{\\cos t}$ で割ると $A' = " + rhsCoef + "t$ になります。",
            `積分して $A(t) = ${coef(c)}t^2 + C$。最後に $e^{\\cos t}$ を掛けて完了です。`
          ],
          rubric: [`$A' = ${rhsCoef}t$ を導いた（5点）`, `一般解 $x = (${coef(c)}t^2 + C)e^{\\cos t}$ を正しく書いた（5点）`]
        }
      ]
    };
  }

  // ==================== 大問 4（20点：5+5+10）同次形 ====================
  function makeQ4() {
    const family = pick(["r3_style", "exp_hom", "lin_hom"]);

    if (family === "r3_style") {
      const p = randInt(1, 4);
      const s = pick([-1, 1]);
      const b = randInt(1, 3);
      const p1 = p + 1;
      const signStr = s > 0 ? "+" : "-";
      const rhsLatex = `\\frac{${p1}x^2 ${signStr} ${coef(b)}t^2}{xt}`;
      const pStr = coef(p);
      const sb = s * b;
      const sbStr = s > 0 ? `${b}` : `-${b}`;
      const logPart = s > 0 ? `${coef(b)}\\log|t| + C` : `C - ${coef(b)}\\log|t|`;
      return {
        num: "大問 4",
        title: "同次形微分方程式（u = x/t の置換）",
        points: 20,
        introLatex: `\\frac{dx}{dt} + ${pStr}\\frac{x}{t} = ${rhsLatex} \\quad \\cdots \\text{★}`,
        subQuestions: [
          {
            label: "(1)",
            points: 5,
            prompt: "u = x/t とおく時、右辺を u の式で表せ。",
            latex: rhsLatex,
            answerShort: `${p1}u ${signStr} ${b}/u`,
            overview: "$x = ut$ を代入して分母分子の $t^2$ を約分します。",
            solutionSteps: [{
              text: "$x = ut$ を代入して約分すると",
              latex: `\\frac{${p1}(ut)^2 ${signStr} ${coef(b)}t^2}{(ut)t} = \\frac{${p1}u^2 ${signStr} ${b}}{u} = ${p1}u ${signStr} \\frac{${b}}{u}`
            }],
            lineNotes: [`分母分子とも $t^2$ でくくれて約分されます。2つの項に分けて $${p1}u ${signStr} \\frac{${b}}{u}$ にすると (2) が見やすくなります。`],
            rubric: ["$x = ut$ の代入と約分の途中式がある（2点）", `$\\frac{${p1}u^2 ${signStr} ${b}}{u}$ または $${p1}u ${signStr} \\frac{${b}}{u}$ が正しい（3点）`]
          },
          {
            label: "(2)",
            points: 5,
            prompt: "u = x/t とおく時、元の微分方程式★を u の微分方程式に直せ。",
            latex: `\\frac{dx}{dt} + ${pStr}\\frac{x}{t} = ${rhsLatex}`,
            answerShort: `(du/dt)t = ${sbStr}/u`,
            overview: "同次形の3点セット「$u = \\frac{x}{t},\\ x = ut,\\ \\frac{dx}{dt} = \\frac{du}{dt}t + u$」を★に代入します。",
            solutionSteps: [
              { text: "$x = ut$ より $\\frac{dx}{dt} = \\frac{du}{dt}t + u$。★に代入すると", latex: `\\frac{du}{dt}t + u + ${pStr}u = ${p1}u ${signStr} \\frac{${b}}{u}` },
              { text: `両辺の $${p1}u$ を消去すると`, latex: `\\frac{du}{dt}t = ${s < 0 ? "-" : ""}\\frac{${b}}{u}` }
            ],
            lineNotes: [
              `左辺は $\\frac{du}{dt}t + (1 + ${p})u = \\frac{du}{dt}t + ${p1}u$ になります。`,
              `右辺の $${p1}u$ と打ち消し合って、きれいな変数分離形が残ります。`
            ],
            rubric: ["$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ の導出・代入がある（2点）", `$\\frac{du}{dt}t = ${s < 0 ? "-" : ""}\\frac{${b}}{u}$ まで整理できている（3点）`]
          },
          {
            label: "(3)",
            points: 10,
            prompt: "この微分方程式の一般解を求めよ。",
            latex: "",
            answerShort: `x² = 2t²(${s > 0 ? `${coef(b)}log|t| + C` : `C - ${coef(b)}log|t|`})`,
            overview: "(2) を変数分離して積分し、最後に必ず $u = \\frac{x}{t}$ を戻します。",
            solutionSteps: [
              { text: "変数分離して両辺を積分すると", latex: `\\int u\\,du = ${s < 0 ? "-" : ""}\\int \\frac{${b}}{t}\\,dt \\implies \\frac{1}{2}u^2 = ${logPart}` },
              { text: "$u = \\frac{x}{t}$ を戻して両辺に $2t^2$ を掛けると", latex: `\\frac{x^2}{2t^2} = ${logPart} \\implies x^2 = 2t^2(${logPart})` }
            ],
            lineNotes: [
              "両辺に $u$ を掛け、$t$ で割って $dt$ を掛けて積分します。",
              "$u^2 = \\frac{x^2}{t^2}$ を元に戻し、分母の $2t^2$ を払って整理します（$2C = C_1$ と置き直してもOK）。"
            ],
            rubric: [`積分 $\\frac{1}{2}u^2 = ${logPart}$ が正しい（5点）`, "$u = \\frac{x}{t}$ を戻して $x$ と $t$ の式にしている（5点）"]
          }
        ]
      };
    }

    if (family === "exp_hom") {
      const a = pick([1, 2]);
      const b = randInt(1, 3);
      const aStr = coef(a), bStr = coef(b);
      const ab = a * b;
      return {
        num: "大問 4",
        title: "同次形微分方程式（指数関数を含む同次形）",
        points: 20,
        introLatex: `\\frac{dx}{dt} = \\frac{x}{t} + ${bStr}e^{-${aStr}\\frac{x}{t}} \\quad \\cdots \\text{★}`,
        subQuestions: [
          {
            label: "(1)",
            points: 5,
            prompt: "u = x/t とおく時、右辺を u の式で表せ。",
            latex: `\\frac{x}{t} + ${bStr}e^{-${aStr}\\frac{x}{t}}`,
            answerShort: `u + ${bStr}e^(-${aStr}u)`,
            overview: "式の中の $\\frac{x}{t}$ をすべて $u$ に置き換えます。",
            solutionSteps: [{ text: "$u = \\frac{x}{t}$ をそのまま代入して", latex: `u + ${bStr}e^{-${aStr}u}` }],
            lineNotes: ["右辺がもともと $\\frac{x}{t}$ だけで書かれているので直接 $u$ に書き換えられます。"],
            rubric: [`$u + ${bStr}e^{-${aStr}u}$ が正しい（5点）`]
          },
          {
            label: "(2)",
            points: 5,
            prompt: "元の微分方程式★を u の微分方程式に直せ。",
            latex: `\\frac{dx}{dt} = \\frac{x}{t} + ${bStr}e^{-${aStr}\\frac{x}{t}}`,
            answerShort: `(du/dt)t = ${bStr}e^(-${aStr}u)`,
            overview: "$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ を代入すると両辺の $u$ が消えます。",
            solutionSteps: [{
              text: "$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ を代入して両辺の $u$ を消すと",
              latex: `\\frac{du}{dt}t + u = u + ${bStr}e^{-${aStr}u} \\implies \\frac{du}{dt}t = ${bStr}e^{-${aStr}u}`
            }],
            lineNotes: ["両辺に $+u$ があるためそのまま消去でき、変数分離形になります。"],
            rubric: ["$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ の代入がある（2点）", `$\\frac{du}{dt}t = ${bStr}e^{-${aStr}u}$ が正しい（3点）`]
          },
          {
            label: "(3)",
            points: 10,
            prompt: "この微分方程式の一般解を求めよ。",
            latex: "",
            answerShort: `e^(${aStr}x/t) = ${coef(ab)}log|t| + C₁`,
            overview: "$e^{-" + aStr + "u} = \\frac{1}{e^{" + aStr + "u}}$ なので両辺に $e^{" + aStr + "u}$ を掛けて変数分離します。",
            solutionSteps: [
              { text: "変数分離して両辺を積分すると", latex: `\\int e^{${aStr}u}\\,du = \\int \\frac{${b}}{t}\\,dt \\implies ${a === 1 ? "" : `\\frac{1}{${a}}`}e^{${aStr}u} = ${bStr}\\log|t| + C` },
              { text: `$u = \\frac{x}{t}$ を戻して整理すると${a === 1 ? "" : `（$${a}C = C_1$ とおく）`}`, latex: a === 1 ? `e^{\\frac{x}{t}} = ${bStr}\\log|t| + C` : `e^{\\frac{${a}x}{t}} = ${ab}\\log|t| + C_1` }
            ],
            lineNotes: [
              a === 1 ? "左辺は $\\int e^u du = e^u$、右辺は $" + bStr + "\\log|t| + C$ です。" : `$\\int e^{${a}u}du = \\frac{1}{${a}}e^{${a}u}$。係数 $\\frac{1}{${a}}$ を落とさないように注意します。`,
              "最後に $u = \\frac{x}{t}$ を戻します（対数の定義で $x = \\cdots$ の形まで解いても正解です）。"
            ],
            rubric: ["変数分離と積分が正確（5点）", "$u = \\frac{x}{t}$ を戻して一般解を表している（5点）"]
          }
        ]
      };
    }

    // family === "lin_hom": dx/dt = (a x + k0(a-1) t) / t
    const a = pick([2, 3, 4]);
    const k0 = pick([-3, -2, -1, 1, 2, 3]);
    const b = k0 * (a - 1);
    const bTerm = b > 0 ? `+ ${coef(b)}t` : `- ${coef(-b)}t`;
    const bNum = b > 0 ? `+ ${b}` : `- ${-b}`;
    const kTerm = k0 > 0 ? `+ ${k0}` : `- ${-k0}`;
    const kNegTerm = k0 > 0 ? `- ${k0}` : `+ ${-k0}`;
    const kNegT = k0 > 0 ? `- ${coef(k0)}t` : `+ ${coef(-k0)}t`;
    const a1 = a - 1;
    const tPow = a1 === 1 ? "t" : `t^{${a1}}`;
    return {
      num: "大問 4",
      title: "同次形微分方程式（1次分数型）",
      points: 20,
      introLatex: `\\frac{dx}{dt} = \\frac{${a}x ${bTerm}}{t} \\quad \\cdots \\text{★}`,
      subQuestions: [
        {
          label: "(1)",
          points: 5,
          prompt: "u = x/t とおく時、右辺を u の式で表せ。",
          latex: `\\frac{${a}x ${bTerm}}{t}`,
          answerShort: `${a}u ${bNum}`,
          overview: "分母の $t$ で各項を割り、$\\frac{x}{t} = u$ に書き換えます。",
          solutionSteps: [{ text: "分母 $t$ で割って $u = \\frac{x}{t}$ を用いると", latex: `${a}\\frac{x}{t} ${bNum} = ${a}u ${bNum}` }],
          lineNotes: ["$x = ut$ を代入して $\\frac{" + a + "ut " + bTerm + "}{t}$ の $t$ を約分しても同じ結果になります。"],
          rubric: [`$${a}u ${bNum}$ を正しく求めた（5点）`]
        },
        {
          label: "(2)",
          points: 5,
          prompt: "元の微分方程式★を u の微分方程式に直せ。",
          latex: `\\frac{dx}{dt} = \\frac{${a}x ${bTerm}}{t}`,
          answerShort: `(du/dt)t = ${coef(a1)}(u ${kTerm})`,
          overview: "$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ を代入し、$+u$ を右辺へ移項してくくります。",
          solutionSteps: [{
            text: "$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ を代入して整理すると",
            latex: `\\frac{du}{dt}t + u = ${a}u ${bNum} \\implies \\frac{du}{dt}t = ${coef(a1)}u ${bNum} = ${coef(a1)}(u ${kTerm})`
          }],
          lineNotes: [`右辺から $u$ を引くと $${coef(a1)}u ${bNum}$。定数 $${a1}$ でくくると次の変数分離が非常に楽になります。`],
          rubric: ["$\\frac{dx}{dt} = \\frac{du}{dt}t + u$ の代入がある（2点）", `$\\frac{du}{dt}t = ${coef(a1)}(u ${kTerm})$ に整理できた（3点）`]
        },
        {
          label: "(3)",
          points: 10,
          prompt: "この微分方程式の一般解を求めよ。",
          latex: "",
          answerShort: `x = At^${a} ${kNegT}`,
          overview: "変数分離して対数をまとめ、最後に $u = \\frac{x}{t}$ を戻します。",
          solutionSteps: [
            { text: "変数分離して積分すると", latex: `\\int \\frac{du}{u ${kTerm}} = \\int \\frac{${a1}}{t}\\,dt \\implies \\log|u ${kTerm}| = ${coef(a1)}\\log|t| + C = \\log|${tPow}| + C` },
            { text: "対数をまとめて $\\pm e^C = A$ とおくと", latex: `\\log\\left|\\frac{u ${kTerm}}{${tPow}}\\right| = C \\implies u ${kTerm} = A${tPow} \\implies u = A${tPow} ${kNegTerm}` },
            { text: "$u = \\frac{x}{t}$ を戻して両辺に $t$ を掛けると", latex: `\\frac{x}{t} = A${tPow} ${kNegTerm} \\implies x = At^{${a}} ${kNegT}` }
          ],
          lineNotes: [
            a1 === 1 ? "両辺とも基本の $\\log$ 積分になります。" : `右辺の $${a1}\\log|t|$ は対数法則で $\\log|${tPow}|$ にしてからまとめます。`,
            "対数の引き算で左辺に集め、対数と絶対値を外して $A = \\pm e^C$ と置きます。",
            "最後に $u = \\frac{x}{t}$ を戻し、両辺に $t$ を掛けて $x =$ の形にすれば完成です。"
          ],
          rubric: [`積分と対数整理で $u = A${tPow} ${kNegTerm}$ を導いた（6点）`, `$u = \\frac{x}{t}$ を戻して $x = At^{${a}} ${kNegT}$ を得た（4点）`]
        }
      ]
    };
  }

  // ==================== 大問 5（20点：5×4）応用文章題（4系統） ====================
  function makeQ5() {
    const pattern = pick(["cooling", "drag", "decay_growth", "salt_tank"]);

    // --- パターンA：ニュートンの冷却・加熱の法則（順算＆逆算） ---
    if (pattern === "cooling") {
      const isCooling = pick([true, true, false]);
      const askTime = pick([false, false, true]); // 温度を求める or 何分後か逆算
      const t1 = pick([2, 3, 4, 5]);
      const mult = pick([2, 3, 4]);
      const t2 = t1 * mult;
      const pow2 = Math.pow(2, mult);

      let T, x0, diff0;
      if (isCooling) {
        T = pick([10, 15, 18, 20, 22, 25]);
        const qMin = Math.ceil(32 / 4);
        const qMax = Math.floor((95 - T) / 4);
        diff0 = randInt(qMin, Math.max(qMin, qMax)) * 4;
        x0 = T + diff0;
      } else {
        T = pick([20, 24, 26, 28, 30, 32]);
        const qMin = Math.ceil(16 / 4);
        const qMax = Math.floor((T - 2) / 4);
        diff0 = randInt(qMin, Math.max(qMin, qMax)) * 4;
        x0 = T - diff0;
      }

      const A = x0 - T;
      const x1 = T + A / 2;
      const x2 = T + A / pow2;
      const x2Str = fmtNum(x2);
      const diff2Str = fmtNum(Math.abs(A) / pow2);
      const modeWord = isCooling ? "下降" : "上昇";
      const eqLatex = isCooling ? `\\frac{dx}{dt} = -k(x - ${T})` : `\\frac{dx}{dt} = k(${T} - x)`;
      const specLatex = A > 0 ? `x = ${A}e^{-kt} + ${T}` : `x = ${T} - ${-A}e^{-kt}`;

      const sub4 = askTime
        ? {
            label: "(4)",
            points: 5,
            prompt: `放置してから ${t1} 分後に物体は ${x1}° だったとする。物体の温度が ${x2Str}° になるのは放置してから何分後か答えよ。`,
            latex: `x(${t1}) = ${x1},\\quad x(t) = ${x2Str} \\implies t = \\ ?`,
            answerShort: `${t2} 分後`,
            overview: `$e^{-${t1}k} = \\frac{1}{2}$ を求め、目標温度 ${x2Str}° のときの $e^{-tk}$ が $\\frac{1}{2}$ の何乗になっているかを逆算します。`,
            solutionSteps: [
              { text: `$t = ${t1},\\ x = ${x1}$ を特殊解に代入すると`, latex: `${x1} = ${A > 0 ? `${A}e^{-${t1}k} + ${T}` : `${T} - ${-A}e^{-${t1}k}`} \\implies e^{-${t1}k} = \\frac{1}{2}` },
              { text: `次に $x(t) = ${x2Str}$ を代入すると`, latex: `${x2Str} = ${A > 0 ? `${A}e^{-kt} + ${T}` : `${T} - ${-A}e^{-kt}`} \\implies e^{-kt} = \\frac{${diff2Str}}{${Math.abs(A)}} = \\frac{1}{${pow2}} = \\left(\\frac{1}{2}\\right)^{${mult}} = \\left(e^{-${t1}k}\\right)^{${mult}} = e^{-${t2}k}` },
              { text: "指数の肩を比較して", latex: `-kt = -${t2}k \\implies t = ${t2}\\text{ 分後}` }
            ],
            lineNotes: [
              `${t1} 分で温度差がちょうど半分になるため $e^{-${t1}k} = \\frac{1}{2}$ です。`,
              `目標の温度差は $${diff2Str}^\\circ$ で、初期の温度差 $${Math.abs(A)}^\\circ$ の $\\frac{1}{${pow2}} = \\left(\\frac{1}{2}\\right)^{${mult}}$ 倍です。`,
              `半減を ${mult} 回繰り返すことになるため、$${t1} \\times ${mult} = ${t2}$ 分後になります。`
            ],
            rubric: [`$e^{-${t1}k} = \\frac{1}{2}$ を導いた（2点）`, `$e^{-kt} = \\left(\\frac{1}{2}\\right)^{${mult}}$ から $${t2}$ 分後を正確に求めた（3点）`]
          }
        : {
            label: "(4)",
            points: 5,
            prompt: `放置してから ${t1} 分後に物体は ${x1}° だったとする。この時、放置してから ${t2} 分後には物体は何度になっているか答えよ。`,
            latex: `x(${t1}) = ${x1} \\implies x(${t2}) = \\ ?`,
            answerShort: `${x2Str}°`,
            overview: `$k$ を求めずに $e^{-${t1}k}$ の値を塊のまま出し、$e^{-${t2}k} = (e^{-${t1}k})^{${mult}}$ で一発計算します。`,
            solutionSteps: [
              { text: `$t = ${t1},\\ x = ${x1}$ を特殊解に代入すると`, latex: `${x1} = ${A > 0 ? `${A}e^{-${t1}k} + ${T}` : `${T} - ${-A}e^{-${t1}k}`} \\implies ${Math.abs(A) / 2} = ${Math.abs(A)}e^{-${t1}k} \\implies e^{-${t1}k} = \\frac{1}{2}` },
              { text: `$t = ${t2}$ のとき $${t2} = ${t1} \\times ${mult}$ より $e^{-${t2}k} = (e^{-${t1}k})^{${mult}}$ を用いて`, latex: `x(${t2}) = ${T} ${A > 0 ? "+" : "-"} ${Math.abs(A)}\\left(\\frac{1}{2}\\right)^{${mult}} = ${T} ${A > 0 ? "+" : "-"} \\frac{${Math.abs(A)}}{${pow2}} = ${T} ${A > 0 ? "+" : "-"} ${diff2Str} = ${x2Str}^\\circ` }
            ],
            lineNotes: [
              `${t1} 分で温度差が $${Math.abs(A)}^\\circ \\to ${Math.abs(A) / 2}^\\circ$ とちょうど半分になるため $e^{-${t1}k} = \\frac{1}{2}$ です。`,
              `${t2} 分後は ${t1} 分の ${mult} 倍なので、温度差は $\\left(\\frac{1}{2}\\right)^{${mult}} = \\frac{1}{${pow2}}$ 倍の $${diff2Str}^\\circ$ まで縮みます。室温 $${T}^\\circ$ に足し引きして $${x2Str}^\\circ$ です。`
            ],
            rubric: [`$e^{-${t1}k} = \\frac{1}{2}$ を正しく求めた（2点）`, `指数法則を使って $${x2Str}^\\circ$ を正確に求めた（3点）`]
          };

      return {
        num: "大問 5",
        title: `ニュートンの冷却の法則（温度${modeWord}・${askTime ? "時刻逆算" : "温度予測"}）`,
        points: 20,
        introText: isCooling
          ? `${x0}° に温められた物体を室温 ${T}° の部屋に放置した時、物体の温度の下降する割合（変化率）は、物体の温度と室温の差に比例するという。時刻 t における物体の温度を x(t)、比例定数を k（k > 0）とする。`
          : `${x0}° に冷やされた物体を室温 ${T}° の部屋に放置した時、物体の温度の上昇する割合（変化率）は、室温と物体の温度の差に比例するという。時刻 t における物体の温度を x(t)、比例定数を k（k > 0）とする。`,
        subQuestions: [
          {
            label: "(1)",
            points: 5,
            prompt: `この現象を微分方程式で表せ。（答えのみ可。ヒント：「物体の温度の${modeWord}する割合（変化率）」は dx/dt である。）`,
            latex: "",
            answerShort: isCooling ? `dx/dt = -k(x - ${T})` : `dx/dt = k(${T} - x)`,
            overview: isCooling
              ? `温度が下がる（$\\frac{dx}{dt} < 0$）ので、$x - ${T} > 0$ にマイナス符号をつけます。`
              : `温度が上がる（$\\frac{dx}{dt} > 0$）ので、$${T} - x > 0$ にプラスのまま $k$ を掛けます。`,
            solutionSteps: [{
              text: isCooling
                ? `温度は下降（$\\frac{dx}{dt} < 0$）し、$x - ${T} > 0$ なので負号をつけて`
                : `温度は上昇（$\\frac{dx}{dt} > 0$）し、$${T} - x > 0$ なので`,
              latex: isCooling ? `\\frac{dx}{dt} = -k(x - ${T}) \\quad (= k(${T} - x))` : `\\frac{dx}{dt} = k(${T} - x) \\quad (= -k(x - ${T}))`
            }],
            lineNotes: [`どちらも展開すると同じ $-k(x - ${T})$ になります。変化率 $\\frac{dx}{dt}$ の符号が現象（${modeWord}）と一致しているか必ず確認しましょう。`],
            rubric: [`符号を正しくつけ $${eqLatex}$ と表している（5点）`]
          },
          {
            label: "(2)",
            points: 5,
            prompt: "(1) の微分方程式の一般解を求めよ。",
            latex: "",
            answerShort: `x = Ae^(-kt) + ${T}`,
            overview: `$(x - ${T})$ と定数 $-k$ に分けて変数分離で解きます。`,
            solutionSteps: [
              { text: "変数分離して両辺を積分すると", latex: `\\int \\frac{1}{x - ${T}}\\,dx = \\int (-k)\\,dt \\implies \\log|x - ${T}| = -kt + C` },
              { text: "対数と絶対値を外し $\\pm e^C = A$ とおくと", latex: `|x - ${T}| = e^C e^{-kt} \\implies x - ${T} = Ae^{-kt} \\implies x = Ae^{-kt} + ${T}` }
            ],
            lineNotes: [
              `$(x - ${T})' = 1$ なので左辺はそのまま $\\log|x - ${T}|$ になります。`,
              `$e^{-kt+C} = e^C e^{-kt}$ として絶対値を外し、$-${T}$ を移項します。`
            ],
            rubric: ["変数分離と積分の途中式がある（2点）", `$A = \\pm e^C$ を明記し $x = Ae^{-kt} + ${T}$ を導いた（3点）`]
          },
          {
            label: "(3)",
            points: 5,
            prompt: `初期条件「t = 0 の時、x = ${x0}」を満たす特殊解を求めよ。`,
            latex: `t = 0 \\text{ のとき } x = ${x0}`,
            answerShort: A > 0 ? `x = ${A}e^(-kt) + ${T}` : `x = ${T} - ${-A}e^{-kt}`,
            overview: `一般解に $t = 0,\\ x = ${x0}$ を代入して $A$ を求めます（$e^0 = 1$）。`,
            solutionSteps: [
              { text: `$t = 0,\\ x = ${x0}$ を代入すると`, latex: `${x0} = Ae^0 + ${T} = A + ${T} \\implies A = ${A}` },
              { text: "よって求める特殊解は", latex: specLatex }
            ],
            lineNotes: [
              `$e^0 = 1$ より $A = ${x0} - ${T} = ${A}$（初期の物体温度と室温の差）になります。`,
              "求めた $A$ を一般解に戻せば特殊解の完成です。"
            ],
            rubric: [`$A = ${A}$ の導出がある（3点）`, `特殊解 $${specLatex}$ が正しい（2点）`]
          },
          sub4
        ]
      };
    }

    // --- パターンB：空気抵抗のある自由落下と終端速度（課題No.4 問4 準拠！） ---
    if (pattern === "drag") {
      const cfg = pick([
        { m: 2, k: 1, rLatex: "\\frac{1}{2}", invRLatex: "2", vInf: 20 },
        { m: 4, k: 1, rLatex: "\\frac{1}{4}", invRLatex: "4", vInf: 40 },
        { m: 5, k: 1, rLatex: "\\frac{1}{5}", invRLatex: "5", vInf: 50 },
        { m: 3, k: 1, rLatex: "\\frac{1}{3}", invRLatex: "3", vInf: 30 },
        { m: 4, k: 2, rLatex: "\\frac{1}{2}", invRLatex: "2", vInf: 20 },
        { m: 6, k: 2, rLatex: "\\frac{1}{3}", invRLatex: "3", vInf: 30 },
        { m: 2, k: 2, rLatex: "1", invRLatex: "1", vInf: 10 }
      ]);
      const v0 = pick([0, 0, 5]);
      const Cval = v0 - cfg.vInf;
      const rT = cfg.rLatex === "1" ? "t" : `${cfg.rLatex}t`;
      const kStr = coef(cfg.k);
      const specLatex = v0 === 0
        ? `v(t) = ${cfg.vInf}\\left(1 - e^{-${rT}}\\right)`
        : `v(t) = ${cfg.vInf} - ${-Cval}e^{-${rT}}`;

      return {
        num: "大問 5",
        title: "空気抵抗のある落下運動と終端速度（課題No.4 問4 型）",
        points: 20,
        introText: `質量 ${cfg.m} kg の物体を初速度 ${v0} m/s で落下させた時、速度 v(t) に対して比例定数 k = ${cfg.k} の空気抵抗がはたらくものとする。重力加速度を g = 10 m/s² とすると、運動方程式は ${cfg.m}(dv/dt) + ${kStr}v = ${cfg.m * 10} で与えられる。`,
        subQuestions: [
          {
            label: "(1)",
            points: 5,
            prompt: `両辺を質量 ${cfg.m} で割って標準形に直し、その斉次形の一般解を求めよ。`,
            latex: `${cfg.m}\\frac{dv}{dt} + ${kStr}v = ${cfg.m * 10}`,
            answerShort: `v = A e^(-${cfg.rLatex}t)`,
            overview: `まず両辺を $${cfg.m}$ で割って $\\frac{dv}{dt}$ の係数を $1$ にし、右辺を $0$ にした斉次形を変数分離で解きます。`,
            solutionSteps: [
              { text: `両辺を $${cfg.m}$ で割って標準形にすると`, latex: `\\frac{dv}{dt} + ${cfg.rLatex === "1" ? "" : cfg.rLatex}v = 10` },
              { text: "斉次形を変数分離して積分し、$\\pm e^C = A$ とおくと", latex: `\\int \\frac{dv}{v} = -\\int ${cfg.rLatex}\\,dt \\implies \\log|v| = -${rT} + C \\implies v = Ae^{-${rT}}` }
            ],
            lineNotes: [
              `定数変化法を使う前に必ず $\\frac{dv}{dt}$ の係数を $1$ に整えます。`,
              `右辺を $0$ にして移項すると $-${cfg.rLatex}v$。積分して絶対値を外せば $v = Ae^{-${rT}}$ です。`
            ],
            rubric: [`標準形 $\\frac{dv}{dt} + ${cfg.rLatex === "1" ? "" : cfg.rLatex}v = 10$ を導いた（2点）`, `斉次形の解 $v = Ae^{-${rT}}$ が正しい（3点）`]
          },
          {
            label: "(2)",
            points: 5,
            prompt: "(1) の結果を用いて、定数変化法により元の運動方程式の一般解を求めよ。",
            latex: "",
            answerShort: `v = ${cfg.vInf} + Ce^(-${cfg.rLatex}t)`,
            overview: `$v = A(t)e^{-${rT}}$ を元の式へ代入して $A'(t)$ を求め、積分して戻します。`,
            solutionSteps: [
              { text: `$v = A(t)e^{-${rT}}$ を積の微分して元の式に代入すると`, latex: `A'e^{-${rT}} = 10 \\implies A' = 10e^{${rT}}` },
              { text: "積分して $v$ に戻すと", latex: `A(t) = 10 \\cdot ${cfg.invRLatex}e^{${rT}} + C = ${cfg.vInf}e^{${rT}} + C \\implies v = ${cfg.vInf} + Ce^{-${rT}}` }
            ],
            lineNotes: [
              `$A$ の項が打ち消し合って $A'e^{-${rT}} = 10$ だけ残ります。両辺に $e^{+${rT}}$ を掛けて $A' = 10e^{${rT}}$ とします。`,
              `$\\int e^{at}dt = \\frac{1}{a}e^{at}$ より逆数 $${cfg.invRLatex}$ が掛かり、$10 \\times ${cfg.invRLatex} = ${cfg.vInf}$。最後に $e^{-${rT}}$ を掛け戻します。`
            ],
            rubric: [`$A' = 10e^{${rT}}$ から $A(t) = ${cfg.vInf}e^{${rT}} + C$ を導いた（3点）`, `一般解 $v = ${cfg.vInf} + Ce^{-${rT}}$ が正しい（2点）`]
          },
          {
            label: "(3)",
            points: 5,
            prompt: `初期条件「t = 0 の時、v = ${v0}」を満たす特殊解を求めよ。`,
            latex: `v(0) = ${v0}`,
            answerShort: specLatex,
            overview: `一般解に $t = 0,\\ v = ${v0}$ を代入して $C$ を求めます。`,
            solutionSteps: [
              { text: `$t = 0,\\ v = ${v0}$ を代入すると（$e^0 = 1$）`, latex: `${v0} = ${cfg.vInf} + C \\implies C = ${Cval}` },
              { text: "よって特殊解は", latex: specLatex }
            ],
            lineNotes: [
              `$e^0 = 1$ より $C = ${v0} - ${cfg.vInf} = ${Cval}$ です。`,
              "求めた $C$ を一般解に戻せば完了です。"
            ],
            rubric: [`$C = ${Cval}$ を導いた（3点）`, `特殊解 $${specLatex}$ が正しい（2点）`]
          },
          {
            label: "(4)",
            points: 5,
            prompt: "十分時間が経ったときの終端速度 lim(t→∞) v(t) を求めよ。",
            latex: "\\lim_{t \\to \\infty} v(t)",
            answerShort: `${cfg.vInf} m/s`,
            overview: `指数部分が負の無限大へ向かうため $e^{-${rT}} \\to 0$ となることを明記して極限を求めます。`,
            solutionSteps: [{
              text: `$\\lim_{t \\to \\infty} e^{-${rT}} = 0$ より`,
              latex: `\\lim_{t \\to \\infty} v(t) = ${cfg.vInf}\\text{ m/s}`
            }],
            lineNotes: [`重力 $${cfg.m * 10}$ N と空気抵抗 $${kStr}v$ がつり合う速度 $\\frac{mg}{k} = \\frac{${cfg.m * 10}}{${cfg.k}} = ${cfg.vInf}$ m/s と完全に一致します！`],
            rubric: [`$\\lim_{t\\to\\infty} e^{-${rT}} = 0$ の根拠を書き、$${cfg.vInf}$ m/s を求めた（5点）`]
          }
        ]
      };
    }

    // --- パターンC：放射性崩壊 / 細菌の増殖（半減期・倍増時間） ---
    if (pattern === "decay_growth") {
      const isDecay = pick([true, false]);
      const t1 = pick([2, 3, 4, 5]);
      const mult = pick([2, 3, 4]);
      const t2 = t1 * mult;
      const pow2 = Math.pow(2, mult);

      if (isDecay) {
        const q = randInt(2, 6);
        const x0 = q * pow2;
        const x1 = x0 / 2;
        return {
          num: "大問 5",
          title: "放射性物質の崩壊（半減期モデル）",
          points: 20,
          introText: `ある放射性物質の質量 x(t) [g] の減少する割合（変化率）は、その時刻の質量 x に比例するという。比例定数を k（k > 0）、時刻 t の単位を時間とする。`,
          subQuestions: [
            {
              label: "(1)",
              points: 5,
              prompt: "この現象を微分方程式で表せ。（答えのみ可）",
              latex: "x(t) > 0,\\quad k > 0",
              answerShort: "dx/dt = -kx",
              overview: "質量が「減少」するので変化率 $\\frac{dx}{dt} < 0$ となるようにマイナスをつけます。",
              solutionSteps: [{ text: "減少する割合は負なので", latex: "\\frac{dx}{dt} = -kx" }],
              lineNotes: ["$x > 0,\\ k > 0$ で質量が減るため、右辺は必ず $-kx$ です。"],
              rubric: ["負号をつけて $\\frac{dx}{dt} = -kx$ と表している（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "(1) の微分方程式の一般解を求めよ。",
              latex: "",
              answerShort: "x = Ae^(-kt)",
              overview: "最も基本的な変数分離形です。",
              solutionSteps: [
                { text: "変数分離して積分すると", latex: "\\int \\frac{1}{x}\\,dx = \\int (-k)\\,dt \\implies \\log|x| = -kt + C" },
                { text: "$\\pm e^C = A$ とおくと", latex: "|x| = e^C e^{-kt} \\implies x = Ae^{-kt}" }
              ],
              lineNotes: ["両辺を $x$ で割り $dt$ を掛けて積分します。", "対数と絶対値を外して $\\pm e^C = A$ と置きます。"],
              rubric: ["変数分離と積分（2点）", "$A = \\pm e^C$ を明記し $x = Ae^{-kt}$ を導いた（3点）"]
            },
            {
              label: "(3)",
              points: 5,
              prompt: `初期条件「t = 0 の時、x = ${x0}」を満たす特殊解を求めよ。`,
              latex: `t = 0 \\text{ のとき } x = ${x0}`,
              answerShort: `x = ${x0}e^(-kt)`,
              overview: "$t = 0$ を代入して $A$ を決めます。",
              solutionSteps: [
                { text: `$t = 0,\\ x = ${x0}$ を代入すると $A = ${x0}$。よって`, latex: `x = ${x0}e^{-kt}` }
              ],
              lineNotes: [`$e^0 = 1$ より $${x0} = A \\cdot 1$ でそのまま $A = ${x0}$ になります。`],
              rubric: [`$A = ${x0}$ を求め $x = ${x0}e^{-kt}$ を書いた（5点）`]
            },
            {
              label: "(4)",
              points: 5,
              prompt: `${t1} 時間後に質量が ${x1} g になったとする。${t2} 時間後には何 g 残っているか答えよ。`,
              latex: `x(${t1}) = ${x1} \\implies x(${t2}) = \\ ?`,
              answerShort: `${q} g`,
              overview: `$e^{-${t1}k} = \\frac{1}{2}$ を求め、指数法則 $e^{-${t2}k} = (e^{-${t1}k})^{${mult}}$ で計算します。`,
              solutionSteps: [
                { text: `$t = ${t1},\\ x = ${x1}$ を代入すると`, latex: `${x1} = ${x0}e^{-${t1}k} \\implies e^{-${t1}k} = \\frac{1}{2}` },
                { text: `$t = ${t2}$ のとき $e^{-${t2}k} = (e^{-${t1}k})^{${mult}}$ を用いて`, latex: `x(${t2}) = ${x0}\\left(\\frac{1}{2}\\right)^{${mult}} = \\frac{${x0}}{${pow2}} = ${q}\\text{ g}` }
              ],
              lineNotes: [
                `${t1} 時間で質量が半分になる（半減期 ${t1} 時間）ため $e^{-${t1}k} = \\frac{1}{2}$ です。`,
                `${t2} 時間後は半減を ${mult} 回経るので $\\frac{1}{${pow2}}$ 倍になり、$${q}$ g です。`
              ],
              rubric: [`$e^{-${t1}k} = \\frac{1}{2}$ を求めた（2点）`, `$${q}$ g を正確に求めた（3点）`]
            }
          ]
        };
      }

      // Growth
      const x0 = pick([10, 20, 30, 50, 100]);
      const x1 = x0 * 2;
      const x2 = x0 * pow2;
      return {
        num: "大問 5",
        title: "細菌の増殖モデル（倍増時間）",
        points: 20,
        introText: `ある細菌の個数 x(t) の増加する割合（変化率）は、その時刻の個数 x に比例するという。比例定数を k（k > 0）、時刻 t の単位を時間とする。`,
        subQuestions: [
          {
            label: "(1)",
            points: 5,
            prompt: "この現象を微分方程式で表せ。（答えのみ可）",
            latex: "x(t) > 0,\\quad k > 0",
            answerShort: "dx/dt = kx",
            overview: "個数が「増加」するので変化率 $\\frac{dx}{dt} > 0$（プラス）にします。",
            solutionSteps: [{ text: "増加する割合は正なので", latex: "\\frac{dx}{dt} = kx" }],
            lineNotes: ["減少のときはマイナス、増加のときはプラスです。"],
            rubric: ["$\\frac{dx}{dt} = kx$ と表している（5点）"]
          },
          {
            label: "(2)",
            points: 5,
            prompt: "(1) の微分方程式の一般解を求めよ。",
            latex: "",
            answerShort: "x = Ae^(kt)",
            overview: "変数分離して積分します。",
            solutionSteps: [
              { text: "変数分離して積分し $\\pm e^C = A$ とおくと", latex: "\\int \\frac{1}{x}\\,dx = \\int k\\,dt \\implies \\log|x| = kt + C \\implies x = Ae^{kt}" }
            ],
            lineNotes: ["対数と絶対値を外して $A = \\pm e^C$ と置きます。"],
            rubric: ["変数分離と積分の途中式（2点）", "$x = Ae^{kt}$ を正しく導いた（3点）"]
          },
          {
            label: "(3)",
            points: 5,
            prompt: `初期条件「t = 0 の時、x = ${x0}」を満たす特殊解を求めよ。`,
            latex: `t = 0 \\text{ のとき } x = ${x0}`,
            answerShort: `x = ${x0}e^(kt)`,
            overview: "$t = 0$ を代入して $A$ を求めます。",
            solutionSteps: [{ text: `$t = 0,\\ x = ${x0}$ を代入すると $A = ${x0}$。よって`, latex: `x = ${x0}e^{kt}` }],
            lineNotes: [`$e^0 = 1$ より $A = ${x0}$ です。`],
            rubric: [`$x = ${x0}e^{kt}$ を導いた（5点）`]
          },
          {
            label: "(4)",
            points: 5,
            prompt: `${t1} 時間後に細菌が ${x1} 個になったとする。${t2} 時間後には何個になっているか答えよ。`,
            latex: `x(${t1}) = ${x1} \\implies x(${t2}) = \\ ?`,
            answerShort: `${x2} 個`,
            overview: `$e^{${t1}k} = 2$ を塊のまま求め、$e^{${t2}k} = (e^{${t1}k})^{${mult}}$ で計算します。`,
            solutionSteps: [
              { text: `$t = ${t1},\\ x = ${x1}$ を代入すると`, latex: `${x1} = ${x0}e^{${t1}k} \\implies e^{${t1}k} = 2` },
              { text: `$t = ${t2}$ のとき $e^{${t2}k} = (e^{${t1}k})^{${mult}}$ を用いて`, latex: `x(${t2}) = ${x0} \\cdot 2^{${mult}} = ${x0} \\cdot ${pow2} = ${x2}\\text{ 個}` }
            ],
            lineNotes: [
              `${t1} 時間でちょうど2倍になるため $e^{${t1}k} = 2$ です。`,
              `${t2} 時間後は倍増を ${mult} 回繰り返すため $2^{${mult}} = ${pow2}$ 倍の $${x2}$ 個になります。`
            ],
            rubric: [`$e^{${t1}k} = 2$ を求めた（2点）`, `$${x2}$ 個を正確に求めた（3点）`]
          }
        ]
      };
    }

    // --- パターンD：食塩水の混合（タンク流入・流出モデル） ---
    const cfg = pick([
      { V: 100, r: 10, d: 10, c: 3, x0: 0 },
      { V: 100, r: 5, d: 20, c: 4, x0: 50 },
      { V: 50, r: 5, d: 10, c: 4, x0: 0 },
      { V: 100, r: 10, d: 10, c: 5, x0: 100 },
      { V: 200, r: 10, d: 20, c: 2, x0: 0 }
    ]);
    const inRate = cfg.c * cfg.r;
    const eqSalt = cfg.c * cfg.V;
    const A = cfg.x0 - eqSalt; // negative
    const specLatex = `x(t) = ${eqSalt} - ${-A}e^{-\\frac{t}{${cfg.d}}}`;
    return {
      num: "大問 5",
      title: "食塩水の混合モデル（1階線形応用）",
      points: 20,
      introText: `食塩 ${cfg.x0} g が溶けた水 ${cfg.V} L が入ったタンクに、濃度 ${cfg.c} g/L の食塩水を毎分 ${cfg.r} L で注ぎ込み、よくかき混ぜながら同時に毎分 ${cfg.r} L で流出させる。時刻 t 分後にタンク内にある食塩の量を x(t) [g] とする。`,
      subQuestions: [
        {
          label: "(1)",
          points: 5,
          prompt: "単位時間あたりの（流入量 − 流出量）から、x(t) が満たす微分方程式を立てよ。",
          latex: "",
          answerShort: `dx/dt + x/${cfg.d} = ${inRate}`,
          overview: "1分あたりの食塩の増減 $\\frac{dx}{dt}$ は「入ってくる食塩 − 出ていく食塩」です。",
          solutionSteps: [{
            text: "流入量と流出量の差より",
            latex: `\\frac{dx}{dt} = ${inRate} - \\frac{1}{${cfg.d}}x \\quad \\left(\\iff \\frac{dx}{dt} + \\frac{1}{${cfg.d}}x = ${inRate}\\right)`
          }],
          lineNotes: [`タンクの総量は常に ${cfg.V} L で一定なので、流出する食塩水の濃度は $\\frac{x}{${cfg.V}}$ g/L。毎分 ${cfg.r} L 出るので流出量は $\\frac{${cfg.r}}{${cfg.V}}x = \\frac{1}{${cfg.d}}x$ です。`],
          rubric: [`$\\frac{dx}{dt} = ${inRate} - \\frac{1}{${cfg.d}}x$（または移行した標準形）を正しく立てた（5点）`]
        },
        {
          label: "(2)",
          points: 5,
          prompt: "(1) の微分方程式の一般解を求めよ。",
          latex: "",
          answerShort: `x = ${eqSalt} + Ae^(-t/${cfg.d})`,
          overview: "定数変化法（または変数分離形 $\\frac{dx}{dt} = -\\frac{1}{" + cfg.d + "}(x - " + eqSalt + ")$）で解きます。",
          solutionSteps: [
            { text: `斉次形 $\\frac{dx}{dt} + \\frac{1}{${cfg.d}}x = 0$ の解は $x = Ae^{-\\frac{t}{${cfg.d}}}$。定数変化法で代入すると`, latex: `A'e^{-\\frac{t}{${cfg.d}}} = ${inRate} \\implies A' = ${inRate}e^{\\frac{t}{${cfg.d}}} \\implies A(t) = ${eqSalt}e^{\\frac{t}{${cfg.d}}} + C` },
            { text: "よって一般解は", latex: `x = ${eqSalt} + Ce^{-\\frac{t}{${cfg.d}}}` }
          ],
          lineNotes: [
            `$\\int ${inRate}e^{t/${cfg.d}}dt = ${inRate} \\times ${cfg.d} e^{t/${cfg.d}} = ${eqSalt}e^{t/${cfg.d}}$ となります。`,
            `最後に $e^{-t/${cfg.d}}$ を掛け戻して一般解を得ます（定数は $A$ でも $C$ でも可）。`
          ],
          rubric: ["途中式（定数変化法または変数分離）がある（2点）", `一般解 $x = ${eqSalt} + Ce^{-\\frac{t}{${cfg.d}}}$ が正しい（3点）`]
        },
        {
          label: "(3)",
          points: 5,
          prompt: `初期条件「t = 0 の時、x = ${cfg.x0}」を満たす特殊解を求めよ。`,
          latex: `x(0) = ${cfg.x0}`,
          answerShort: specLatex,
          overview: `一般解に $t = 0,\\ x = ${cfg.x0}$ を代入して定数を決定します。`,
          solutionSteps: [
            { text: `$t = 0,\\ x = ${cfg.x0}$ を代入すると`, latex: `${cfg.x0} = ${eqSalt} + C \\implies C = ${A}` },
            { text: "よって特殊解は", latex: specLatex }
          ],
          lineNotes: [`$e^0 = 1$ より $C = ${cfg.x0} - ${eqSalt} = ${A}$ です。`, "求めた $C$ を戻して特殊解にします。"],
          rubric: [`定数 $C = ${A}$ を求めた（3点）`, `特殊解 $${specLatex}$ が正しい（2点）`]
        },
        {
          label: "(4)",
          points: 5,
          prompt: "十分時間が経ったとき（t → ∞）、タンク内の食塩は何 g に近づくか答えよ。",
          latex: "\\lim_{t \\to \\infty} x(t)",
          answerShort: `${eqSalt} g`,
          overview: `$t \\to \\infty$ で $e^{-\\frac{t}{${cfg.d}}} \\to 0$ となることから極限を求めます。`,
          solutionSteps: [{
            text: `$\\lim_{t \\to \\infty} e^{-\\frac{t}{${cfg.d}}} = 0$ より`,
            latex: `\\lim_{t \\to \\infty} x(t) = ${eqSalt}\\text{ g}`
          }],
          lineNotes: [`十分時間が経つとタンク全体が注ぎ込む食塩水と同じ濃度 ${cfg.c} g/L に置き換わるため、$${cfg.c} \\times ${cfg.V} = ${eqSalt}$ g になるという直感とも完全に一致します！`],
          rubric: [`$\\lim_{t\\to\\infty} e^{-\\frac{t}{${cfg.d}}} = 0$ を示し $${eqSalt}$ g を導いた（5点）`]
        }
      ]
    };
  }

  const num = serialNumber || 1;
  return {
    id: "exam-infinite",
    serial: num,
    title: `無限模擬テスト #${num}（100点満点・自動生成）`,
    timeLimitMin: 60,
    totalPoints: 100,
    description: "令和3年度後期中間試験と全く同じ配点・構成（15+25+20+20+20=100点）で自動生成されたオリジナル模試。毎回新しい問題で無限に演習できます。",
    questions: [makeQ1(), makeQ2(), makeQ3(), makeQ4(), makeQ5()]
  };
};
