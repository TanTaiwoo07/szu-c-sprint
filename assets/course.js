const lessons=[
  {
    "id": "io",
    "title": "输入输出与函数传参",
    "goal": "把 cin、引用和多返回值，换成 scanf、地址和输出参数。",
    "steps": [
      {
        "title": "先认出输入的三种开头",
        "text": "看题先圈出组数。一组就读一次，有 t 先读 t，一直读到文件尾就检查读成功的项数。`scanf` 返回成功赋值的项数，读两个数时只有 2 才能开工。",
        "code": "#include <stdio.h>\nint main(void)\n{\n    int t, x, y;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d%d\", &x, &y) != 2) return 0;\n        printf(\"%.2f\\n\", ((double)x + y) / 2);\n    }\n    return 0;\n}",
        "note": "若去掉组数，循环改用 `while (scanf(\"%d%d\", &x, &y) == 2)`。别写 `while (scanf(...))`，读到 EOF 时，负的返回值也为真。"
      },
      {
        "title": "格式串和变量一一配对",
        "text": "`scanf` 要把数据写进变量，传地址。`printf` 只取值。读入 float、double 的格式不同，打印时 float 会自动提升为 double。宽度限制能给字符串末尾的 `\\0` 留出位置。",
        "code": "int n;  char op, name[16];\nfloat f;  double d;\nscanf(\"%d %c %15s %f %lf\", &n, &op, name, &f, &d);\nprintf(\"%d %c %s %.2f %.3f\\n\", n, op, name, f, d);",
        "note": "`%c` 会接收换行。前面放一个空格表示跳过任意空白。题目要统计空格时就保留原样。格式末尾的空白会继续等待下一个非空白字符。"
      },
      {
        "title": "读完数字，要保留下一行的空格",
        "text": "Python 的 `input()` 自动去掉行尾换行。C 的 `fgets` 在装得下时连换行一起读，读之前还得处理上一行遗留的字符。下例假设 n 独占一行，下一行至多 100 字节。",
        "code": "#include <stdio.h>\n#include <string.h>\n/* main 里 */\nint n, ch;\nchar line[103];\nif (scanf(\"%d\", &n) != 1) return 0;\nwhile ((ch = getchar()) != '\\n' && ch != EOF) {}\nif (fgets(line, sizeof line, stdin)) {\n    line[strcspn(line, \"\\r\\n\")] = '\\0';\n    puts(line);\n}",
        "note": "`getchar()` 用 int 接，才能区分字节与 EOF。若只读单词，直接用带宽度的 `%s` 就够了。"
      },
      {
        "title": "一次返回两个答案",
        "text": "C++ 的引用参数 `float &x`，改成 C 的 `float *x`。调用时给它 `&v`，函数内写 `*x`，调用者的 v 就跟着变。数组传入时已有首元素地址，还得另传元素个数。",
        "code": "void split(int x, int *tens, int *ones)\n{\n    *tens = x / 10;\n    *ones = x % 10;\n}\n/* 调用方 */\nint a, b;\nsplit(47, &a, &b);  /* a=4, b=7 */",
        "note": "下面练习里，两个输出参数同理。用第一个元素初始化极值，想想数据全负时从 0 开始会怎样。"
      }
    ],
    "task": {
      "title": "一次扫描，找出两个极值",
      "desc": "补全函数 `range`，用两个输出参数返回数组的最大值和最小值。输入、打印由给定的主函数完成。",
      "input": "第一行 n，1 ≤ n ≤ 1000。第二行 n 个 float，绝对值不超过 10000。",
      "output": "先最大值，再最小值，中间一个空格，均保留两位小数。",
      "hints": [
        "先把首元素写入两个输出位置。",
        "写 `*hi = a[i]` 才能改到调用方的值，接着从下标 1 扫到 n−1。"
      ],
      "starter": "void range(const float a[], int n, float *hi, float *lo)\n{\n    /* TODO */\n}\n",
      "prefix": "#include <stdio.h>\nvoid range(const float a[], int n, float *hi, float *lo);\nint main(void)\n{\n    float a[1000], hi = 0, lo = 0;\n    int n, i;\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 1000) return 1;\n    for (i = 0; i < n; ++i)\n        if (scanf(\"%f\", &a[i]) != 1) return 1;\n    range(a, n, &hi, &lo);\n    printf(\"%.2f %.2f\\n\", hi, lo);\n    return 0;\n}\n\n",
      "solution": "void range(const float a[], int n, float *hi, float *lo)\n{\n    int i;\n    *hi = *lo = a[0];\n    for (i = 1; i < n; ++i) {\n        if (a[i] > *hi) *hi = a[i];\n        if (a[i] < *lo) *lo = a[i];\n    }\n}\n",
      "explain": "读过前 i 项，两个变量就代表此前所有数字的极值。n 为 1 时，循环一次也不进，初值就是正确答案。时间 O(n)，额外空间 O(1)。",
      "cases": [
        [
          "5\n2.5 0 -3 7.25 4\n",
          "7.25 -3.00\n",
          "正负混合"
        ],
        [
          "1\n-7\n",
          "-7.00 -7.00\n",
          "仅一项"
        ],
        [
          "3\n-9 -2.25 -3\n",
          "-2.25 -9.00\n",
          "全负数"
        ],
        [
          "4\n100 4.5 4.5 9\n",
          "100.00 4.50\n",
          "首项最大且全部为正"
        ],
        [
          "3\n0 0 0\n",
          "0.00 0.00\n",
          "相同值"
        ]
      ]
    },
    "from": "函数题库 A · #421 求数组的最大最小值"
  },
  {
    "id": "loop",
    "title": "循环、整除与数位",
    "goal": "先分清 C 的除法，再练固定次数、拆位和前导零。",
    "steps": [
      {
        "title": "同一个斜杠，两种除法",
        "text": "两个整数相除，C99 起商向零截断。举例说，C 的 `-7 / 3` 是 -2，余数 -1，而 Python 的 `-7 // 3` 为 -3。计算平均值时先把一个操作数变成 double。",
        "code": "int s = 7, n = 2;\ndouble a = s / n;         /* 3.0 */\ndouble b = (double)s / n; /* 3.5 */\ndouble c = 1.0 / 2 + 1.0 / 3;",
        "note": "乘法也要在运算前扩宽。`long long z = 1LL * x * y;` 可避免两个 32 位 int 先相乘溢出。long long 属于 C99 及以后。"
      },
      {
        "title": "判断条件看清结合顺序",
        "text": "把 Python 的 `0 < x < 10` 换成 `0 < x && x < 10`。C 会先把 `0 < x` 算成 0 或 1，再和 10 比，两种结果都小于 10。短路可以保护除法和下标。",
        "code": "if (b != 0 && a % b == 0) puts(\"yes\");\nif ((x & 1) == 0) puts(\"even\");\nfor (i = 0; i < n; ++i) {\n    if (a[i] < 0) continue;   /* 跳过这一项 */\n    if (a[i] == 0) break;     /* 结束本层循环 */\n    sum += a[i];\n}",
        "note": "每组重置 sum、计数器和标志。把局部初始化放进外层 while 的循环体。`switch` 中没有 break 会继续执行后面的分支。"
      },
      {
        "title": "数位题先写 0 的处理",
        "text": "正整数从低到高取位用 `x % 10` 和 `x /= 10`。值为 0 也要处理一位就用 do…while。固定四位时直接循环四次，能保留补出的零。",
        "code": "int x = 1200, rev = 0, k;\nfor (k = 0; k < 4; ++k) {\n    rev = rev * 10 + x % 10;\n    x /= 10;\n}\nprintf(\"%04d\\n\", rev);  /* 0021 */",
        "note": "想输出任意进制，把余数先存到数组，再倒序打印。别让 x 被消耗后还拿它与原值比较。"
      },
      {
        "title": "把判断函数独立写出来",
        "text": "质数有且仅有两个正因子。若 x 是合数，一对因子中一定至少有一个不超过 √x。正数时用 `d <= x / d` 避免 d*d 溢出；等号能抓住 49 这样的数。",
        "code": "int prime(int x)\n{\n    int d;\n    if (x < 2) return 0;\n    for (d = 2; d <= x / d; ++d)\n        if (x % d == 0) return 0;\n    return 1;\n}",
        "note": "返回 1 要放在循环外。只试过 2，不能断定 9 是素数。这个函数也能用在 Lucky Word 的频数差判定。"
      }
    ],
    "task": {
      "title": "闭区间里的素数和",
      "desc": "对每组两个端点，累加两端之间所有素数，包含端点本身。端点可以反向给出。",
      "input": "先读 t（1～20），随后 t 对整数，每个整数在 −100 到 10000 之间。",
      "output": "每组一行，输出素数和。没有素数时输出 0。",
      "hints": [
        "先交换端点，保证从较小值开始。",
        "检查 1、2、完全平方数，再把判断结果用于累加。"
      ],
      "starter": "#include <stdio.h>\nint prime(int x)\n{\n    /* TODO */\n}\nint main(void)\n{\n    int t, a, b;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d%d\", &a, &b) != 2) return 0;\n        /* TODO */\n    }\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\nint prime(int x)\n{\n    int d;\n    if (x < 2) return 0;\n    for (d = 2; d <= x / d; ++d)\n        if (x % d == 0) return 0;\n    return 1;\n}\nint main(void)\n{\n    int t, a, b, i, tmp;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        long sum = 0;\n        if (scanf(\"%d%d\", &a, &b) != 2) return 0;\n        if (a > b) { tmp = a; a = b; b = tmp; }\n        for (i = a; i <= b; ++i)\n            if (prime(i)) sum += i;\n        printf(\"%ld\\n\", sum);\n    }\n    return 0;\n}\n",
      "explain": "每组扫描区间内的 k 个数，若最大正数不超过 M（M ≥ 2），试除总时间 O(k√M)，额外空间 O(1)。先跑 49 到 49 和 2 到 2，两者能区分循环边界。",
      "cases": [
        [
          "2\n1 10\n12 7\n",
          "17\n18\n",
          "多组与反向端点"
        ],
        [
          "3\n-5 1\n2 2\n1 1\n",
          "0\n2\n0\n",
          "非正数与最小素数"
        ],
        [
          "3\n49 49\n4 4\n9 9\n",
          "0\n0\n0\n",
          "试除到平方根"
        ],
        [
          "2\n17 17\n20 22\n",
          "17\n0\n",
          "重置累加器"
        ],
        [
          "1\n1 10000\n",
          "5736396\n",
          "较大范围"
        ]
      ]
    },
    "from": "循环题库 B · 素数和，结合函数题库 C"
  },
  {
    "id": "array",
    "title": "数组移动与循环报数",
    "goal": "用两个下标代替列表操作，找到删除、插入和循环计数的边界。",
    "steps": [
      {
        "title": "容量、有效长度、下标分开看",
        "text": "`int a[100]` 预留 100 个位置。装了 n 项，有效下标是 0 到 n−1。把数组传给函数后，形参 `int a[]` 实际按指针处理，必须额外传 n。",
        "code": "int a[100] = {0};\nint n = 3;\nint cap = (int)(sizeof a / sizeof a[0]); /* 100 */\na[0] = 3; a[1] = 7; a[2] = 7;\n/* 最早最大值用 >，最后的最大值用 >= */",
        "note": "普通局部数组没写初始化时，不能指望它是 0。多组题可在每次循环内声明带初始化的数组。"
      },
      {
        "title": "删除向左，插入向右",
        "text": "删掉所有 x，相当于做一次筛选。i 负责读，k 指向下一个可写位置，k 永远不会超过 i。插入要先腾空位，从右往左搬，避免覆盖未移动的元素。",
        "code": "/* 删除所有 x，保留原次序 */\nk = 0;\nfor (i = 0; i < n; ++i)\n    if (a[i] != x) a[k++] = a[i];\nn = k;\n\n/* 插入，前提是 0 <= pos <= n 且 n < cap */\nfor (i = n; i > pos; --i) a[i] = a[i-1];\na[pos] = x;\n++n;",
        "note": "删完只打印前 n 项。数组尾部可能留着旧值，别再遍历整个容量。"
      },
      {
        "title": "把排序背成一条规律",
        "text": "选择排序第 i 轮在未排部分找最小项，放到第 i 格。冒泡排序则不断交换逆序的邻居，一趟把最大值送到最右侧。结构体排序只需替换比较条件，并交换整条记录。",
        "code": "for (i = 0; i + 1 < n; ++i) {\n    int k = i, tmp;\n    for (j = i + 1; j < n; ++j)\n        if (a[j] < a[k]) k = j;\n    tmp = a[i]; a[i] = a[k]; a[k] = tmp;\n}",
        "note": "两种简单排序最坏 O(n²)。若题目要求每一趟的中间结果，必须按指定算法和遍历方向做。"
      },
      {
        "title": "出列题只走还活着的人",
        "text": "假设 5 人报到 3 出列。先移走 3，剩余 `[1,2,4,5]`。人 4 正好补到原下标 2，从他开始重新报 1。再数三个人，出列的是 1。",
        "code": "/* pos 是这轮报 1 的人，left 是剩余人数 */\npos = (pos + k - 1) % left;\n/* 输出 a[pos]，再把后面的人整体左移 */",
        "note": "减 1 因为起点算第一个。若刚删的是末尾，下一轮取模会自动回到开头。"
      }
    ],
    "task": {
      "title": "按顺序输出出列编号",
      "desc": "n 个人编号 1 到 n，围成一圈，1 号先报 1。报到 k 的人出列，下一个人重新从 1 数。输出全部出列顺序。",
      "input": "先读组数 t（1～20）。每组两个整数 n、k，1 ≤ n ≤ 500，1 ≤ k ≤ 1000000。",
      "output": "每组一行，编号之间用一个空格分隔，行尾不加空格。",
      "hints": [
        "先让 a[i] = i + 1，pos 从 0 开始。",
        "剩余人数逐轮减小。删除一个人，用 a[j] = a[j+1] 左移即可。"
      ],
      "starter": "#include <stdio.h>\nint main(void)\n{\n    int t, n, k, a[500];\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d%d\", &n, &k) != 2) return 0;\n        /* TODO */\n    }\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\nint main(void)\n{\n    int t, n, k, a[500];\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        int i, pos = 0, left;\n        if (scanf(\"%d%d\", &n, &k) != 2) return 0;\n        for (i = 0; i < n; ++i) a[i] = i + 1;\n        for (left = n; left > 0; --left) {\n            pos = (pos + k - 1) % left;\n            if (left != n) putchar(' ');\n            printf(\"%d\", a[pos]);\n            for (i = pos; i + 1 < left; ++i)\n                a[i] = a[i + 1];\n        }\n        putchar('\\n');\n    }\n    return 0;\n}\n",
      "explain": "每次左移后，pos 已指向下一位或恰好等于新的长度，下一轮取模即可。时间 O(n²)，空间 O(n)。如果只问最后剩谁，可以改用递推，输出全序列时需要保留出列信息。",
      "cases": [
        [
          "1\n5 3\n",
          "3 1 5 2 4\n",
          "删除后从下一位报 1"
        ],
        [
          "2\n1 7\n4 1\n",
          "1\n1 2 3 4\n",
          "只有一人、每次都走一个"
        ],
        [
          "1\n4 4\n",
          "4 1 3 2\n",
          "先移走队尾"
        ],
        [
          "2\n3 1000000\n7 2\n",
          "1 3 2\n2 4 6 1 5 3 7\n",
          "大步长和多组重置"
        ]
      ]
    },
    "from": "一维数组题库 C、F、N · 删除、插入、Joseph 问题"
  },
  {
    "id": "matrix",
    "title": "矩阵遍历与鞍点",
    "goal": "把题目里的行列条件翻译成下标，在非方阵上检查。",
    "steps": [
      {
        "title": "列宽决定下一行在哪里",
        "text": "把 `a[i][j]` 读成“先下 i 行，再向右 j 列”。若声明为 `int a[10][10]`，即使只填 2 行 3 列，相邻行仍隔 10 个 int。函数形参要保留这个列宽。",
        "code": "int get(int a[][10], int i, int j)\n{\n    return a[i][j];  /* 等价于 *(*(a+i)+j) */\n}",
        "note": "`int a[][10]` 形参等价于 `int (*a)[10]`。`int **a` 需要的是二级指针，与连续的整型二维数组布局不同。"
      },
      {
        "title": "转置与左转只差一个方向",
        "text": "把 `1 2 3 / 4 5 6` 转置，首行是 `1 4`。左转 90° 时，原最后一列成为首行 `3 6`。原矩阵 n×m，两个结果都是 m×n。按目标行列循环，倒推源下标。",
        "code": "for (i = 0; i < m; ++i) {\n    for (j = 0; j < n; ++j) {\n        /* 转置取 a[j][i]，左转取下面这一格 */\n        if (j) putchar(' ');\n        printf(\"%d\", a[j][m - 1 - i]);\n    }\n    putchar('\\n');\n}",
        "note": "需要扫描八邻域时，枚举 dr、dc 为 −1、0、1，跳过 (0,0)，先判断新行列合法再访问。"
      },
      {
        "title": "本题要同时满足两个条件",
        "text": "鞍点在本行最大且本列最小。先求每行最大值和每列最小值，再检查每格是否同时等于它们。并列行最大值可能只有后一个符合列条件。",
        "code": "/* 对 5 5 / 3 8，首行两个 5 都是行最大 */\nif (a[i][j] == row[i] && a[i][j] == col[j])\n    printf(\"%d %d %d\\n\", a[i][j], i + 1, j + 1);",
        "note": "这个例子中左上角下面是 3，所以它不合格。右上角的 5 才是鞍点。题面保证鞍点至多一个，没保证行内最大值唯一。"
      }
    ],
    "task": {
      "title": "在矩阵中找唯一鞍点",
      "desc": "找出同时为行最大和列最小的元素。每组保证最多一个鞍点，允许同一行或列出现相同的数。",
      "input": "先读 t（1～50）。每组先读 n、m，1 ≤ n,m ≤ 9，再读 n 行，每行 m 个整数，绝对值 ≤ 10000。",
      "output": "有解输出值、行号、列号，以空格隔开，行列均从 1 开始。无解输出小写 null。每组一行。",
      "hints": [
        "读到行首时初始化该行最大值，读到第一行时初始化每列最小值。",
        "用 found 区分“答案是 0”和“没答案”。不要把 null 放进遍历格子的循环。"
      ],
      "starter": "#include <stdio.h>\nint main(void)\n{\n    int t, n, m, i, j, a[10][10];\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d%d\", &n, &m) != 2) return 0;\n        for (i = 0; i < n; ++i)\n            for (j = 0; j < m; ++j)\n                if (scanf(\"%d\", &a[i][j]) != 1) return 0;\n        /* TODO */\n    }\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\nint main(void)\n{\n    int t, n, m, i, j, a[10][10], row[10], col[10];\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        int found = 0;\n        if (scanf(\"%d%d\", &n, &m) != 2) return 0;\n        for (i = 0; i < n; ++i) {\n            for (j = 0; j < m; ++j) {\n                if (scanf(\"%d\", &a[i][j]) != 1) return 0;\n                if (j == 0 || a[i][j] > row[i]) row[i] = a[i][j];\n                if (i == 0 || a[i][j] < col[j]) col[j] = a[i][j];\n            }\n        }\n        for (i = 0; i < n; ++i)\n            for (j = 0; j < m; ++j)\n                if (a[i][j] == row[i] && a[i][j] == col[j]) {\n                    printf(\"%d %d %d\\n\", a[i][j], i+1, j+1);\n                    found = 1;\n                }\n        if (!found) puts(\"null\");\n    }\n    return 0;\n}\n",
      "explain": "读入时维护行列极值，再完整扫描一遍，避免并列值漏判。每组 O(nm)，除矩阵外再用 O(n+m) 空间。",
      "cases": [
        [
          "2\n2 3\n8 2 7\n4 1 3\n2 2\n1 3\n4 2\n",
          "4 2 1\nnull\n",
          "非方阵与无解"
        ],
        [
          "1\n2 2\n5 5\n3 8\n",
          "5 1 2\n",
          "行最大并列"
        ],
        [
          "2\n1 1\n0\n1 4\n-4 -3 -1 -2\n",
          "0 1 1\n-1 1 3\n",
          "单格、全负数"
        ],
        [
          "1\n3 1\n9\n4\n-8\n",
          "-8 3 1\n",
          "单列"
        ]
      ]
    },
    "from": "二维数组题库 D · #331 鞍点"
  },
  {
    "id": "str",
    "title": "C 字符串与连续分段",
    "goal": "手写字符串遍历，把去重和统计拆成两套规则。",
    "steps": [
      {
        "title": "先给结束符留一格",
        "text": "C 字符串是以值为 0 的字节结束的字符序列。`'0'` 是数字字符，在 ASCII 中为 48。`'\\0'` 才是终止符。`strlen` 只数终止符前的字节。",
        "code": "char s[8] = \"abc\";\n/* a b c \\0 \\0 \\0 \\0 \\0 */\nprintf(\"%zu %zu\\n\", sizeof s, strlen(s)); /* 8 3 */\ns[1] = '\\0';\nputs(s);  /* a */",
        "note": "`char s[] = \"abc\"` 的内容可改。不要改字符串字面量。读入 `char s[8]` 用 `scanf(\"%7s\", s)`。"
      },
      {
        "title": "迁移 string 的四个动作",
        "text": "`<string.h>` 提供 strlen、strcmp、strcpy、strcat。用 `strcmp(x,y) == 0` 判断内容相等，大于或小于只看结果的正负。复制、拼接前必须确认容量足够，且源和目标不重叠。",
        "code": "/* 原地删除所有 x，i 读、k 写 */\nint i, k = 0;\nfor (i = 0; s[i] != '\\0'; ++i)\n    if (s[i] != x) s[k++] = s[i];\ns[k] = '\\0';",
        "note": "判断回文可以从两端向中间比较。判断允许重叠的子串时，匹配成功后起点也只前进 1，例如 aaaa 中有 3 个 aa。"
      },
      {
        "title": "认出频数与连续段的区别",
        "text": "Lucky Word (#503) 关心出现过的字母有多少次。小写串可以用 `++cnt[s[i]-'a']`，求最小频数时跳过 0。碎片题则关心相邻关系，扫描到字符变化时才算一段。",
        "code": "i = 0;\nwhile (s[i]) {\n    int j = i + 1;\n    while (s[j] == s[i]) ++j;\n    /* [i, j) 是一整段，长度 j - i */\n    i = j;\n}",
        "note": "循环中 i 一定要前进。判断相等时，s[i] 已知非零，所以碰到终止符会停下。"
      },
      {
        "title": "用样例拆清去重范围",
        "text": "`aaabbaaac` 依次分成 aaa、bb、aaa、c。展示时第二个 aaa 省略。求平均时 4 段都算，9 / 4 得到 2.25。若写成 3.00，说明把展示数量当成了段数。",
        "code": "/* 每个片段可用 (字母, 长度) 唯一标识 */\n++runs;\nif (!seen[letter][len]) {\n    seen[letter][len] = 1;\n    /* 打印这个片段 */\n}",
        "note": "同一个字母的 a 和 aa 仍是两种片段。每组清空标记，保留第一次出现的次序。"
      }
    ],
    "task": {
      "title": "碎片只显示一次，平均算全部",
      "desc": "把非空小写串拆成最长的连续相同字母段。按首次出现顺序输出不同片段，再输出全部段的平均长度。用函数完成处理。",
      "input": "第一行 t（1～30），每组一行小写英文字母，长度 1～1000。",
      "output": "每组一行，片段与平均值之间均用单个空格分隔。平均值保留两位小数。",
      "hints": [
        "固定一段的左端 i，让 j 停在首个不同字母处。",
        "用字母下标与段长标记见过的片段。平均值为 (double)总长度 / 段数。"
      ],
      "starter": "void fragments(const char *s)\n{\n    /* TODO */\n}\n",
      "prefix": "#include <stdio.h>\n#include <string.h>\nvoid fragments(const char *s);\nint main(void)\n{\n    int t;\n    char s[1001];\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0 && scanf(\"%1000s\", s) == 1)\n        fragments(s);\n    return 0;\n}\n\n",
      "solution": "void fragments(const char *s)\n{\n    unsigned char seen[26][1001] = {{0}};\n    int i = 0, runs = 0;\n    while (s[i]) {\n        int j = i + 1, k, len, letter = s[i] - 'a';\n        while (s[j] == s[i]) ++j;\n        len = j - i;\n        ++runs;\n        if (!seen[letter][len]) {\n            seen[letter][len] = 1;\n            for (k = i; k < j; ++k) putchar(s[k]);\n            putchar(' ');\n        }\n        i = j;\n    }\n    printf(\"%.2f\\n\", (double)i / runs);\n}\n",
      "explain": "扫描结束时 i 就是总长度。遍历和输出共 O(n)，另需清零 26×1001 个标记字节。数组放在函数内，每次调用都会重新初始化。",
      "cases": [
        [
          "2\nbbbaabbbc\nxyxyx\n",
          "bbb aa c 2.25\nx y 1.00\n",
          "重复片段只显示一次"
        ],
        [
          "2\nz\nzzzzz\n",
          "z 1.00\nzzzzz 5.00\n",
          "一段也是一组"
        ],
        [
          "2\nabaaba\nabaaba\n",
          "a b aa 1.20\na b aa 1.20\n",
          "相同字母不同长度与跨组清零"
        ],
        [
          "1\naaaaabbcc\n",
          "aaaaa bb cc 3.00\n",
          "末段不漏"
        ],
        [
          "1\nqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq\n",
          "qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq 1000.00\n",
          "长度上界"
        ]
      ]
    },
    "from": "字符数组题库 C · #501 字符串碎片"
  },
  {
    "id": "ptr",
    "title": "指针移动与字符串比较",
    "goal": "分清改地址和改值，把题面中的优先级写成明确的返回顺序。",
    "from": "实验十一 D · #538 字符串比较（指针与字符）",
    "steps": [
      {
        "title": "先看星号出现在哪儿",
        "text": "声明里的 `int *p` 说的是 p 存放一个 int 的地址。表达式里的 `*p` 是那个地址上的 int，能读也能改。\nC 的参数按值传递。把 `&x` 交给函数，复制的是地址，因此函数能通过地址改到 x。对照 C++ 的 `int&` 来记。",
        "code": "void add_one(int *p)\n{\n    *p += 1;\n}\n\n/* 在调用方 */\nint x = 7;\nadd_one(&x);   /* x 变成 8 */",
        "note": "把函数体改成 `p = NULL;`，只会改变局部指针副本。想改变调用方保存的指针，可以返回新地址，或传二级指针。"
      },
      {
        "title": "手推两行，分别跟踪 p 和数组",
        "text": "后缀 `++` 比一元 `*` 结合得紧。`*p++` 按 `*(p++)` 理解，取旧位置的值，随后指针前进一步。`(*p)++` 的括号把自增对象换成了数据。",
        "code": "int a[] = {4, 8, 12};\nint *p = a;\nint x = *p++;     /* x=4，p 指向 a[1] */\nint y = (*p)++;   /* y=8，a[1]=9，p 不动 */\n/* 现在 *p=9，p-a=1，p[1]=12 */",
        "note": "`p+1` 跳过一个元素。`p[i]` 等价于 `*(p+i)`。允许形成数组末尾后一位的地址，不能解引用它。"
      },
      {
        "title": "字符串的终点是一个值",
        "text": "对 `char *s`，`while (s)` 只检查地址是否为空指针。有效字符串的最后一格存的是字符值 0，所以循环应检查 `*s`。下面这段也能用于指针题库 A 的禁用 strlen 练习。",
        "code": "int length(const char *s)\n{\n    const char *p = s;\n    while (*p != '\\0') ++p;\n    return (int)(p - s);\n}",
        "note": "调用 `length(\"cat\")` 时，p 依次越过 c、a、t，在下标 3 停住。这里的长度按字节计。"
      },
      {
        "title": "把题意写成两个独立的判定",
        "text": "普通 `strcmp` 看第一对不同的字节。实验十一 D 先比长度，同长才按位置投票。\n用两个指针同步前进，每轮只累计净胜票。循环退出时，若还有一边没走到结尾，说明它更长，直接判它赢。两边同时结束才看净胜票。",
        "code": "s     a   z   z     结束\nt     b   a   a     结束\n净票   -1   0  +1     返回 1\n\ns     z   z         结束\nt     a   a   a     还有字符\n净票   +1  +2         返回 -1",
        "note": "题目只收 -1、0、1。净胜 3 票也只能返回 1。C 的关系表达式值为 0 或 1，可用 `(x > 0) - (x < 0)` 取符号。"
      }
    ],
    "task": {
      "title": "按位置投票比较两串",
      "desc": "只补 `int compare(char *s, char *t)`，用指针遍历。长度不同时，长串更大。同长时逐个位置比较 ASCII 码，较大的一方得一票，相同不得票。s 票多返回 1，t 票多返回 -1，平票返回 0。主函数负责读写。",
      "input": "首行是测试组数。每组两行，每行一个不含空白的 ASCII 串，长度为 1～999。",
      "output": "每组一行，输出函数返回值。",
      "hints": [
        "用 `while (*s && *t)` 保证两边都有字符。比较一次后，两个指针都要走。",
        "退出循环先检查 `*s` 和 `*t`，最后才把正负票差归一成 1、0、-1。"
      ],
      "starter": "int compare(char *s, char *t)\n{\n    /* TODO */\n}\n",
      "prefix": "#include <stdio.h>\n\nint compare(char *s, char *t);\n\nint main(void)\n{\n    char s[1000], t[1000];\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    while (n-- > 0 && scanf(\"%999s%999s\", s, t) == 2)\n        printf(\"%d\\n\", compare(s, t));\n    return 0;\n}\n\n",
      "solution": "int compare(char *s, char *t)\n{\n    int score = 0;\n    while (*s && *t) {\n        if (*s > *t) ++score;\n        if (*s < *t) --score;\n        ++s;\n        ++t;\n    }\n    if (*s) return 1;\n    if (*t) return -1;\n    return (score > 0) - (score < 0);\n}\n",
      "explain": "每轮后，score 恰好是已扫过的前缀中 s 的票数减去 t 的票数。较短串结束后能直接判断谁更长。只有同长才使用 score，时间 O(min(m,n))，额外空间 O(1)。本地用例检查返回值，指针写法需自行核对。",
      "cases": [
        [
          "4\nazz\nbaa\nzz\naaa\nab\nba\nCat\nCat\n",
          "1\n-1\n0\n0\n",
          "首位落后仍获胜、长度优先、平票与相同"
        ],
        [
          "2\naaa\nzz\nz\nza\n",
          "1\n-1\n",
          "前缀票数不能推翻长度"
        ],
        [
          "3\nZZZZ\naaaa\n999\n000\nA\na\n",
          "-1\n1\n-1\n",
          "大小写与多票归一"
        ],
        [
          "3\naZb\nbZa\nA9+\nA8+\n0\n0\n",
          "0\n1\n0\n",
          "相同位置不计票"
        ],
        [
          "1\naaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac\naaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab\n",
          "1\n",
          "999 字节，末位决胜"
        ]
      ]
    }
  },
  {
    "id": "record",
    "title": "结构体排序与去重",
    "goal": "把 Python 的元组排序拆成 C 的三步操作，先统一字段，再排序，最后去重。",
    "from": "实验十一 A · #480 一种排序（结构体数组）",
    "steps": [
      {
        "title": "一条记录就是一个元素",
        "text": "用 `typedef` 把结构体类型命名为 Rect。变量用点取字段，指针用箭头，`p->len` 与 `(*p).len` 相同。同类型结构体可以整体赋值，排序时连同编号一起搬。",
        "code": "typedef struct {\n    int id, len, wid;\n} Rect;\n\nRect a[1000];\nRect *p = &a[0];\np->id = 7;\np->len = 8;\np->wid = 3;\na[1] = a[0];  /* 复制完整记录 */",
        "note": "实验十一 B 的样例里有字母学号。遇到这种输入，学号字段应设为字符数组，用有限宽度的 `%s` 读，前导零也能保留。"
      },
      {
        "title": "先统一长宽，再写排序条件",
        "text": "把输入的两条边转换成 `(较大值, 较小值)`。例如 `7 3 8` 与 `7 8 3` 都会变成 `7 8 3`。接下来比较 `(id, len, wid)`，前一项相同才能看后一项。",
        "code": "int before(Rect a, Rect b)\n{\n    if (a.id != b.id) return a.id < b.id;\n    if (a.len != b.len) return a.len < b.len;\n    return a.wid < b.wid;\n}",
        "note": "只用布尔值也能手写排序。比如选择排序时用 `if (before(a[j], a[k])) k = j;` 找最小项，再交换两条完整记录。"
      },
      {
        "title": "qsort 需要三种返回值",
        "text": "标准库 `<stdlib.h>` 中的 qsort 接受数组首地址、元素数、单个元素字节数和比较函数。比较函数收到的是两个元素的地址，需转换为相应的指针。负、零、正分别代表前者在前、相等、前者在后。",
        "code": "int cmp(const void *x, const void *y)\n{\n    const Rect *a = x, *b = y;\n    if (before(*a, *b)) return -1;\n    if (before(*b, *a)) return 1;\n    return 0;\n}\n\n/* 在读完整组后 */\nqsort(a, m, sizeof a[0], cmp);",
        "note": "布尔比较直接传给 qsort 会遗漏负数。用大小关系分支也能避免大整数相减溢出。"
      },
      {
        "title": "排好后只看左邻居",
        "text": "排序让完全相同的记录相邻。每段只输出第一条。先判断 `i > 0`，借助 && 的短路规则避免访问 `a[-1]`。\n手推有序结果 `(2,5,2) (2,5,2) (2,5,3)`，输出第一和第三条。编号相同仍可能是两个不同矩形。",
        "code": "for (i = 0; i < m; ++i) {\n    if (i > 0 && cmp(&a[i-1], &a[i]) == 0)\n        continue;\n    /* 输出 a[i] */\n}",
        "note": "每组数据重新从下标 0 开始，组与组之间即使相同也要输出。"
      }
    ],
    "task": {
      "title": "给矩形排序，去掉重复记录",
      "desc": "每条记录有整数编号和两条边。较大边作长，较小边作宽，正方形也允许。把每组记录按编号、长、宽依次升序排列。三个字段都相同的只保留一条。",
      "input": "首行是组数 t（1～9999）。每组首行是记录数 m（1～999），接着 m 行，每行三个整数，依次为编号、边一、边二，均小于 10000。",
      "output": "每行输出一个矩形的编号、长、宽，用单个空格分隔。组间无空行。",
      "hints": [
        "读入时就用条件表达式把大边放进 len。手写排序或使用 qsort 均可。",
        "比较函数先依次处理不同的字段，全部相等才返回 0。同一个函数可以用来判断相邻记录是否重复。"
      ],
      "starter": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int id, len, wid;\n} Rect;\n\n/* TODO: 写比较函数 */\n\nint main(void)\n{\n    Rect a[1000];\n    int t, m, i, x, y;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d\", &m) != 1) return 0;\n        for (i = 0; i < m; ++i) {\n            if (scanf(\"%d%d%d\", &a[i].id, &x, &y) != 3) return 0;\n            /* TODO: 统一长宽 */\n        }\n        /* TODO: 排序、去重并输出 */\n    }\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int id, len, wid;\n} Rect;\n\nint cmp(const void *x, const void *y)\n{\n    const Rect *a = x, *b = y;\n    if (a->id != b->id) return a->id < b->id ? -1 : 1;\n    if (a->len != b->len) return a->len < b->len ? -1 : 1;\n    return (a->wid > b->wid) - (a->wid < b->wid);\n}\n\nint main(void)\n{\n    Rect a[1000];\n    int t, m, i, x, y;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d\", &m) != 1) return 0;\n        for (i = 0; i < m; ++i) {\n            if (scanf(\"%d%d%d\", &a[i].id, &x, &y) != 3) return 0;\n            a[i].len = x > y ? x : y;\n            a[i].wid = x > y ? y : x;\n        }\n        qsort(a, m, sizeof a[0], cmp);\n        for (i = 0; i < m; ++i) {\n            if (i > 0 && cmp(&a[i - 1], &a[i]) == 0) continue;\n            printf(\"%d %d %d\\n\", a[i].id, a[i].len, a[i].wid);\n        }\n    }\n    return 0;\n}\n",
      "explain": "比较器在第一个不同的字段处确定顺序。交换边长的两条记录经规范化后必然相邻，扫描时保留第一条即可。每组读入与去重各 O(m)，排序耗时取决于 qsort 的具体实现，通常为 O(m log m)。记录占 O(m) 空间。",
      "cases": [
        [
          "1\n6\n7 3 8\n2 5 5\n7 8 3\n2 2 5\n2 4 4\n7 2 8\n",
          "2 4 4\n2 5 2\n2 5 5\n7 8 2\n7 8 3\n",
          "交换两边、三级排序与正方形"
        ],
        [
          "2\n1\n1 1 9\n1\n1 9 1\n",
          "1 9 1\n1 9 1\n",
          "不同组分别去重"
        ],
        [
          "1\n4\n5 2 3\n5 3 2\n5 2 3\n5 2 3\n",
          "5 3 2\n",
          "所有记录等价"
        ],
        [
          "1\n4\n3 1 1\n2 4 1\n2 4 2\n1 9 9\n",
          "1 9 9\n2 4 1\n2 4 2\n3 1 1\n",
          "编号优先，宽不同必须保留"
        ],
        [
          "1\n5\n9 1 2\n9 3 1\n9 2 2\n9 1 3\n9 2 1\n",
          "9 2 1\n9 2 2\n9 3 1\n",
          "相同编号，长优先于宽"
        ]
      ]
    }
  },
  {
    "id": "recur",
    "title": "递归顺序与组合枚举",
    "goal": "说清每层负责什么、何时停止，以及哪一步在递归返回后做。",
    "from": "递归题库 B · #431 整数转字符串，拓展 #432 组合数",
    "steps": [
      {
        "title": "把递归调用当成已经会做的小题",
        "text": "想把 304 拆成十进制数字。当前层只留住最后一位 4，前面的 30 交给下一层。小到只剩一位时停止分解。每次除以 10，问题必然缩小。\n先递归再打印个位，输出 304。先打印个位再递归，则输出 403。",
        "code": "/* 这里先只考虑非负数 */\nvoid show(int n)\n{\n    if (n >= 10) show(n / 10);\n    putchar('0' + n % 10);\n}",
        "note": "试着画三层栈帧。进入顺序是 304 → 30 → 3，打印顺序是 3 → 0 → 4。每层的局部变量各有一份。"
      },
      {
        "title": "把打印改成写入同一块数组",
        "text": "函数参数 `char str[]` 传入的是首元素地址。约定每层返回时，str 都是一条完整的 C 字符串。递归返回后找到旧终止符的位置，覆盖为本层数字，再向后补一个终止符。",
        "code": "itostr(-304, str)\n  itostr(-30, str)\n    itostr(-3, str)   →  - 3 \\0\n  追加 0               →  - 3 0 \\0\n追加 4                 →  - 3 0 4 \\0",
        "note": "主函数反复使用同一块数组。若上次写了 12345，这次写 6 却忘记补 `\\0`，就可能得到 62345。第一层写入前也不能对未初始化的数组求长度。"
      },
      {
        "title": "最小负数也只处理一位",
        "text": "按 C99 及以后规则，整数除法向零截断，余数与被除数同号或为 0。递归保留负号，到最深的一层再写一次负号。每层只对余数取绝对值，范围至多 9。这样就不必对整个最小负整数取反。",
        "code": "-304 / 10 = -30       -304 % 10 = -4\n -30 / 10 =  -3        -30 % 10 =  0\n  -3 已是一位           -3 % 10 = -3",
        "note": "0 也属于一位数，照常写入字符 `'0'`。在 32 位 int 下，直接计算 `-INT_MIN` 会发生有符号溢出。"
      },
      {
        "title": "进阶 #432 · 把单条递归改成一棵树",
        "text": "从 1 到 n 选 r 个数（1 ≤ r ≤ n < 10），组合内降序，组合间按逆字典序输出。每层挑一个 x，下一层只许选更小的数。若还缺 k 个，当前选 x 后只剩 x−1 个可选，所以 x 至少是 k。\n例 n=5、r=3，第一层尝试 5、4、3。选 5 后第二层选 4、3、2，走完 54 这一支先得到 543、542、541。",
        "code": "void dfs(int hi, int k, int path)\n{\n    int x;\n    if (k == 0) {\n        printf(\"%d\\n\", path);\n        return;\n    }\n    for (x = hi; x >= k; --x)\n        dfs(x - 1, k - 1, path * 10 + x);\n}\n/* 调用 dfs(5, 3, 0) */",
        "note": "完整顺序为 543、542、541、532、531、521、432、431、421、321。每个数只有一位，才可以用 `path * 10 + x` 拼接。path 按值传递，返回时上一层的值仍在。"
      }
    ],
    "task": {
      "title": "递归把整数写成十进制串",
      "desc": "只补 `void itostr(int num, char str[])`，必须使用递归，禁止全局变量。把整数的十进制表示写入 str，负数带一个负号。主函数复用 `char str[20]`，每次调用后用 puts 输出。函数自己不要打印。",
      "input": "首行是测试组数 t。随后每组一个 32 位有符号整数。",
      "output": "每组一行，输出对应的十进制字符串，无多余前导零或加号。",
      "hints": [
        "多位数先递归处理 `num / 10`。一位数从下标 0 开始写，若为负数，先写一次负号。",
        "返回后找到已有字符串的末尾。把 `num % 10` 变成 0～9，再加字符 '0'，写完补终止符。"
      ],
      "starter": "void itostr(int num, char str[])\n{\n    /* TODO */\n}\n",
      "prefix": "#include <stdio.h>\n\nvoid itostr(int num, char str[]);\n\nint main(void)\n{\n    int t, num;\n    char str[20];\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0 && scanf(\"%d\", &num) == 1) {\n        itostr(num, str);\n        puts(str);\n    }\n    return 0;\n}\n\n",
      "solution": "void itostr(int num, char str[])\n{\n    int i = 0, digit = num % 10;\n    if (num <= -10 || num >= 10) {\n        itostr(num / 10, str);\n        while (str[i]) ++i;\n    } else if (num < 0) {\n        str[i++] = '-';\n    }\n    if (digit < 0) digit = -digit;\n    str[i++] = (char)('0' + digit);\n    str[i] = '\\0';\n}\n",
      "explain": "每层递归负责向末尾追加一位，最深层还负责负号。按 C99 及以后规则，商始终向零靠近，仅对个位余数取反也能处理 INT_MIN。设 d 为位数，每层重新扫描串尾，总时间 O(d²)，栈空间 O(d)。32 位 int 最多 10 位数字。用例检查输出，递归与禁用全局变量需自行核对。",
      "cases": [
        [
          "4\n304\n-70\n0\n9\n",
          "304\n-70\n0\n9\n",
          "中间零、末尾零与单独的零"
        ],
        [
          "3\n-123456789\n6\n-1\n",
          "-123456789\n6\n-1\n",
          "复用缓冲区，短串覆盖长串"
        ],
        [
          "2\n2147483647\n-2147483648\n",
          "2147483647\n-2147483648\n",
          "32 位 int 两个极值"
        ],
        [
          "5\n-10\n-100\n-1001\n10\n1000000000\n",
          "-10\n-100\n-1001\n10\n1000000000\n",
          "越过一位数的递归边界与连续零"
        ],
        [
          "3\n+0007\n-0\n-0008\n",
          "7\n0\n-8\n",
          "按整数值生成标准十进制串"
        ]
      ]
    }
  },
  {
    "id": "heap",
    "title": "动态内存与链表删除",
    "goal": "看懂动态矩阵和链表的地址关系，能删除连续命中的头结点。",
    "from": "拓展 · 指针题库 G / H / I 链表与 N 动态矩阵，练习为自拟变式",
    "steps": [
      {
        "title": "分配空间时先想元素类型",
        "text": "C 没有自带的 vector。`malloc` 按字节申请内存，内容未经初始化，失败时返回 NULL。用 `sizeof *a` 取单个元素大小，申请后先检查，再写入，最后释放一次。下例假设行列数为正且不超过 100。",
        "code": "#include <stdlib.h>\n\nint demo(int rows, int cols)\n{\n    int *a = malloc((size_t)rows * cols * sizeof *a);\n    if (!a) return 0;\n    a[(rows - 1) * cols + (cols - 1)] = 7;\n    free(a);\n    return 1;\n}",
        "note": "一整块连续矩阵的下标是 `i * cols + j`。2 行 3 列的右下角为 1×3+2=5。一个 int 指针不能直接当作存放各行指针的 `int **` 使用。"
      },
      {
        "title": "链表靠 next 走到下一项",
        "text": "结构体里可以保存指向同类结点的指针。链表结点可能分散在不同地址。数组可以写 `++p`，链表换到下一项要写 `p = p->next`。最后一个结点的 next 为 NULL。",
        "code": "typedef struct Node {\n    int val;\n    struct Node *next;\n} Node;\n\nvoid print_list(Node *p)\n{\n    while (p) {\n        printf(\"%d \", p->val);\n        p = p->next;\n    }\n}",
        "note": "尾插建表时，新结点先填 val，再设 `p->next = NULL`，随后 `tail->next = p`、`tail = p`。传给 free 的应是已分配结点的地址。"
      },
      {
        "title": "给第一个结点也安排一个前驱",
        "text": "头结点被删时，链表入口会改变。先在栈上放一个临时结点 dummy，让它指向原表头。每次检查 prev 后面的结点。如此一来，删除首项和删除中间项都只改前驱的一条 next。",
        "code": "Node dummy;\nNode *prev = &dummy;\ndummy.next = head;\n\n/* 后续从 prev->next 开始检查 */\n/* 最终返回 dummy.next */",
        "note": "dummy 自己是局部变量，不能 free，也不能返回它的地址。`dummy.next` 保存的是存活结点的地址，或者 NULL。"
      },
      {
        "title": "连续命中时，前驱留在原地",
        "text": "假设要删掉所有 2。每轮开始时，prev 及其前面的保留结点已处理完，prev 的后继是待检查项。遇到 2，先把后继接回去，再释放被删结点。只有遇到保留项时，prev 才前进。",
        "code": "初始     dummy → 2 → 2 → 5 → 2\n删首项   dummy → 2 → 5 → 2    prev = dummy\n再删     dummy → 5 → 2        prev = dummy\n留 5     dummy → 5 → 2        prev = 5\n删末项   dummy → 5            prev = 5",
        "note": "删掉 cur 之后不能再读 `cur->next`。若每次删除后都让 prev 前进，会跳过连续目标，还可能走到空指针。"
      }
    ],
    "task": {
      "title": "原地删除所有指定值",
      "desc": "补全 `Node *remove_all(Node *head, int target)`。结点有 `int val` 和 `struct Node *next`。在原单链表中删除并释放所有值等于 target 的结点，其他结点保持相对顺序，返回新表头。主函数负责建表、打印和释放剩余结点。",
      "input": "首行给出结点数 n（0～1000）和目标整数 target。随后为 n 个整数，按链表顺序给出。",
      "output": "剩余数值在一行内用单个空格隔开。若没有剩余结点，输出 EMPTY。",
      "hints": [
        "让栈上的 dummy 指向 head，prev 先指向 dummy。用 `while (prev->next)` 检查还有没有下一个结点。",
        "先存 `cur = prev->next`。命中时先接好 `prev->next = cur->next`，再释放 cur。未命中时才执行 `prev = cur`。"
      ],
      "starter": "Node *remove_all(Node *head, int target)\n{\n    /* TODO */\n}\n",
      "prefix": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int val;\n    struct Node *next;\n} Node;\n\nNode *remove_all(Node *head, int target);\n\nstatic void cleanup(Node *p)\n{\n    while (p) {\n        Node *q = p;\n        p = p->next;\n        free(q);\n    }\n}\n\nint main(void)\n{\n    Node dummy = {0, NULL};\n    Node *tail = &dummy, *p;\n    int n, target, v;\n    if (scanf(\"%d%d\", &n, &target) != 2) return 0;\n    while (n-- > 0 && scanf(\"%d\", &v) == 1) {\n        p = malloc(sizeof *p);\n        if (!p) {\n            cleanup(dummy.next);\n            return 1;\n        }\n        p->val = v;\n        p->next = NULL;\n        tail->next = p;\n        tail = p;\n    }\n    dummy.next = remove_all(dummy.next, target);\n    if (!dummy.next) puts(\"EMPTY\");\n    for (p = dummy.next; p; p = p->next)\n        printf(\"%d%c\", p->val, p->next ? ' ' : '\\n');\n    cleanup(dummy.next);\n    return 0;\n}\n\n",
      "solution": "Node *remove_all(Node *head, int target)\n{\n    Node dummy;\n    Node *prev = &dummy, *cur;\n    dummy.next = head;\n    while (prev->next) {\n        cur = prev->next;\n        if (cur->val == target) {\n            prev->next = cur->next;\n            free(cur);\n        } else {\n            prev = cur;\n        }\n    }\n    return dummy.next;\n}\n",
      "explain": "每轮要么删除待查结点，要么把它纳入保留区，未检查的结点总数减少一。返回 dummy.next，可处理空表、连删表头、全部删除。扫描 O(n)，额外空间 O(1)。输出测试无法验证是否逐一 free，请对照代码检查。",
      "cases": [
        [
          "7 2\n2 2 5 2 6 6 2\n",
          "5 6 6\n",
          "首部连续命中、中间和尾部命中"
        ],
        [
          "0 4\n",
          "EMPTY\n",
          "空链表"
        ],
        [
          "4 -1\n-1 -1 -1 -1\n",
          "EMPTY\n",
          "全部删除"
        ],
        [
          "4 0\n4 4 -3 9\n",
          "4 4 -3 9\n",
          "无目标值，保留重复项"
        ],
        [
          "7 3\n0 3 3 3 1 3 3\n",
          "0 1\n",
          "中间和末尾连续删除"
        ]
      ]
    }
  }
];
const quiz={
  "io": [
    {
      "q": "键盘输入 7 后回车，再输入 hello 并回车。下面输出哪个长度？",
      "code": "int n;\nchar s[20];\nscanf(\"%d\", &n);\nfgets(s, sizeof s, stdin);\nprintf(\"%d\", (int)strlen(s));",
      "opts": [
        "1",
        "0",
        "5",
        "6"
      ],
      "a": 0,
      "why": "%d 停在 7 后面的换行符前。紧接着的 fgets 只读到 \"\\n\"，长度为 1。想读下一整行，先把当前行剩余字符读到换行或 EOF。"
    },
    {
      "q": "输入 2.5，要求按类型正确地读入并输出 2.500。空白处填什么？",
      "code": "double x;\n____\nprintf(\"%.3f\", x);",
      "opts": [
        "scanf(\"%lf\", &x);",
        "scanf(\"%f\", &x);",
        "scanf(\"%lf\", x);",
        "scanf(\"%ld\", &x);"
      ],
      "a": 0,
      "why": "scanf 要写入变量，%lf 对应 double *，%f 对应 float *。printf 接收值，float 传入时会提升为 double，两者都能用 %.3f。"
    },
    {
      "q": "输入由整数对组成，最后可能只剩一个整数。只处理完整的一对，条件该怎么写？",
      "code": "int x, y;\nwhile (scanf(\"%d%d\", &x, &y) ____) {\n    printf(\"%d\\n\", x + y);\n}",
      "opts": [
        "!= EOF",
        "> 0",
        "== 2",
        "== 1"
      ],
      "a": 2,
      "why": "返回值记录成功赋值的项数。输入 2 3 8 时，第二次只能读到 8，返回 1。用 != EOF 或 > 0 都会把旧的 y 再用一次。"
    },
    {
      "q": "输入 abcdefg 后回车，程序会输出什么？",
      "code": "char a[5], b[3];\nscanf(\"%4s%2s\", a, b);\nprintf(\"[%s][%s]\", a, b);",
      "opts": [
        "[abc][de]",
        "[abcd][fg]",
        "[abc][ef]",
        "[abcd][ef]"
      ],
      "a": 3,
      "why": "%4s 最多取 4 个非空白字符，另写一个结束符 \\0。到达宽度后，余下的 efg 还在输入流里，%2s 接着取 ef。"
    }
  ],
  "loop": [
    {
      "q": "按 C99 及以后的规则，下面的商和余数分别是什么？",
      "code": "int x = -17;\nprintf(\"%d %d\", x / 5, x % 5);",
      "opts": [
        "-4 3",
        "-3 2",
        "-3 -2",
        "-4 -2"
      ],
      "a": 2,
      "why": "整数除法向零截断，商为 -3。用被除数减去“商 × 除数”就能算出余数，-17 - (-3 × 5) = -2。Python 的 // 向下取整，这里会得到 -4。"
    },
    {
      "q": "循环结束后，s 和 i 的值是什么？",
      "code": "int i, s = 0;\nfor (i = 1; i <= 6; i++) {\n    if (i % 3 == 0) continue;\n    if (s > 5) break;\n    s += i;\n}\nprintf(\"%d %d\", s, i);",
      "opts": [
        "3 4",
        "7 6",
        "12 5",
        "7 5"
      ],
      "a": 3,
      "why": "前两轮 s 累加到 3。i 为 3 时 continue 仍会执行 i++，i 为 4 时累加到 7。下一轮 i 为 5 时才触发 break，直接离开循环。"
    },
    {
      "q": "x 和 y 是非负的 32 位 int。哪种写法既能保留半分，也能避免求和时发生有符号整数溢出？",
      "code": "int x = 2000000000, y = 2000000001;\ndouble avg = ____;",
      "opts": [
        "(x + y) / 2.0",
        "(double)(x + y) / 2",
        "((double)x + y) / 2",
        "x / 2 + y / 2"
      ],
      "a": 2,
      "why": "先把一个加数转成 double，加法就按浮点运算。若先算括号里的 x + y，两个 int 的和已超出范围，后面的类型转换救不回来。分别整除还会丢掉半分。"
    },
    {
      "q": "输入已存为整数。下面的循环最终输出什么？",
      "code": "int x = 12030, y = 0;\nwhile (x > 0) {\n    y = y * 10 + x % 10;\n    x /= 10;\n}\nprintf(\"%d\", y);",
      "opts": [
        "03021",
        "3021",
        "321",
        "1203"
      ],
      "a": 1,
      "why": "每轮取末位，y 依次为 0、3、30、302、3021。中间的 0 参与移位，开头的 0 不会被 %d 保留。如果题目要求保留位数，考虑按字符处理。"
    }
  ],
  "array": [
    {
      "q": "运行后输出哪个下标？题目要求找到最大值最后一次出现的位置。",
      "code": "int a[] = {4, 8, 2, 8, 6};\nint i, best = 0;\nfor (i = 1; i < 5; i++)\n    if (a[i] >= a[best]) best = i;\nprintf(\"%d\", best);",
      "opts": [
        "1",
        "4",
        "8",
        "3"
      ],
      "a": 3,
      "why": "best 存下标，数组从 0 开始。两个 8 在下标 1 和 3，遇到相等值也更新，因此保留 3。若题目要求最早出现，把 >= 换成 >。"
    },
    {
      "q": "要原地删除所有 0 并保持其余元素的相对顺序。循环后只输出前 k 项，空白处怎么写？",
      "code": "int a[] = {0, 5, 0, 7, 9};\nint i, k = 0;\nfor (i = 0; i < 5; i++)\n    if (a[i] != 0) ____;",
      "opts": [
        "a[++k] = a[i]",
        "a[k++] = a[i]",
        "a[i] = a[k++]",
        "a[k] = a[i++]"
      ],
      "a": 1,
      "why": "把 i 当读位置，k 当下一个写位置。先写入 a[0]，再让 k 增 1。每轮开始时前 k 项都是已保留的元素，k 不会跑到 i 前面。"
    },
    {
      "q": "在下标 pos 处插入 6，原数组已有 n 项，末尾预留了一个空位。如何平移旧元素？",
      "code": "int a[5] = {2, 5, 7, 9};\nint n = 4, pos = 2, i;\n____\na[pos] = 6;\nn++;",
      "opts": [
        "for (i=pos; i<n; ++i) a[i+1]=a[i];",
        "for (i=n; i>pos; --i) a[i]=a[i-1];",
        "for (i=n-1; i>pos; --i) a[i]=a[i-1];",
        "for (i=n; i>pos+1; --i) a[i]=a[i-1];"
      ],
      "a": 1,
      "why": "右移时从最右边开始，先把 9 送到 a[4]，再把 7 送到 a[3]。从左向右会在读取 9 之前就覆盖它。"
    },
    {
      "q": "只执行这一趟相邻交换，数组从左到右是什么？",
      "code": "int a[] = {3, 5, 1, 4, 2};\nint i, t;\nfor (i = 0; i < 4; i++) {\n    if (a[i] > a[i+1]) {\n        t = a[i]; a[i] = a[i+1]; a[i+1] = t;\n    }\n}",
      "opts": [
        "3 1 4 2 5",
        "1 2 3 4 5",
        "1 3 5 2 4",
        "3 1 5 2 4"
      ],
      "a": 0,
      "why": "第一对 3、5 不交换。随后 5 连续越过 1、4、2，到达最右端。升序冒泡的一趟能确定当前最大项的位置，其余项可能仍然无序。"
    }
  ],
  "matrix": [
    {
      "q": "把这个 2 行 3 列的矩阵逆时针旋转 90°，新矩阵第一行从左到右是哪两个数？",
      "code": "int a[2][3] = {{1, 2, 3},\n               {4, 5, 6}};",
      "opts": [
        "1 4",
        "4 1",
        "3 6",
        "6 3"
      ],
      "a": 2,
      "why": "盯住右上角的 3。左转后它落到左上角，右下角的 6 落到右上角。整张新矩阵有 3 行 2 列，依次读原矩阵的最右列、中列、最左列。"
    },
    {
      "q": "实参是 int a[3][5]，调用 get(a)。哪种形参声明能让函数正确按行定位元素？",
      "code": "int get(____) {\n    return m[1][2];\n}",
      "opts": [
        "int (*m)[5]",
        "int **m",
        "int (*m)[3]",
        "int *m[5]"
      ],
      "a": 0,
      "why": "a 传参时转换为指向第一行的指针。每行有 5 个 int，所以 m + 1 要跨过 5 个 int。写成 int m[][5] 也行。int **m 需要一层行指针，普通二维数组没有这一层。"
    },
    {
      "q": "按课内鞍点题的规则，元素须同时是本行最大值和本列最小值。行号、列号从 1 开始，鞍点在哪里？",
      "code": "int a[3][3] = {{8, 9, 4},\n               {2, 5, 3},\n               {6, 7, 1}};",
      "opts": [
        "第 1 行第 2 列",
        "第 3 行第 3 列",
        "第 2 行第 2 列",
        "没有鞍点"
      ],
      "a": 2,
      "why": "逐行先锁定最大值 9、5、7。它们都在第 2 列，该列最小值是 5，满足两个条件。代码里的 a[1][1] 输出位置时要把两个下标各加 1。"
    },
    {
      "q": "把方阵两条对角线上的元素求和，重叠的格子只加一次。下面输出多少？",
      "code": "int a[3][3] = {{1, 2, 3},\n               {4, 5, 6},\n               {7, 8, 9}};\nint i, j, sum = 0;\nfor (i = 0; i < 3; ++i)\n    for (j = 0; j < 3; ++j)\n        if (i == j || i + j == 2)\n            sum += a[i][j];\nprintf(\"%d\", sum);",
      "opts": [
        "30",
        "20",
        "15",
        "25"
      ],
      "a": 3,
      "why": "下标从 0 开始，副对角线满足 i + j == n - 1。两条件用 || 接起来，中心格即便两边都满足也只执行一次加法。1 + 3 + 5 + 7 + 9 = 25。"
    }
  ],
  "str": [
    {
      "q": "下列数组能装 8 个 char。程序输出什么？",
      "code": "char s[8] = \"ab\\0cd\";\nprintf(\"%d %d %c\", (int)strlen(s),\n       (int)sizeof s, s[3]);",
      "opts": [
        "5 8 c",
        "2 3 c",
        "2 8 d",
        "2 8 c"
      ],
      "a": 3,
      "why": "把前五格写出来就是 a、b、\\0、c、d。strlen 遇到第一个 \\0 停下，sizeof s 读到整个数组的字节数。结束符后面的格子仍可通过合法下标访问。"
    },
    {
      "q": "把相同字符的连续段分组，重复的片段只展示一次。按课内题规则，算平均时要纳入所有连续段，包括单个字符。平均段长是多少？",
      "code": "char s[] = \"aaabbaaac\";",
      "opts": [
        "3.00",
        "2.25",
        "2.50",
        "2.00"
      ],
      "a": 1,
      "why": "按顺序切成 aaa、bb、aaa、c，共 4 段，平均值是 9.0 / 4。展示时要去重，统计时每结束一段都要计数。把这两件事分开写。"
    },
    {
      "q": "手写字符串复制函数。假定两个数组不重叠，目标空间足够。循环结束后还需要补哪一句？",
      "code": "void copy(char *dst, const char *src) {\n    int i = 0;\n    while (src[i] != '\\0') {\n        dst[i] = src[i];\n        ++i;\n    }\n    ____\n}",
      "opts": [
        "dst[i] = '\\0';",
        "dst[i] = '0';",
        "dst[i+1] = '\\0';",
        "dst[i-1] = '\\0';"
      ],
      "a": 0,
      "why": "离开循环时 i 恰好等于有效字符的个数。dst[i] 应写入数值为 0 的结束符，字符 '0' 表示数字 0 的字形。用空串验算，i 为 0 时也应写 dst[0]。"
    },
    {
      "q": "匹配允许重叠。下面的计数代码最后输出多少？",
      "code": "char s[] = \"aaaaa\";\nint i, count = 0;\nfor (i = 0; s[i] != '\\0'; i++) {\n    if (strncmp(s + i, \"aaa\", 3) == 0)\n        count++;\n}\nprintf(\"%d\", count);",
      "opts": [
        "1",
        "3",
        "2",
        "4"
      ],
      "a": 1,
      "why": "起点在下标 0、1、2 时都能匹配。strncmp 最多比较 3 个字符，遇到结束符会停。由于每轮只前进一格，同一个字符可以属于多个匹配。"
    }
  ],
  "ptr": [
    {
      "q": "这两行自增分别改动了谁？最后输出什么？",
      "code": "int a[] = {4, 7, 9};\nint *p = a;\nint x = *p++;\n(*p)++;\nprintf(\"%d %d %d\", x, a[0], *p);",
      "opts": [
        "4 5 8",
        "4 4 8",
        "4 6 6",
        "7 4 8"
      ],
      "a": 1,
      "why": "后缀 ++ 比一元 * 结合得紧，*p++ 按 *(p++) 读。先取原位置的 4，p 移向 7。下一句括号把 *p 圈住，增加的是该处的值，7 变 8。"
    },
    {
      "q": "有 int a = 2, b = 5，执行 swap(&a, &b) 后，a 和 b 分别是多少？",
      "code": "void swap(int *x, int *y) {\n    int *t = x;\n    x = y;\n    y = t;\n}",
      "opts": [
        "5 2",
        "5 5",
        "2 5",
        "2 2"
      ],
      "a": 2,
      "why": "C 把地址值复制给 x 和 y。函数里只交换了两个地址副本，原来两块内存没被写过。要交换整数，函数体改成 int t = *x; *x = *y; *y = t;。"
    },
    {
      "q": "按实验十一 D 的规则，长串胜。等长时每个位置按 ASCII 投一票，较大者得票。胜、平、负返回 1、0、-1。两次结果依次是什么？",
      "code": "printf(\"%d %d\", compare(\"azz\", \"baa\"),\n       compare(\"zz\", \"aaa\"));",
      "opts": [
        "-1 1",
        "-1 -1",
        "1 -1",
        "1 1"
      ],
      "a": 2,
      "why": "第一组同长，首位输，后两位赢，净胜 1 票。第二组长度先决定结果，2 小于 3，直接判负。strcmp 会在第一个不同字符处决定大小，不能直接代替这套规则。"
    },
    {
      "q": "指针数组中的每一项都指向一个字符串。最后打印什么？",
      "code": "const char *month[] = {\"Jan\", \"Feb\", \"Mar\"};\nconst char **p = month;\nprintf(\"%c\", *(*(p + 1) + 2));",
      "opts": [
        "b",
        "r",
        "e",
        "M"
      ],
      "a": 0,
      "why": "从最里层向外读。p + 1 指向第二个指针，*(p + 1) 指向 \"Feb\" 的 F。再前进两个字符取值，得到 b。整个表达式等价于 month[1][2]。"
    }
  ],
  "record": [
    {
      "q": "按实验十一 A 的规则，三列是编号和两条边。长取较大边，宽取较小边。按编号、长、宽依次升序，三项都相同就去重。最终第二条记录是什么？",
      "code": "int input[][3] = {\n    {2, 5, 3}, {1, 7, 2}, {1, 2, 7},\n    {1, 8, 1}, {2, 3, 4}\n};",
      "opts": [
        "1 7 2",
        "2 4 3",
        "1 2 7",
        "1 8 1"
      ],
      "a": 3,
      "why": "编号 1 的三条记录先整理成 (7,2)、(7,2)、(8,1)。前两条重复，只保留一条。先按长排，再按宽排，第二条就是编号 1、长 8、宽 1。"
    },
    {
      "q": "成绩高的排在前面，同分时学号小的排在前面。判断 a 是否应排在 b 前，空白处填什么？",
      "code": "typedef struct { int id, score; } Stu;\nint before(Stu a, Stu b) {\n    if (a.score != b.score)\n        return a.score > b.score;\n    return ____;\n}",
      "opts": [
        "a.id < b.id",
        "a.id > b.id",
        "a.id <= b.id",
        "a.score >= b.score"
      ],
      "a": 0,
      "why": "走到最后一句时，两人成绩相同，只需比较学号。两条完全相同的记录互相都不应排在对方前面，因此用严格小于。题中的 before 返回真假，qsort 比较函数另有正、零、负三种结果。"
    },
    {
      "q": "结构体赋值后修改原记录，下面输出什么？",
      "code": "struct Stu { char name[8]; int score; };\nstruct Stu a = {\"Lin\", 80}, b;\nstruct Stu *p = &a;\nb = a;\np->name[0] = 'Q';\np->score += 5;\nprintf(\"%s %d\", b.name, a.score);",
      "opts": [
        "Qin 85",
        "Lin 85",
        "Lin 80",
        "Qin 80"
      ],
      "a": 1,
      "why": "b = a 会把结构体内的字符数组也复制一份。p 指向 a，p->score 等价于 (*p).score，改动只落在 a 上。如果字段是 char *，复制的会是地址值。"
    },
    {
      "q": "记录已经按编号、长、宽排好序，same 判断三个字段是否全相同。要每组只打印第一条，哪个条件对空表和首项都安全？",
      "code": "int i;\nfor (i = 0; i < n; i++) {\n    if (____) print_rect(a[i]);\n}",
      "opts": [
        "!same(a[i], a[i-1]) || i == 0",
        "i > 0 && !same(a[i], a[i-1])",
        "i == 0 || same(a[i], a[i-1])",
        "i == 0 || !same(a[i], a[i-1])"
      ],
      "a": 3,
      "why": "排序使重复记录挨在一起。先判断 i == 0，首项利用逻辑或短路，跳过 a[-1]。后续仅在当前项不同于前一项时输出。空表根本不进入循环。"
    }
  ],
  "recur": [
    {
      "q": "调用 f(3)，屏幕上按顺序出现哪些数字？",
      "code": "void f(int n) {\n    if (n == 0) return;\n    printf(\"%d\", n);\n    f(n - 1);\n    printf(\"%d\", n);\n}",
      "opts": [
        "321123",
        "321",
        "123321",
        "3210123"
      ],
      "a": 0,
      "why": "递归前分别打印 3、2、1。f(0) 直接返回，之前暂停的三层从内向外恢复，各自再打印本层的 n，所以后半段是 123。"
    },
    {
      "q": "把非负整数按正常顺序转为字符串。s 指向空间充足的数组，函数返回字符个数。补哪一句能正确处理 0 和 207？",
      "code": "int itostr(int n, char *s) {\n    int k = 0;\n    if (n >= 10) k = ____;\n    s[k++] = '0' + n % 10;\n    s[k] = '\\0';\n    return k;\n}",
      "opts": [
        "itostr(n / 10, s)",
        "itostr(n % 10, s)",
        "itostr(n / 10, s + 1)",
        "itostr(n - 1, s)"
      ],
      "a": 0,
      "why": "递归先把 20 写成 \"20\"，返回长度 2。外层在 s[2] 写入 7 的字符，再补 \\0。n 为 0 时跳过递归，仍会执行一次写入，得到 \"0\"。"
    },
    {
      "q": "调用 f(4) 的过程中，包含最开始这一层，函数 f 总共被调用几次？",
      "code": "int f(int n) {\n    if (n < 2) return n;\n    return f(n - 1) + f(n - 2);\n}",
      "opts": [
        "3",
        "5",
        "7",
        "9"
      ],
      "a": 3,
      "why": "把调用次数记为 T。边界 T(0) 和 T(1) 都是 1，非边界还要算上本层的 1 次。T(2) = 3，T(3) = 5，T(4) = 1 + 5 + 3 = 9。函数返回值 3 与调用次数不同。"
    },
    {
      "q": "从主函数调用这个函数，n 为正数。怎样才能把数组的最小值和最大值都带回主函数？",
      "code": "void range(const float a[], int n,\n           float *lo, float *hi) {\n    int i;\n    ____\n    for (i = 1; i < n; i++) {\n        if (a[i] < *lo) *lo = a[i];\n        if (a[i] > *hi) *hi = a[i];\n    }\n}",
      "opts": [
        "*lo = *hi = 0;",
        "*lo = *hi = a[1];",
        "*lo = *hi = a[0];",
        "lo = hi = &a[0];"
      ],
      "a": 2,
      "why": "循环从下标 1 起，必须先把第 0 项纳入两个极值。全负数组可排除用 0 初始化，单元素数组可排除 a[1]。传入两个变量的地址，再通过 *lo 和 *hi 写回。"
    }
  ],
  "heap": [
    {
      "q": "n 为正且所需字节数可表示。哪种写法能准确申请 n 个元素的空间，且 p 所指的元素类型改变时，分配表达式也不用改？",
      "code": "struct Point { double x, y; };\nint n = 10;\nstruct Point *p = malloc(____);",
      "opts": [
        "n * sizeof p",
        "n * sizeof(double)",
        "n * sizeof *p",
        "sizeof(n * sizeof *p)"
      ],
      "a": 2,
      "why": "p 是指针，*p 才是一个元素。对这种普通结构体，sizeof *p 只看类型，不会实际读取尚未初始化的地址。使用前检查 p 是否为空，结束后 free(p)。"
    },
    {
      "q": "动态申请连续空间存放 3 行 4 列的矩阵，按行排列。下标都从 0 起，如何访问第 i 行第 j 列？",
      "code": "int rows = 3, cols = 4, i = 1, j = 2, k;\nint *a = malloc(rows * cols * sizeof *a);\nif (!a) return 1;\nfor (k = 0; k < rows * cols; k++) a[k] = k;\nprintf(\"%d\", ____);\nfree(a);",
      "opts": [
        "a[j * cols + i]",
        "a[i * cols + j]",
        "a[i * rows + j]",
        "a[j * rows + i]"
      ],
      "a": 1,
      "why": "跨过 i 个完整的行，每行 cols 个元素，再向右移动 j 格。这里偏移量为 1 × 4 + 2 = 6。用非方阵验算，能很快发现把行数写成列数的错误。"
    },
    {
      "q": "p 指向单链表首结点，每个结点都由 malloc 单独分配。哪段循环体能安全释放整张链表？",
      "code": "while (p != NULL) {\n    Node *next;\n    ____\n}",
      "opts": [
        "free(p); p = p->next;",
        "next = p->next; free(p); p = next;",
        "next = p; free(p); p = next->next;",
        "next = p->next; p = next; free(p);"
      ],
      "a": 1,
      "why": "先保存后继地址，再释放当前结点，最后沿保存的地址前进。只把 p 复制给 next 仍会指向同一块内存，释放后不能再访问其中的 next 字段。"
    },
    {
      "q": "用头结点 dummy 删除链表中所有值为 2 的结点。若原链表为 2 → 2 → 5，下面空位应怎样处理？",
      "code": "Node *prev = &dummy;\nwhile (prev->next != NULL) {\n    Node *cur = prev->next;\n    if (cur->value == 2) {\n        prev->next = cur->next;\n        free(cur);\n        ____\n    } else {\n        prev = cur;\n    }\n}",
      "opts": [
        "prev = prev->next;",
        "prev = cur;",
        "break;",
        "保持 prev 不动"
      ],
      "a": 3,
      "why": "删除第一个 2 后，dummy 的后继变成第二个 2。prev 停在原处，下一轮才能检查新接上的结点。只有保留当前结点时，才把 prev 移到它上面。"
    }
  ]
};
const exam=[
  {
    "id": "exam1",
    "title": "票号校验位",
    "task": {
      "title": "票号校验位",
      "desc": "把一个非负整数写成 8 位票号，不足 8 位在左边补零。从最右边起，各位数字依次乘 3、1、3、1……再求和。选取 0～9 中唯一的数字 d，使这个和加上 d 后是 10 的倍数。输出票号和校验位 d。",
      "input": "第一行是组数 t（1～100）。之后每行一个十进制整数 n（0～99999999），共 t 行。",
      "output": "每组一行，先输出 8 位票号，再输出一个短横线和一位校验位，中间没有空格。",
      "hints": [
        "票号还要原样输出。复制一份数值，从副本的个位向左逐个取数。",
        "若加权和已经是 10 的倍数，校验位应为 0。输出时用 `%08d` 补齐票号。"
      ],
      "starter": "#include <stdio.h>\n\nint main(void)\n{\n    int t, n;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d\", &n) != 1) return 0;\n        /* TODO */\n    }\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\n\nint main(void)\n{\n    int t, n, x, w, sum, d;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    while (t-- > 0) {\n        if (scanf(\"%d\", &n) != 1) return 0;\n        x = n;\n        w = 3;\n        sum = 0;\n        while (x > 0) {\n            sum += (x % 10) * w;\n            x /= 10;\n            w = 4 - w;\n        }\n        d = (10 - sum % 10) % 10;\n        printf(\"%08d-%d\\n\", n, d);\n    }\n    return 0;\n}\n",
      "explain": "以 42 为例，2 × 3 + 4 × 1 = 10，校验位为 0。用 `4 - w` 让权重在 3 和 1 间切换。省去的前导零对和没有影响。每组至多取 8 位，只需常数空间。",
      "cases": [
        [
          "3\n42\n107\n12345678\n",
          "00000042-0\n00000107-6\n12345678-4\n",
          "校验位为零、票号中间的零与完整八位"
        ],
        [
          "1\n0\n",
          "00000000-0\n",
          "输入为零"
        ],
        [
          "5\n9\n90\n900\n9000\n90000\n",
          "00000009-3\n00000090-1\n00000900-3\n00009000-1\n00090000-3\n",
          "检查起始权重和跨组重置"
        ],
        [
          "3\n99999999\n10000000\n80000001\n",
          "99999999-6\n10000000-9\n80000001-9\n",
          "取值上界与最高位"
        ],
        [
          "6\n13\n26\n39\n55\n86\n97\n",
          "00000013-0\n00000026-0\n00000039-0\n00000055-0\n00000086-4\n00000097-0\n",
          "和为整十及相邻值"
        ],
        [
          "100\n51303447\n16213641\n70634989\n23492750\n16270857\n90605810\n75544253\n72724289\n47431289\n15995429\n8585171\n37548562\n55296350\n79363475\n26013690\n19726000\n62006996\n10549782\n28412068\n46992149\n76871464\n83476529\n18245323\n75080667\n59896824\n94913173\n51858840\n17758502\n90170887\n58576930\n94721655\n55633340\n22371412\n14154759\n80446340\n16973376\n30204205\n19933278\n89027813\n46118927\n54902269\n2112498\n7132699\n49601762\n47150737\n63316669\n10446372\n95530992\n54093161\n80256909\n87045501\n44028979\n12997185\n68942278\n42771864\n30149168\n15465351\n38167004\n74379982\n9943429\n86190675\n68008195\n27157993\n62978303\n12165579\n48098279\n13053915\n30029729\n57274681\n50159793\n87591948\n83344614\n66021706\n71805748\n41456263\n81560854\n78207449\n33710737\n31818146\n80611814\n9157751\n21710700\n17514621\n52567236\n60303510\n36850484\n41567130\n79622229\n58748048\n2569327\n83331629\n98339283\n11812735\n92430366\n68380295\n23861096\n286338\n59320246\n2326394\n13017905\n",
          "51303447-9\n16213641-8\n70634989-2\n23492750-0\n16270857-8\n90605810-5\n75544253-7\n72724289-9\n47431289-0\n15995429-2\n08585171-9\n37548562-4\n55296350-1\n79363475-8\n26013690-7\n19726000-3\n62006996-8\n10549782-8\n28412068-5\n46992149-6\n76871464-5\n83476529-8\n18245323-6\n75080667-9\n59896824-9\n94913173-5\n51858840-3\n17758502-7\n90170887-6\n58576930-9\n94721655-7\n55633340-9\n22371412-8\n14154759-4\n80446340-7\n16973376-4\n30204205-0\n19933278-4\n89027813-8\n46118927-6\n54902269-3\n02112498-3\n07132699-3\n49601762-9\n47150737-4\n63316669-2\n10446372-5\n95530992-0\n54093161-1\n80256909-5\n87045501-6\n44028979-9\n12997185-4\n68942278-0\n42771864-9\n30149168-2\n15465351-0\n38167004-5\n74379982-7\n09943429-8\n86190675-6\n68008195-5\n27157993-9\n62978303-2\n12165579-0\n48098279-7\n13053915-9\n30029729-2\n57274681-8\n50159793-1\n87591948-3\n83344614-3\n66021706-0\n71805748-8\n41456263-7\n81560854-5\n78207449-7\n33710737-3\n31818146-0\n80611814-5\n09157751-1\n21710700-4\n17514621-3\n52567236-2\n60303510-2\n36850484-4\n41567130-7\n79622229-7\n58748048-6\n02569327-0\n83331629-3\n98339283-3\n11812735-4\n92430366-9\n68380295-3\n23861096-5\n00286338-2\n59320246-1\n02326394-9\n13017905-8\n",
          "连续处理 100 组"
        ]
      ]
    }
  },
  {
    "id": "exam2",
    "title": "行列轮移",
    "task": {
      "title": "行列轮移",
      "desc": "有一个 n 行 m 列的矩阵，按给定顺序执行 q 次操作。`R i k` 将第 i 行循环右移 k 格，移出右端的元素从左端补回。`C i k` 将第 i 列循环下移 k 格，移出下端的元素从上端补回。每次都在上一次操作的结果上继续，行号和列号均从 1 开始。",
      "input": "单组数据。首行是 n、m、q（1 ≤ n,m ≤ 20，0 ≤ q ≤ 100）。接着 n 行，每行 m 个整数，取值为 -99～99。最后 q 行，每行一条操作，编号 i 合法，0 ≤ k ≤ 10000。",
      "output": "按行输出最终矩阵，共 n 行，每行 m 个整数。相邻整数之间用一个空格分隔，行末不留空格。",
      "hints": [
        "读操作字符时要跳过前一行的换行符。行右移时一圈是 m 格，列下移时一圈是 n 格。",
        "先把一整行或一整列的元素放进临时数组，再写回。原下标 j 移动后的下标为 `(j + k) % 长度`。"
      ],
      "starter": "#include <stdio.h>\n\nint main(void)\n{\n    int a[20][20], n, m, q, i, j, pos, k;\n    char op;\n    if (scanf(\"%d%d%d\", &n, &m, &q) != 3) return 0;\n    for (i = 0; i < n; ++i)\n        for (j = 0; j < m; ++j)\n            scanf(\"%d\", &a[i][j]);\n    while (q-- > 0) {\n        /* TODO: 读入并执行一条操作 */\n    }\n    /* TODO: 输出 */\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\n\nint main(void)\n{\n    int a[20][20], tmp[20], n, m, q, i, j, pos, k;\n    char op;\n    if (scanf(\"%d%d%d\", &n, &m, &q) != 3) return 0;\n    for (i = 0; i < n; ++i)\n        for (j = 0; j < m; ++j)\n            scanf(\"%d\", &a[i][j]);\n    while (q-- > 0) {\n        scanf(\" %c%d%d\", &op, &pos, &k);\n        --pos;\n        if (op == 'R') {\n            for (j = 0; j < m; ++j)\n                tmp[(j + k) % m] = a[pos][j];\n            for (j = 0; j < m; ++j)\n                a[pos][j] = tmp[j];\n        } else {\n            for (i = 0; i < n; ++i)\n                tmp[(i + k) % n] = a[i][pos];\n            for (i = 0; i < n; ++i)\n                a[i][pos] = tmp[i];\n        }\n    }\n    for (i = 0; i < n; ++i) {\n        for (j = 0; j < m; ++j)\n            printf(\"%s%d\", j ? \" \" : \"\", a[i][j]);\n        putchar('\\n');\n    }\n    return 0;\n}\n",
      "explain": "样例的第一行先从 1 2 3 变成 3 1 2。此时第 2 列为 1、5，下移一格后变成 5、1。临时数组保留本次移动的结果，整行或整列算完再写回，避免提前覆盖原值。时间 O(nm + q × max(n,m))，矩阵外只需 O(max(n,m)) 空间。",
      "cases": [
        [
          "2 3 2\n1 2 3\n4 5 6\nR 1 1\nC 2 1\n",
          "3 5 2\n4 1 6\n",
          "行列操作相交"
        ],
        [
          "2 2 0\n-99 0\n8 99\n",
          "-99 0\n8 99\n",
          "没有操作"
        ],
        [
          "1 5 2\n3 4 5 6 7\nC 5 10000\nR 1 8\n",
          "5 6 7 3 4\n",
          "单行矩阵和大位移"
        ],
        [
          "4 1 2\n0\n-9\n4\n2\nR 3 13\nC 1 83\n",
          "-9\n4\n2\n0\n",
          "单列矩阵和负数"
        ],
        [
          "3 2 5\n4 2\n0 -5\n7 8\nR 3 3\nC 2 0\nC 1 5\nR 2 2\nC 1 3\n",
          "0 2\n8 -5\n4 7\n",
          "末行末列、零位移与完整绕圈"
        ],
        [
          "20 20 100\n0 -93 -99 -24 51 84 -7 -20 -98 96 31 52 72 -58 27 -79 -82 59 -27 -80\n-72 -53 -80 -75 6 -95 49 86 23 -41 75 -21 86 -45 -98 -23 10 59 -42 30\n-5 -70 51 39 -38 83 55 26 -54 39 -67 -53 19 -65 62 15 48 33 -90 14\n-15 -94 -52 46 76 5 -48 82 11 -72 -34 -54 92 91 40 59 78 -51 -78 -45\n0 -46 -93 21 73 -35 -43 70 8 32 -77 -25 83 -43 87 31 66 -3 -58 74\n-59 49 76 83 -77 -24 64 -79 81 72 -83 19 67 -80 61 53 27 -81 -64 10\n3 77 38 -62 -39 -71 -33 -8 -72 68 -95 97 70 9 -55 87 -46 -32 83 -1\n13 -56 33 -36 25 -94 -38 -81 -11 -57 68 15 81 7 88 -73 20 -74 48 -96\n-47 28 -56 13 31 13 16 -57 55 -29 1 -10 -57 -38 43 -67 -19 -37 35 -45\n94 -32 64 -4 -48 -48 -53 -66 81 4 78 41 95 -42 -69 94 -57 -20 74 -12\n68 -73 70 19 98 19 -47 78 -63 -24 -94 11 51 -73 -91 -56 65 -24 -82 -24\n-82 -30 21 -45 -98 77 -99 -51 -64 -99 69 92 34 -98 -11 76 -90 86 -31 -13\n-74 46 -36 -68 -6 -52 47 2 5 72 -96 85 15 85 51 55 31 -45 -91 -64\n75 -88 -23 28 -75 98 40 -27 -13 84 4 -14 -58 73 49 -62 -25 31 6 -11\n-44 79 -13 -94 25 90 19 -36 14 -62 31 -90 19 -31 75 -6 -31 16 81 3\n-9 25 -58 83 -98 90 76 -84 48 -49 -8 -27 72 5 80 -70 -79 37 8 -59\n50 99 14 53 14 97 2 -47 48 23 -45 55 -66 85 -65 -77 25 -31 -17 -51\n98 -31 34 81 -74 -10 74 27 -93 -75 99 -39 35 16 79 41 -17 65 -85 70\n-13 -14 -33 -51 -21 -35 -79 61 -44 16 -79 -16 -97 -16 -52 -21 -70 67 -10 97\n71 59 37 93 88 21 -45 -24 -24 -72 -98 -59 10 -43 93 -3 60 40 23 -79\nR 1 5901\nR 13 8103\nC 11 2137\nR 19 2377\nC 2 1896\nC 16 4857\nR 7 9848\nR 1 9131\nC 15 638\nC 13 1205\nC 20 881\nR 5 9465\nC 10 526\nR 7 7819\nC 5 513\nC 3 2957\nC 11 193\nR 13 5181\nC 14 8619\nC 19 8130\nR 7 2896\nR 7 9747\nC 14 7630\nC 9 5168\nC 11 8401\nC 10 6415\nC 16 3434\nC 20 6391\nR 7 5968\nC 12 7788\nR 1 214\nR 18 5316\nC 19 2072\nC 11 9819\nR 10 7674\nR 3 9139\nC 20 7742\nC 1 3451\nR 19 7146\nR 15 5958\nR 14 2525\nR 14 2195\nC 11 5365\nC 4 1823\nC 20 7562\nR 8 4815\nC 20 5183\nR 2 7400\nR 14 5774\nR 7 2799\nC 20 5645\nR 2 7416\nC 1 3994\nR 8 3397\nR 10 2153\nC 3 7140\nR 6 8262\nR 16 5102\nC 4 4985\nC 4 5327\nR 13 6084\nC 10 355\nR 12 2633\nR 16 7318\nC 6 5673\nC 9 3684\nR 12 3202\nR 7 6790\nR 8 1677\nR 8 8947\nC 6 5609\nC 5 2432\nC 11 9125\nC 13 2950\nR 16 8168\nC 5 5097\nC 13 3215\nR 10 8076\nC 7 2168\nR 8 3536\nC 1 9044\nC 5 1599\nC 9 7760\nR 13 1729\nR 9 5096\nC 13 9191\nC 12 9713\nR 9 3281\nC 12 4407\nC 17 8057\nC 2 5519\nR 13 6889\nC 18 7013\nC 5 3363\nR 8 1621\nR 17 9480\nR 20 5289\nR 9 4446\nC 17 7442\nC 9 1510\n",
          "-82 -95 -6 83 -20 3 99 -98 -17 -79 96 84 75 -45 -98 -34 68 40 -14 -51\n-13 76 49 31 -74 21 -57 -14 -65 69 -16 -56 98 59 23 -48 -24 71 -3 -13\n75 -56 39 -36 -49 -67 83 14 -69 -74 -73 35 46 87 76 48 78 -11 -24 -33\n-44 66 94 13 -99 -1 6 82 -88 -57 -27 -27 -58 -31 61 15 -25 -24 -42 -79\n16 30 33 -29 -79 55 2 -93 -54 -64 95 55 92 5 32 -62 88 -13 -90 -21\n-94 -55 59 47 19 5 -95 -24 31 4 -83 73 81 -39 -46 85 3 -23 27 -81\n-45 -48 64 -46 -38 0 13 -43 -74 14 40 86 67 -45 -8 19 -33 19 -41 -24\n-81 -51 64 -45 59 76 -36 -35 80 73 88 -64 55 86 -30 70 -42 65 -20 -38\n-37 10 25 -62 -91 21 28 -70 -77 72 81 48 15 -77 -80 -21 -93 41 -58 21\n-78 79 70 94 19 9 93 14 -59 -73 -66 23 -31 -98 -21 83 -58 -31 -10 90\n-52 -99 -23 83 -32 13 26 78 55 -84 -93 -53 -65 -45 85 -3 -43 -53 35 97\n-8 48 -51 11 -57 31 -48 74 72 49 -72 -90 51 74 -9 38 27 11 53 61\n25 34 -98 19 -13 27 -82 -38 -80 -68 -27 -99 99 -43 5 91 14 40 34 85\n-62 -94 81 86 83 -39 46 8 -64 -79 4 31 -17 59 77 -31 51 52 72 -12\n-59 43 6 93 -79 -45 72 84 62 -97 -4 -80 16 -24 -31 16 -96 49 -15 -5\n77 0 79 31 28 37 -90 25 -66 -72 -35 -91 19 -16 76 -71 25 -7 70 15\n-70 -10 37 -75 -56 -52 16 -47 -96 81 20 -10 -82 -45 67 53 98 -51 81 31\n-47 68 74 -32 -75 90 51 41 -77 2 -36 87 10 65 48 68 1 10 8 -11\n-53 -94 97 7 -24 97 -47 -70 -72 39 -25 -44 50 75 -63 -75 60 -6 -58 98\n92 -19 -73 -98 -67 33 78 -85 70 -94 -79 51 -59 -98 23 -54 -52 -11 -72 -57\n",
          "最大矩阵连续操作 100 次"
        ]
      ]
    }
  },
  {
    "id": "exam3",
    "title": "原地删除指定单词",
    "task": {
      "title": "原地删除指定单词",
      "desc": "只补 `int erase(char *s, const char *key)`。单词是由连续英文字母组成的最长片段。删除 s 中所有与 key 完全相同的单词，区分大小写，返回删除的单词数。保留的单词顺序不变，彼此只留一个空格，首尾不留空格。没有单词时把 s 改成空串。要求用指针原地处理，不另建字符数组，不使用字符串库函数。",
      "input": "第一行是组数 t（1～20）。每组两行，第一行是仅含英文字母的 key（1～20 个字母），第二行是仅含英文字母和普通空格的文本 s（0～200 个字符，可能为空行）。主函数已去掉行末换行符。",
      "output": "主函数每组输出一行，格式为删除数、竖线、处理后的 s。竖线两边不补空格，结果为空串时仍输出竖线。",
      "hints": [
        "先跳过空格，再找到一个单词的起点和终点。只有单词和 key 同时比较到末尾时才算匹配。",
        "设置读、写两个指针。要保留单词且前面已写过单词时，先补一个空格。最后别忘了写字符串结束符。"
      ],
      "starter": "int erase(char *s, const char *key)\n{\n    /* TODO */\n    return 0;\n}\n",
      "prefix": "#include <stdio.h>\n#include <string.h>\n\nint erase(char *s, const char *key);\n\nint main(void)\n{\n    char s[204], key[24];\n    int t, count;\n    if (scanf(\"%d\", &t) != 1) return 0;\n    if (!fgets(s, sizeof s, stdin)) return 0;\n    while (t-- > 0) {\n        if (!fgets(key, sizeof key, stdin)) return 0;\n        if (!fgets(s, sizeof s, stdin)) return 0;\n        key[strcspn(key, \"\\r\\n\")] = '\\0';\n        s[strcspn(s, \"\\r\\n\")] = '\\0';\n        count = erase(s, key);\n        printf(\"%d|%s\\n\", count, s);\n    }\n    return 0;\n}\n\n",
      "solution": "int erase(char *s, const char *key)\n{\n    char *r = s, *w = s, *start, *p;\n    const char *k;\n    int removed = 0;\n    while (*r) {\n        while (*r == ' ') ++r;\n        if (!*r) break;\n        start = r;\n        while (*r && *r != ' ') ++r;\n        p = start;\n        k = key;\n        while (p < r && *k && *p == *k) {\n            ++p;\n            ++k;\n        }\n        if (p == r && !*k) {\n            ++removed;\n        } else {\n            if (w != s) *w++ = ' ';\n            while (start < r) *w++ = *start++;\n        }\n    }\n    *w = '\\0';\n    return removed;\n}\n",
      "explain": "读指针 r 停在单词后的分隔符或结束符上，当前单词的范围是 `[start, r)`。若只比完 key 就删除，目标 go 会误删 goal。保留分支只会压缩原有空格，写指针不会越过未读内容。时间 O(文本长度)，额外空间 O(1)。本地用例核对结果，指针和库函数限制需自己检查。",
      "cases": [
        [
          "3\ngo\ngo  goal Go go home\nthe\nthe the\nA\none   two\n",
          "2|goal Go home\n2|\n0|one two\n",
          "完整匹配、全部删除与未命中"
        ],
        [
          "3\na\n\nkey\n      \na\n  a   a    \n",
          "0|\n0|\n2|\n",
          "空行、全空格和连续删除"
        ],
        [
          "2\nab\na aba Ab AB ab bab ab\na\naa A a aA\n",
          "2|a aba Ab AB bab\n1|aa A aA\n",
          "目标词互为前缀和大小写差异"
        ],
        [
          "2\nin\n  in  park in in here   in   \nup\nup down up\n",
          "4|park here\n2|down\n",
          "开头、末尾与中间连续删除"
        ],
        [
          "2\nabcdefghijklmnopqrst\nabcdefghijklmnopqrst xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\nx\nx x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x \n",
          "1|xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\n100|\n",
          "最长目标、200 字符文本与 100 次删除"
        ],
        [
          "20\ncat\ncat  cater bat Cat cat  \ncat\ncat  cater bat Cat cat  a \ncat\ncat  cater bat Cat cat  a a \ncat\ncat  cater bat Cat cat  a a a \ncat\ncat  cater bat Cat cat  a a a a \ncat\ncat  cater bat Cat cat  a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a a a a a a \ncat\ncat  cater bat Cat cat  a a a a a a a a a a a a a a a a a a a \n",
          "2|cater bat Cat\n2|cater bat Cat a\n2|cater bat Cat a a\n2|cater bat Cat a a a\n2|cater bat Cat a a a a\n2|cater bat Cat a a a a a\n2|cater bat Cat a a a a a a\n2|cater bat Cat a a a a a a a\n2|cater bat Cat a a a a a a a a\n2|cater bat Cat a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a a a a a a\n2|cater bat Cat a a a a a a a a a a a a a a a a a a a\n",
          "连续 20 组，检查每次是否重置"
        ]
      ]
    }
  },
  {
    "id": "exam4",
    "title": "闯关赛榜单",
    "task": {
      "title": "闯关赛榜单",
      "desc": "四关比赛允许重复挑战。同一选手同一关只取最高分，最高分出现多次时取其中最短用时，完全相同的记录只计一次。把各关入选记录的分数和用时分别相加，得到总分和总用时。关数为该选手有记录的不同关卡数。请用结构体统计并输出榜单。",
      "input": "单组数据。第一行是记录数 n（1～200）。每条记录占一行，依次给出选手编号、关卡（A～D）、分数（整数 1～100）、用时（整数 1～999 秒），用空格分隔。编号由 1～8 个大写英文字母或数字组成，前导零有效。",
      "output": "每位选手一行，依次输出编号、总分、关数、总用时，用单个空格分隔。先按总分降序，同分按关数降序，再按总用时升序，仍相同则按编号的 ASCII 字典序升序。",
      "hints": [
        "给每位选手留四个位置，每关把分数和对应的用时一起保存。想想低分但更快的记录该怎么处理。",
        "先读完再汇总。排序时在第一个不同的字段处分出先后，编号保留为字符串，用 strcmp 比较。"
      ],
      "starter": "#include <stdio.h>\n#include <string.h>\n\n/* TODO: 声明选手结构体 */\n\nint main(void)\n{\n    int n, i, score, seconds;\n    char id[9], level;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; ++i) {\n        scanf(\"%8s %c%d%d\", id, &level, &score, &seconds);\n        /* TODO: 处理本条记录 */\n    }\n    /* TODO: 汇总、排序、输出 */\n    return 0;\n}\n",
      "prefix": "",
      "solution": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    char id[9];\n    int score[4], sec[4];\n    int total, count, time;\n} Player;\n\nint before(const Player *a, const Player *b)\n{\n    if (a->total != b->total) return a->total > b->total;\n    if (a->count != b->count) return a->count > b->count;\n    if (a->time != b->time) return a->time < b->time;\n    return strcmp(a->id, b->id) < 0;\n}\n\nint main(void)\n{\n    static Player a[200];\n    Player tmp;\n    int n, m = 0, i, j, k, score, seconds;\n    char id[9], level;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; ++i) {\n        scanf(\"%8s %c%d%d\", id, &level, &score, &seconds);\n        for (j = 0; j < m; ++j)\n            if (strcmp(a[j].id, id) == 0) break;\n        if (j == m) {\n            strcpy(a[j].id, id);\n            ++m;\n        }\n        k = level - 'A';\n        if (score > a[j].score[k] ||\n            (score == a[j].score[k] && seconds < a[j].sec[k])) {\n            a[j].score[k] = score;\n            a[j].sec[k] = seconds;\n        }\n    }\n    for (i = 0; i < m; ++i) {\n        for (k = 0; k < 4; ++k) {\n            if (a[i].score[k] == 0) continue;\n            a[i].total += a[i].score[k];\n            a[i].time += a[i].sec[k];\n            ++a[i].count;\n        }\n    }\n    for (i = 1; i < m; ++i) {\n        tmp = a[i];\n        j = i;\n        while (j > 0 && before(&tmp, &a[j-1])) {\n            a[j] = a[j-1];\n            --j;\n        }\n        a[j] = tmp;\n    }\n    for (i = 0; i < m; ++i)\n        printf(\"%s %d %d %d\\n\", a[i].id, a[i].total,\n               a[i].count, a[i].time);\n    return 0;\n}\n",
      "explain": "分数至少为 1，静态数组初值 0 正好表示未挑战。样例里 Q1 的 A 关先得 40 分，再得 60 分，最高分两次用时为 20 秒和 12 秒，最终只计 60 分和 12 秒。读完再计算总分，就不必撤销旧记录的贡献。每次按编号查找选手，最后用插入排序移动整条结构体。时间 O(n²)，空间 O(n)。本地用例只核对输出，需自行确认使用了结构体。",
      "cases": [
        [
          "8\nQ1 A 40 5\nA2 A 50 10\nQ1 A 60 20\nJ3 D 100 1\nA2 B 50 15\nQ1 C 40 8\nQ1 A 60 12\nA2 B 50 15\n",
          "Q1 100 2 20\nA2 100 2 25\nJ3 100 1 1\n",
          "同关更新、完全重复与同分排序"
        ],
        [
          "1\n00000001 D 1 999\n",
          "00000001 1 1 999\n",
          "单条记录与八位编号"
        ],
        [
          "15\nX D 90 999\nX D 1 1\nX D 91 50\nX D 91 200\nX D 91 10\nX D 90 999\nX D 1 1\nX D 91 50\nX D 91 200\nX D 91 10\nX D 90 999\nX D 1 1\nX D 91 50\nX D 91 200\nX D 91 10\n",
          "X 91 1 10\n",
          "更低分但更快、同分择短与重复数据"
        ],
        [
          "9\nX2 A 100 7\n02 A 100 7\n2 A 100 7\nX10 A 100 7\nX A 100 7\n002 A 100 7\nZ A 100 7\nA A 100 7\n01 A 100 7\n",
          "002 100 1 7\n01 100 1 7\n02 100 1 7\n2 100 1 7\nA 100 1 7\nX 100 1 7\nX10 100 1 7\nX2 100 1 7\nZ 100 1 7\n",
          "全同分同用时，按字典序排，保留前导零"
        ],
        [
          "10\nB D 99 1\nA D 100 999\nC C 50 25\nD A 40 5\nC D 50 5\nD B 60 20\nT A 100 999\nT B 100 999\nT C 100 999\nT D 100 999\n",
          "T 400 4 3996\nD 100 2 25\nC 100 2 30\nA 100 1 999\nB 99 1 1\n",
          "全部排序条件与四关总分上限"
        ],
        [
          "200\nP200 C 1 948\nP199 C 80 439\nP198 A 78 656\nP197 B 54 374\nP196 A 89 997\nP195 C 43 286\nP194 B 82 117\nP193 B 69 811\nP192 A 4 133\nP191 C 35 909\nP190 A 55 25\nP189 C 64 706\nP188 B 81 324\nP187 A 38 903\nP186 B 29 244\nP185 A 54 890\nP184 C 98 37\nP183 D 68 471\nP182 A 74 984\nP181 D 83 819\nP180 C 41 393\nP179 B 22 898\nP178 D 32 900\nP177 A 53 78\nP176 D 99 910\nP175 C 5 725\nP174 B 84 199\nP173 A 59 959\nP172 D 5 772\nP171 A 70 418\nP170 A 41 940\nP169 B 63 31\nP168 C 74 126\nP167 B 17 792\nP166 C 65 285\nP165 C 60 14\nP164 A 62 854\nP163 C 31 1\nP162 A 27 810\nP161 D 96 385\nP160 C 71 193\nP159 B 25 266\nP158 A 58 855\nP157 C 85 40\nP156 A 88 891\nP155 C 19 182\nP154 A 59 903\nP153 D 77 129\nP152 C 99 830\nP151 D 29 597\nP150 C 18 489\nP149 B 25 589\nP148 C 8 613\nP147 D 16 686\nP146 C 42 215\nP145 D 8 467\nP144 B 67 159\nP143 A 54 329\nP142 D 74 927\nP141 D 33 679\nP140 B 82 391\nP139 D 70 240\nP138 D 34 334\nP137 C 76 372\nP136 B 30 966\nP135 D 15 174\nP134 C 39 534\nP133 D 17 132\nP132 B 92 397\nP131 A 99 810\nP130 C 13 526\nP129 D 80 518\nP128 B 11 552\nP127 C 44 581\nP126 D 1 801\nP125 A 4 42\nP124 C 68 378\nP123 B 61 41\nP122 D 62 978\nP121 A 81 51\nP120 B 5 809\nP119 A 72 299\nP118 B 70 571\nP117 A 80 686\nP116 D 49 761\nP115 C 45 357\nP114 B 58 218\nP113 B 33 198\nP112 C 26 475\nP111 B 32 396\nP110 A 35 358\nP109 A 13 154\nP108 A 2 297\nP107 A 32 829\nP106 C 50 478\nP105 A 51 242\nP104 B 20 541\nP103 C 55 65\nP102 C 9 559\nP101 A 44 236\nP100 D 67 196\nP099 B 82 151\nP098 A 10 884\nP097 B 40 945\nP096 B 99 194\nP095 A 92 919\nP094 B 82 588\nP093 C 25 412\nP092 D 45 928\nP091 D 81 955\nP090 D 33 154\nP089 C 44 445\nP088 D 18 27\nP087 A 39 594\nP086 B 84 658\nP085 C 8 784\nP084 D 53 322\nP083 D 100 189\nP082 C 56 8\nP081 D 59 531\nP080 A 59 955\nP079 C 33 306\nP078 D 23 671\nP077 D 4 288\nP076 C 40 775\nP075 D 2 510\nP074 A 99 169\nP073 C 19 242\nP072 A 100 824\nP071 A 57 969\nP070 B 76 54\nP069 B 22 642\nP068 A 33 823\nP067 B 6 960\nP066 D 87 17\nP065 D 59 599\nP064 B 81 419\nP063 A 78 68\nP062 C 78 442\nP061 A 9 288\nP060 D 47 654\nP059 D 77 699\nP058 A 27 275\nP057 C 39 965\nP056 D 77 265\nP055 C 69 694\nP054 D 20 369\nP053 A 44 445\nP052 D 68 864\nP051 A 60 3\nP050 D 80 239\nP049 D 60 848\nP048 A 3 145\nP047 C 15 938\nP046 B 93 364\nP045 C 50 684\nP044 A 20 731\nP043 B 15 653\nP042 A 46 721\nP041 C 10 322\nP040 A 30 145\nP039 C 3 573\nP038 A 99 596\nP037 D 81 87\nP036 B 9 61\nP035 B 14 242\nP034 C 88 864\nP033 D 26 422\nP032 A 23 940\nP031 C 96 526\nP030 D 33 203\nP029 D 61 195\nP028 B 54 664\nP027 A 46 711\nP026 D 77 273\nP025 A 22 636\nP024 C 37 927\nP023 A 18 132\nP022 B 37 285\nP021 C 73 937\nP020 C 93 535\nP019 D 57 720\nP018 B 94 449\nP017 B 79 906\nP016 D 54 596\nP015 D 1 346\nP014 B 78 634\nP013 B 86 827\nP012 D 32 703\nP011 B 84 582\nP010 D 22 625\nP009 A 22 489\nP008 B 16 559\nP007 D 10 656\nP006 D 72 131\nP005 A 1 664\nP004 B 49 420\nP003 A 72 737\nP002 C 56 167\nP001 C 78 911\n",
          "P083 100 1 189\nP072 100 1 824\nP074 99 1 169\nP096 99 1 194\nP038 99 1 596\nP131 99 1 810\nP152 99 1 830\nP176 99 1 910\nP184 98 1 37\nP161 96 1 385\nP031 96 1 526\nP018 94 1 449\nP046 93 1 364\nP020 93 1 535\nP132 92 1 397\nP095 92 1 919\nP196 89 1 997\nP034 88 1 864\nP156 88 1 891\nP066 87 1 17\nP013 86 1 827\nP157 85 1 40\nP174 84 1 199\nP011 84 1 582\nP086 84 1 658\nP181 83 1 819\nP194 82 1 117\nP099 82 1 151\nP140 82 1 391\nP094 82 1 588\nP121 81 1 51\nP037 81 1 87\nP188 81 1 324\nP064 81 1 419\nP091 81 1 955\nP050 80 1 239\nP199 80 1 439\nP129 80 1 518\nP117 80 1 686\nP017 79 1 906\nP063 78 1 68\nP062 78 1 442\nP014 78 1 634\nP198 78 1 656\nP001 78 1 911\nP153 77 1 129\nP056 77 1 265\nP026 77 1 273\nP059 77 1 699\nP070 76 1 54\nP137 76 1 372\nP168 74 1 126\nP142 74 1 927\nP182 74 1 984\nP021 73 1 937\nP006 72 1 131\nP119 72 1 299\nP003 72 1 737\nP160 71 1 193\nP139 70 1 240\nP171 70 1 418\nP118 70 1 571\nP055 69 1 694\nP193 69 1 811\nP124 68 1 378\nP183 68 1 471\nP052 68 1 864\nP144 67 1 159\nP100 67 1 196\nP166 65 1 285\nP189 64 1 706\nP169 63 1 31\nP164 62 1 854\nP122 62 1 978\nP123 61 1 41\nP029 61 1 195\nP051 60 1 3\nP165 60 1 14\nP049 60 1 848\nP081 59 1 531\nP065 59 1 599\nP154 59 1 903\nP080 59 1 955\nP173 59 1 959\nP114 58 1 218\nP158 58 1 855\nP019 57 1 720\nP071 57 1 969\nP082 56 1 8\nP002 56 1 167\nP190 55 1 25\nP103 55 1 65\nP143 54 1 329\nP197 54 1 374\nP016 54 1 596\nP028 54 1 664\nP185 54 1 890\nP177 53 1 78\nP084 53 1 322\nP105 51 1 242\nP106 50 1 478\nP045 50 1 684\nP004 49 1 420\nP116 49 1 761\nP060 47 1 654\nP027 46 1 711\nP042 46 1 721\nP115 45 1 357\nP092 45 1 928\nP101 44 1 236\nP053 44 1 445\nP089 44 1 445\nP127 44 1 581\nP195 43 1 286\nP146 42 1 215\nP180 41 1 393\nP170 41 1 940\nP076 40 1 775\nP097 40 1 945\nP134 39 1 534\nP087 39 1 594\nP057 39 1 965\nP187 38 1 903\nP022 37 1 285\nP024 37 1 927\nP110 35 1 358\nP191 35 1 909\nP138 34 1 334\nP090 33 1 154\nP113 33 1 198\nP030 33 1 203\nP079 33 1 306\nP141 33 1 679\nP068 33 1 823\nP111 32 1 396\nP012 32 1 703\nP107 32 1 829\nP178 32 1 900\nP163 31 1 1\nP040 30 1 145\nP136 30 1 966\nP186 29 1 244\nP151 29 1 597\nP058 27 1 275\nP162 27 1 810\nP033 26 1 422\nP112 26 1 475\nP159 25 1 266\nP093 25 1 412\nP149 25 1 589\nP078 23 1 671\nP032 23 1 940\nP009 22 1 489\nP010 22 1 625\nP025 22 1 636\nP069 22 1 642\nP179 22 1 898\nP054 20 1 369\nP104 20 1 541\nP044 20 1 731\nP155 19 1 182\nP073 19 1 242\nP088 18 1 27\nP023 18 1 132\nP150 18 1 489\nP133 17 1 132\nP167 17 1 792\nP008 16 1 559\nP147 16 1 686\nP135 15 1 174\nP043 15 1 653\nP047 15 1 938\nP035 14 1 242\nP109 13 1 154\nP130 13 1 526\nP128 11 1 552\nP041 10 1 322\nP007 10 1 656\nP098 10 1 884\nP036 9 1 61\nP061 9 1 288\nP102 9 1 559\nP145 8 1 467\nP148 8 1 613\nP085 8 1 784\nP067 6 1 960\nP175 5 1 725\nP172 5 1 772\nP120 5 1 809\nP125 4 1 42\nP192 4 1 133\nP077 4 1 288\nP048 3 1 145\nP039 3 1 573\nP108 2 1 297\nP075 2 1 510\nP015 1 1 346\nP005 1 1 664\nP126 1 1 801\nP200 1 1 948\n",
          "200 位不同选手"
        ],
        [
          "200\nP9 B 45 805\nP6 A 94 456\nP0 D 42 940\nP6 D 71 289\nP7 D 28 990\nP13 C 16 137\nP2 D 9 435\nP13 C 87 482\nP7 D 87 19\nP2 C 15 928\nP10 B 4 265\nP8 A 1 395\nP12 D 81 631\nP11 B 61 184\nP2 A 49 558\nP2 A 89 886\nP7 C 79 800\nP1 A 55 742\nP9 D 55 215\nP7 B 37 878\nP12 B 75 408\nP2 A 30 338\nP6 C 46 717\nP2 D 64 391\nP4 C 68 226\nP3 D 34 662\nP9 C 64 180\nP5 D 83 798\nP7 C 16 81\nP11 C 56 674\nP9 C 5 216\nP5 A 87 494\nP9 B 38 364\nP4 C 83 564\nP2 B 15 970\nP7 B 47 295\nP9 D 35 381\nP13 C 59 828\nP5 A 87 944\nP10 C 66 331\nP7 D 36 262\nP4 A 68 509\nP10 D 38 406\nP6 C 35 30\nP2 B 30 942\nP10 B 2 701\nP1 B 25 877\nP10 B 85 348\nP7 D 47 849\nP8 C 94 617\nP5 C 8 211\nP1 D 44 447\nP0 D 84 838\nP9 B 74 913\nP6 A 94 993\nP4 C 68 5\nP9 B 22 23\nP7 B 37 341\nP0 B 2 832\nP13 C 19 987\nP11 D 1 230\nP4 B 56 735\nP9 D 15 129\nP11 B 42 963\nP13 D 25 472\nP9 A 69 297\nP8 C 72 233\nP8 C 61 4\nP8 B 45 261\nP4 A 42 666\nP9 D 81 934\nP12 B 54 599\nP7 A 70 504\nP2 D 46 956\nP5 B 63 277\nP2 C 40 175\nP10 D 71 610\nP9 C 43 330\nP2 C 100 215\nP11 C 33 304\nP8 D 17 496\nP5 A 96 906\nP10 B 63 203\nP8 B 69 613\nP12 B 31 692\nP6 D 80 275\nP8 C 92 236\nP8 B 29 469\nP12 D 75 919\nP10 A 7 780\nP1 C 55 817\nP4 C 30 332\nP5 C 71 230\nP7 A 57 780\nP10 D 27 589\nP0 A 37 225\nP6 C 66 451\nP10 B 60 683\nP13 A 8 940\nP6 B 62 768\nP4 A 92 231\nP3 C 59 502\nP9 C 7 820\nP13 D 93 189\nP10 D 70 966\nP8 C 78 191\nP3 A 96 752\nP3 C 48 334\nP0 B 37 495\nP8 C 24 748\nP2 A 95 67\nP10 A 10 815\nP5 A 50 243\nP12 A 29 927\nP5 B 94 662\nP8 B 72 593\nP5 C 6 741\nP9 C 76 744\nP8 B 64 296\nP13 B 59 894\nP12 D 89 934\nP2 C 66 400\nP5 D 62 885\nP8 B 66 827\nP4 C 88 736\nP1 A 39 718\nP0 D 90 400\nP10 D 41 592\nP4 D 85 744\nP13 D 23 298\nP3 A 80 254\nP1 B 20 464\nP3 A 41 360\nP3 C 88 528\nP8 B 72 2\nP1 B 85 269\nP1 A 26 926\nP8 B 51 510\nP5 D 11 46\nP9 C 26 707\nP3 B 82 477\nP11 B 89 301\nP13 C 63 801\nP10 C 68 742\nP2 A 78 823\nP2 D 88 486\nP2 B 80 508\nP6 B 91 984\nP1 D 75 258\nP7 C 76 983\nP10 A 16 371\nP9 D 82 678\nP8 B 54 656\nP11 D 63 688\nP7 C 33 406\nP7 D 65 962\nP11 B 74 326\nP12 C 70 674\nP4 B 87 593\nP13 A 22 941\nP8 C 3 17\nP7 C 66 208\nP4 D 88 671\nP1 A 99 315\nP12 C 94 490\nP2 D 39 143\nP13 B 37 866\nP5 A 92 697\nP4 B 53 979\nP12 A 23 495\nP11 A 52 118\nP8 D 29 430\nP8 B 22 673\nP4 C 6 757\nP13 C 31 777\nP6 B 98 692\nP13 B 81 804\nP8 B 24 398\nP12 A 44 982\nP8 C 60 715\nP7 A 80 116\nP3 C 70 3\nP9 D 17 866\nP1 D 60 81\nP1 C 10 366\nP11 A 26 463\nP13 A 10 39\nP5 B 14 733\nP8 D 92 925\nP5 B 9 445\nP12 A 68 967\nP5 A 18 83\nP8 D 95 877\nP13 C 23 243\nP0 D 4 87\nP6 B 94 593\nP4 C 73 794\nP8 C 24 783\nP1 D 85 247\nP13 A 32 337\n",
          "P2 363 4 1276\nP4 355 4 2231\nP5 344 4 2596\nP6 338 4 1874\nP12 326 4 2799\nP1 324 4 1648\nP9 301 4 2632\nP3 300 4 2419\nP7 293 4 1230\nP13 293 4 1812\nP8 262 4 1891\nP11 260 4 1781\nP10 240 4 2071\nP0 164 3 1120\n",
          "200 条交错记录重复挑战"
        ]
      ]
    }
  }
];
const cheat=[
  {
    "title": "读入与结束条件",
    "rows": [
      [
        "变量要匹配",
        "声明为 `int i; float f; double d;` 时，用 `scanf(\"%d%f%lf\", &i, &f, &d)`。"
      ],
      [
        "已知组数",
        "在 main 中先 `if (scanf(\"%d\", &t) != 1) return 0;`，再 `while (t-- > 0) { /* 每组重新初始化 */ }`。"
      ],
      [
        "读到文件末尾",
        "`while (scanf(\"%d%d\", &a, &b) == 2) { ... }`。判断实际读到的项数，缺一项就停。"
      ],
      [
        "单个字符",
        "`scanf(\" %c\", &ch)` 会先跳过空白。空格也算数据时，用 `%c` 或 `getchar()`。"
      ],
      [
        "切到下一行",
        "要丢弃本行余下内容时，用 `int c;` 和 `while ((c = getchar()) != '\\n' && c != EOF) {}`。"
      ]
    ]
  },
  {
    "title": "输出格式与数值计算",
    "rows": [
      [
        "保留两位",
        "`printf(\"%.2f\\n\", (double)sum / n);` 先转型再除，确保 `n != 0`。"
      ],
      [
        "补零与百分号",
        "`printf(\"%04d %d%%\", 7, 80);` 输出 `0007 80%`。宽度是最小值，超宽也会完整打印。"
      ],
      [
        "行末无空格",
        "`for (i = 0; i < n; ++i) printf(\"%s%d\", i ? \" \" : \"\", a[i]);`\n`putchar('\\n');`"
      ],
      [
        "防止中间溢出",
        "用 C99 的 `long long p = 1LL * a * b;` 提前扩大运算范围，输出用 `%lld`。仍须确认乘积放得下。"
      ],
      [
        "负整数除法",
        "C99 起 `-7 / 3` 得 `-2`，`-7 % 3` 得 `-1`。若 `m > 0`，用 `r = x % m; if (r < 0) r += m;` 取得非负余数。"
      ]
    ]
  },
  {
    "title": "表达式与读程序题",
    "rows": [
      [
        "常见优先级",
        "由高到低看 `* / %`、`+ -`、移位、大小比较、相等比较、按位 `& ^ |`、`&&`、`||`、`?:`、赋值。拿不准就加括号。"
      ],
      [
        "区间与短路",
        "区间写 `0 <= i && i < n`。检查后再访问，如 `i < n && a[i] == x`，这里假定 i 非负。"
      ],
      [
        "检查某一位",
        "`(x & (1u << k)) != 0` 判断从右第 k 位，最低位编号为 0。用 unsigned，k 必须在该类型位宽以内。"
      ],
      [
        "自增与求值",
        "`j = i++;` 先取旧值，`j = ++i;` 取新值。`printf(\"%d%d\", i++, i);` 行为未定义，无标准答案。"
      ],
      [
        "宏只做替换",
        "`#define SQ(x) ((x) * (x))` 要给参数及整体加括号。`SQ(i++)` 会重复修改 i，别传有副作用的表达式。"
      ]
    ]
  },
  {
    "title": "字符数组与常用库函数",
    "rows": [
      [
        "一个单词",
        "`char s[81]; scanf(\"%80s\", s);` 最多读入 80 个非空白字节，留一格给 `'\\0'`。超长部分留在输入流里。"
      ],
      [
        "一整行",
        "`if (fgets(s, sizeof s, stdin)) s[strcspn(s, \"\\r\\n\")] = '\\0';`\n这里 s 是数组，行超出容量时需继续读。"
      ],
      [
        "长度与容量",
        "`char s[10] = \"abc\";` 则 `strlen(s) == 3`，`sizeof s == 10`。前者读到终止符，后者取数组字节数。"
      ],
      [
        "比较与查找",
        "`strcmp(a, b) == 0` 表示内容相同。按字典序比较只看返回值的正负。`strstr(s, sub)` 找首个子串，找不到返回 NULL。"
      ],
      [
        "复制与拼接",
        "`strcpy(dst, src);` 连终止符一起复制。`strcat(dst, tail);` 接到有效串末尾。源和目标不能重叠，先确认容量。"
      ],
      [
        "字符分类",
        "字符串函数用 `<string.h>`。判断数字用 `<ctype.h>` 的 `isdigit((unsigned char)s[i])`，非零即为真。"
      ]
    ]
  },
  {
    "title": "数组与矩阵下标",
    "rows": [
      [
        "长度与清零",
        "本地数组用 `sizeof a / sizeof a[0]` 求元素数。`int cnt[26] = {0};` 全清零，`{1}` 只把首项设为 1。"
      ],
      [
        "原地筛选",
        "`k = 0; for (i = 0; i < n; ++i) if (a[i] != x) a[k++] = a[i];`\n保留顺序，新长度是 k。"
      ],
      [
        "区间和",
        "`p[0] = 0; for (i = 0; i < n; ++i) p[i+1] = p[i] + a[i];`\n闭区间 [l,r] 求和用 `p[r+1] - p[l]`。p 要有 n+1 格，类型足够大。"
      ],
      [
        "二维传参",
        "`void f(int a[][20], int rows)` 接收每行恰有 20 个 int 的二维数组。列数决定跨一行的距离。"
      ],
      [
        "旋转与转置",
        "原矩阵 r 行 c 列，下标从 0 起。转置写 `b[j][i] = a[i][j];`，左转写 `b[c-1-j][i] = a[i][j];`。结果都是 c 行 r 列。"
      ],
      [
        "两条对角线",
        "n 阶方阵满足 `i == j || i + j == n - 1` 就累加一次。奇数阶的中心格不会重复。"
      ]
    ]
  },
  {
    "title": "函数、作用域与递归",
    "rows": [
      [
        "先声明再调用",
        "`int gcd(int a, int b);` 是原型，定义时把分号换成函数体。无参数函数写 `int f(void)`。"
      ],
      [
        "交换两个值",
        "`void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }`\n调用 `swap(&x, &y);`。"
      ],
      [
        "同名与寿命",
        "块内同名变量会遮住外层变量。普通局部变量离开作用域后失效，别返回局部数组首地址。"
      ],
      [
        "静态局部量",
        "`int hit(void) { static int k; return ++k; }` 连续调用依次得 1、2、3。静态量默认清零，普通局部 int 需先赋值。"
      ],
      [
        "递归求公约数",
        "非负整数可写 `int gcd(int a, int b) { return b ? gcd(b, a % b) : a; }`。b 为 0 时直接返回 a。"
      ],
      [
        "判断输出顺序",
        "先写停止条件。`f(n-1)` 之前的语句按调用顺序执行，之后的语句按返回顺序执行。每层的普通局部变量各自独立。"
      ]
    ]
  },
  {
    "title": "指针、堆内存与链表",
    "rows": [
      [
        "读声明",
        "`int *p[3]` 是含三个指针的数组。`int (*p)[3]` 指向一整行三个 int，后者 `p+1` 跨一行。"
      ],
      [
        "分清自增对象",
        "`*p++` 取旧位置的值，p 走一步。`(*p)++` 修改当前元素。`*++p` 先移动再取值，确保新位置可读。"
      ],
      [
        "常量限定",
        "`const int *p` 不能通过 p 修改元素。`int *const p = &x;` 不能给 p 换地址，可通过 p 改 x。"
      ],
      [
        "动态数组",
        "已确认 n 为正且字节数不溢出时，用 `int *p = malloc((size_t)n * sizeof *p);`。检查 `p != NULL` 后写入，最后 `free(p);`。需 `<stdlib.h>`。"
      ],
      [
        "遍历与删除",
        "链表靠 `p = p->next;` 前进。已知前驱 prev 且后继存在，要删后继就写 `cur = prev->next; prev->next = cur->next; free(cur);`。仅释放动态分配的结点。"
      ]
    ]
  },
  {
    "title": "结构体与排序",
    "rows": [
      [
        "定义一条记录",
        "`typedef struct { char id[16]; int score; } Stu;`\n`Stu a[100];` 用字符串保存学号，可保留前导零。"
      ],
      [
        "读入与访问",
        "`Stu *p = &a[i];` 后用 `scanf(\"%15s%d\", p->id, &p->score);`。`p->score` 就是 `a[i].score`。"
      ],
      [
        "整体交换",
        "`Stu tmp = a[i]; a[i] = a[j]; a[j] = tmp;` 数组字段随记录一起复制。指针字段只复制地址。"
      ],
      [
        "降分再升学号",
        "`int cmp(const void *x, const void *y) { const Stu *a = x, *b = y; if (a->score != b->score) return a->score > b->score ? -1 : 1; return strcmp(a->id, b->id); }`"
      ],
      [
        "调用排序",
        "`qsort(a, n, sizeof a[0], cmp);` 用 `<stdlib.h>`，上面的 strcmp 还需 `<string.h>`。比较器返回负数时 x 在前，qsort 不保证稳定。"
      ],
      [
        "排序后去重",
        "若比较器的判等条件与题意一致，循环中用 `if (i > 0 && cmp(&a[i-1], &a[i]) == 0) continue;` 跳过相邻重复项。"
      ]
    ]
  },
  {
    "title": "循环题的常用写法",
    "rows": [
      [
        "拆十进制位",
        "对非负数用 `do { d = x % 10; x /= 10; } while (x);` 从低位开始，输入 0 也会执行一次。"
      ],
      [
        "试除判素数",
        "`int prime(int n) { int i; if (n < 2) return 0; for (i = 2; i <= n/i; ++i) if (n % i == 0) return 0; return 1; }`"
      ],
      [
        "最大值首位置",
        "n 大于 0 时用 `k = 0; for (i = 1; i < n; ++i) if (a[i] > a[k]) k = i;`。改成 `>=` 就保留最后一个最大值。"
      ],
      [
        "逐项累加",
        "例如求 1! 到 n! 的倒数和，用 `double term = 1, sum = 0;` 及 `for (i = 1; i <= n; ++i) { term /= i; sum += term; }`。"
      ],
      [
        "回文判断",
        "已知长度 n 为 int，用 `for (i = 0; i < n/2; ++i) if (s[i] != s[n-1-i]) break;`。结束后 `i == n/2` 表示回文。"
      ]
    ]
  }
];
const art="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 510 283\" role=\"img\" aria-label=\"复古电脑和 C 语言练习本\">\n<defs>\n<pattern id=\"dots\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\"><circle cx=\"2\" cy=\"2\" r=\"1.15\" fill=\"#c0bcaa\"/></pattern>\n<pattern id=\"vent\" width=\"5\" height=\"10\" patternUnits=\"userSpaceOnUse\"><path d=\"M1 0v10\" stroke=\"#272924\" stroke-width=\"2\"/></pattern>\n<g id=\"key\"><path d=\"M0 0h13v7H0z\" fill=\"#fffdf3\" stroke-width=\"1.4\"/></g>\n<g id=\"row\"><use href=\"#key\"/><use href=\"#key\" x=\"17\"/><use href=\"#key\" x=\"34\"/><use href=\"#key\" x=\"51\"/><use href=\"#key\" x=\"68\"/><use href=\"#key\" x=\"85\"/><use href=\"#key\" x=\"102\"/><use href=\"#key\" x=\"119\"/><use href=\"#key\" x=\"136\"/></g>\n<path id=\"spark\" d=\"M0-13Q0 0 11 0Q0 0 0 13Q0 0-11 0Q0 0 0-13Z\"/>\n</defs>\n<path d=\"M55 55h405v158H55z\" fill=\"url(#dots)\" opacity=\".52\"/>\n<g stroke=\"#202521\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.6\">\n<g fill=\"none\"><path d=\"M116 236h314M77 236h20M440 236h27\"/><path d=\"M331 157c32-1 78-19 74 16-2 18-52 25-27 48M182 179c-35 0-66 9-65 24 0 13 24 17 60 20\"/></g>\n<path fill=\"#252822\" d=\"M155 225h202l49 9H168zM94 256h225l45-21H168z\"/>\n<g transform=\"translate(138 22) rotate(-5 115 100)\">\n<path d=\"M16 164 58 148l164 10 12 12v31l-42 12H12z\" fill=\"#acaa9e\"/>\n<path d=\"M16 166 61 151l173 19-46 9z\" fill=\"#fffdf0\"/>\n<rect x=\"8\" y=\"171\" width=\"184\" height=\"42\" rx=\"6\" fill=\"#eeeada\"/>\n<path d=\"M24 197h30m-30 5h30\" stroke-width=\"2\"/>\n<circle cx=\"27\" cy=\"186\" r=\"4\" fill=\"#ff6134\"/>\n<rect x=\"103\" y=\"185\" width=\"74\" height=\"9\" rx=\"2\" fill=\"#313631\"/><path d=\"M154 200h18\"/>\n<path fill=\"#bebbac\" d=\"M12 12 53 3q5-1 10 0l142 13q12 1 14 14l9 110q1 15-8 19l-44 13L29 151z\"/>\n<path fill=\"#fffdf2\" d=\"M12 12 53 3q5-1 10 0l142 13q9 0 12 8l-37 8z\"/>\n<path d=\"m203 55 12-2v66l-12 3z\" stroke=\"none\" fill=\"url(#vent)\"/>\n<path d=\"M15 12 169 24q14 1 15 17l6 111q1 20-16 20L15 164Q0 163 0 147L0 28Q0 12 15 12Z\" fill=\"#f8f3e4\"/>\n<path d=\"M24 28 160 38q10 1 10 13l4 76q1 14-13 14L26 134Q13 133 13 121L12 39Q12 28 24 28Z\" fill=\"#b1ae9e\"/>\n<path fill=\"#252d2b\" d=\"M33 35 151 44q11 1 12 13l3 65q1 12-12 12l-119-6q-14-1-14-15l-1-65q0-14 13-13Z\"/>\n<g transform=\"rotate(4 88 88)\"><path d=\"M79 68 67 68 67 82 60 87 67 92 67 106H79M108 68h12v14l7 5-7 5v14h-12\" stroke=\"#ff8052\" stroke-width=\"5\" fill=\"none\"/>\n<path d=\"M103 78a13 13 0 1 0 0 18\" fill=\"none\" stroke=\"#fffcec\" stroke-width=\"5.5\"/>\n<path d=\"M131 112h13\" stroke=\"#c2f3cb\" stroke-width=\"5\"/>\n<path d=\"M29 60v-6q0-6 7-6h14\" stroke=\"#6b7770\" fill=\"none\"/></g>\n<path d=\"M23 148h28M143 154h11\" stroke-width=\"4\"/><circle cx=\"167\" cy=\"155\" r=\"4\" fill=\"#9ee2b6\"/>\n</g>\n<g transform=\"matrix(1 -.049 -.92 .64 148 219)\"><rect width=\"193\" height=\"67\" rx=\"6\" fill=\"#d0ccbe\"/><rect y=\"-6\" width=\"193\" height=\"66\" rx=\"6\" fill=\"#f8f5e6\"/>\n<g transform=\"translate(12 3)\"><use href=\"#row\"/><use href=\"#row\" x=\"4\" y=\"12\"/><use href=\"#row\" x=\"10\" y=\"24\"/><rect x=\"31\" y=\"36\" width=\"93\" height=\"7\" fill=\"white\" stroke-width=\"1.4\"/>\n<path d=\"M154 0h15v18h-11v-7h-4z\" fill=\"#ff6035\" stroke-width=\"1.8\"/></g></g>\n<g transform=\"translate(46 165) rotate(-9)\"><path d=\"M10 16C-22 4-20 53 11 49\" fill=\"none\" stroke-width=\"12\"/><path d=\"M10 16C-22 4-20 53 11 49\" fill=\"none\" stroke=\"#ff7042\" stroke-width=\"6\"/><path d=\"M3 5h56l-4 54q-23 11-47 0z\" fill=\"#ff693c\"/><ellipse cx=\"31\" cy=\"5\" rx=\"28\" ry=\"7\" fill=\"#fff4de\"/><ellipse cx=\"31\" cy=\"7\" rx=\"21\" ry=\"3.5\" fill=\"#232822\" stroke=\"none\"/>\n<path d=\"M23 29v5m15-5v5m-13 9q6 5 12-1\" fill=\"none\"/><path d=\"M23-12q-7-6-1-13t-2-13m18 22q-5-5 0-10\" fill=\"none\" stroke-width=\"2\"/></g>\n<g transform=\"translate(379 185) rotate(9)\"><rect x=\"1\" y=\"10\" width=\"83\" height=\"35\" rx=\"4\" fill=\"#ff693c\"/><rect x=\"-6\" y=\"-1\" width=\"84\" height=\"37\" rx=\"4\" fill=\"#f8f6e8\"/><path d=\"M3 7h39M3 13h50M3 19h26\" stroke-width=\"1.6\"/><path d=\"m52 9 6 6L70 2\" fill=\"none\" stroke=\"#327b60\" stroke-width=\"3.8\"/></g>\n<g transform=\"translate(385 47) rotate(10)\"><path d=\"M0 4q0-9 10-9h60q11 0 11 11v26q0 10-12 10H32L15 55l3-13H8q-8 0-8-10z\" fill=\"#c6e9d5\"/><path d=\"m23 10-10 8 10 8m32-16 10 8-10 8M44 5 34 32\" fill=\"none\" stroke-width=\"3.5\"/></g>\n<use href=\"#spark\" transform=\"translate(96 65) scale(1.2)\" fill=\"#ff693c\"/><use href=\"#spark\" transform=\"translate(440 145) scale(.8)\" fill=\"#ff693c\"/><use href=\"#spark\" transform=\"translate(115 107) scale(.48)\" fill=\"#292c25\"/><path d=\"M138 35 124 23m37 1-4-12M365 44l7-10\" fill=\"none\"/>\n</g></svg>\n";
