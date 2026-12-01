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
              latex: "\\frac{du}{dt}t = -\\frac{1}{u}",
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
              prompt: "この現象を微分方程式で表せ。（答えのみ可）",
              latex: "\\text{室温 } 15^\\circ,\\quad k > 0",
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
              latex: "\\frac{dx}{dt} = -k(x - 15)",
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
              latex: "\\frac{du}{dt}t = \\frac{1}{u}",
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
              prompt: "この現象を微分方程式で表せ。",
              latex: "\\text{室温 } 28^\\circ,\\quad x(0) = 4,\\quad k > 0",
              answerShort: "dx/dt = k(28 - x)",
              solutionSteps: [
                { text: "温度が上昇（dx/dt > 0）し、28 - x > 0 なので", latex: "\\frac{dx}{dt} = k(28 - x) \\quad (= -k(x - 28))" }
              ],
              rubric: ["dx/dt = k(28 - x) または -k(x - 28)（5点）"]
            },
            {
              label: "(2)",
              points: 5,
              prompt: "一般解を求めよ。",
              latex: "\\frac{dx}{dt} = -k(x - 28)",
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
