/* Shared look for all of Elior's MTA study sites.
   Every site loads it from the shared copy in the "main" repo, in <head>, not deferred:
     <link rel="stylesheet" href="../main/site-theme.css">
     <script src="../main/site-theme.js" data-course="com" data-fam="ind" data-footer="main"></script>
   - data-course: course key (accent color)          - data-fam: which site family's CSS hooks to use
   - data-footer: CSS selector to append the footer into (default: body)                          */
(function () {
  "use strict";
  var me = document.currentScript || document.querySelector('script[src*="site-theme.js"]');
  var cfg = {
    course: (me && me.dataset.course) || "home",
    fam: (me && me.dataset.fam) || "",
    footer: (me && me.dataset.footer) || "",
    topbar: (me && me.dataset.topbar) || "",   /* course title for an optional top bar */
    links: (me && me.dataset.links) || "",     /* "label|url;label|url" shown in that bar */
    hero: (me && me.dataset.hero) || "",       /* on a site's home page: the old header to replace with the shared one */
    heroHide: (me && me.dataset.heroHide) || "",
    heroAt: (me && me.dataset.heroAt) || "",
    homeHide: (me && me.dataset.homeHide) || "", /* on a home page: the site's own chapter grid, replaced by the shared one */   /* put the new header before this element instead of before the old one */ /* more old home-page bits to hide (e.g. a practice-site banner) */
  };
  /* ---- one place for each course's identity (used by the home hero, menus and top bars) ---- */
  var COURSES = {
    com:    { short: "תקשורת", icon: "🌐", name: "מבוא לתקשורת מחשבים", num: "141418", who: "ד״ר הדר בינסקי · ד״ר מור פרי", sem: "סמסטר ב׳ · שנה ב׳", sum: "comsum", que: "comque" },
    ml:     { short: "למידת מכונה", icon: "🤖", name: "מבוא ללמידת מכונה ומדעי הנתונים", num: "12112123", who: "ד״ר אלה רבינוביץ · פרופ׳ ראיד סעאבנה", sem: "סמסטר ב׳ · שנה ב׳", sum: "mlsum", que: "mlque" },
    algo:   { short: "אלגוריתמים", icon: "🧭", name: "אלגוריתמים", num: "121120", who: "ד״ר אלעזר גולדנברג · הגב׳ שלומית אריאן", sem: "סמסטר ב׳ · שנה ב׳", sum: "algosum" },
    stats:  { short: "סטטיסטיקה", icon: "📊", name: "סטטיסטיקה", num: "142206", who: "ד״ר נילי בק", sem: "סמסטר ב׳ · שנה ב׳", sum: "statsum" },
    os:     { short: "מערכות הפעלה", icon: "⚙️", name: "מערכות הפעלה", who: "ד״ר משה סולמי רדליך · ד״ר בוראק מאדי", sem: "סמסטר א׳ · שנה ג׳", sum: "ossum", que: "osque" },
    db:     { short: "בסיסי נתונים", icon: "🗄️", name: "מערכות בסיסי נתונים", who: "פרופ׳ גדעון דרור", sem: "סמסטר א׳ · שנה ג׳", sum: "dbsum" },
    crypto: { short: "קריפטו", icon: "🔐", name: "מבוא לקריפטוגרפיה שימושית", who: "ד״ר יותם אשכנזי", sem: "סמסטר א׳ · שנה ג׳", sum: "cryptosum" },
    comp:   { short: "חישוביות", icon: "♾️", name: "חישוביות", who: "פרופ׳ עופר אריאלי", sem: "סמסטר א׳ · שנה ג׳", sum: "computsum", que: "computque" },
    dl:     { short: "למידה עמוקה", icon: "🧠", name: "למידה עמוקה", num: "14219201", who: "פרופ׳ ראיד סעאבנה", sem: "סמסטר א׳ · שנה ג׳", sum: "dlsum" },
    nlp:    { short: "עיבוד שפה", icon: "💬", name: "עיבוד שפה טבעית", num: "145005", who: "ד״ר אלה רבינוביץ׳", sem: "סמסטר א׳ · שנה ג׳", sum: "nlpsum", que: "nlpque" },
  };
  /* ---- the side menu of every summary site: chapters first, then reference sheets, then exercises ----
     each group: [title, [[label, href], ...]]; "ex" on a chapter = its exercise page (linked at the end of the chapter) */
  var MENUS = {
    com: [
      ["מבוא", [["0.1 · רשת האינטרנט והשכבות", "00-intro.html"], ["0.2 · השהיות ברשת", "01-delays.html"]]],
      ["שכבת האפליקציה", [["1.1 · סוקטים, לקוח-שרת, P2P", "02-app-sockets.html"], ["1.2 · HTTP", "03-app-http.html"], ["1.3 · Proxy, Cache, Cond. GET", "04-app-proxy-cache.html"], ["1.4 · Cookies", "05-app-cookies.html"], ["1.5 · DNS", "06-app-dns.html"], ["סיכום השכבה", "sum-app.html"]]],
      ["שכבת התעבורה", [["2.1 · UDP ומולטיפלקסינג", "07-trans-udp.html"], ["2.2 · העברה אמינה (RDT)", "08-trans-rdt.html"], ["2.3 · TCP: מבנה", "09-trans-tcp.html"], ["2.4 · בקרת זרימה", "10-trans-flow.html"], ["2.5 · הקמת וסגירת קשר", "11-trans-handshake.html"], ["2.6 · בקרת גודש", "12-trans-congestion.html"], ["סיכום השכבה", "sum-trans.html"]]],
      ["שכבת הרשת", [["3.1 · IP דאטהגרם", "13-net-intro.html"], ["3.2 · פרגמנטציה", "14-net-fragmentation.html"], ["3.3 · כתובות IP", "15-net-ip-addressing.html"], ["3.4 · DHCP", "16-net-dhcp.html"], ["3.5 · NAT, IPv6, ICMP", "17-net-nat-ipv6.html"], ["3.6 · ראוטינג: DV, LS", "18-net-routing.html"], ["3.7 · OSPF, BGP, AS", "19-net-ospf-bgp.html"], ["סיכום השכבה", "sum-net.html"]]],
      ["שכבת הקישור", [["4.1 · Framing ושירותים", "20-link-framing.html"], ["4.2 · ALOHA", "21-link-aloha.html"], ["4.3 · CSMA, Ethernet", "22-link-csma.html"], ["4.4 · MAC, ARP", "23-link-mac-arp.html"], ["4.5 · סוויצ'ים", "24-link-switches.html"], ["4.6 · יום בחיי הודעה", "25-link-day-in-life.html"], ["סיכום השכבה", "sum-link.html"]]],
      ["השכבה הפיזית", [["5.1 · אותות וביטים", "26-phys-signals.html"]]],
      ["אבטחה וקריפטוגרפיה", [["6.1 · איומים", "27-sec-threats.html"], ["6.2 · הצפנה סימטרית ואסימטרית", "28-sec-crypto.html"], ["6.3 · חתימה דיגיטלית", "29-sec-signatures.html"], ["6.4 · SSL/TLS", "30-sec-ssl.html"], ["סיכום הנושא", "sum-sec.html"]]],
      ["חומרי עזר", [["דף נוסחאות", "31-cheatsheet.html"], ["סיכום ומילון מושגים", "33-summary-glossary.html"]]],
      ["תרגול ומבחנים", [["תרגול: IP, השהיות, הצפנה", "32-practice-cidr-delays.html"], ["שאלות ממבחן מועד א׳", "34-exam-moed-a.html"], ["לקראת מועד ב׳", "35-toward-moed-b.html"], ["מבחן לדוגמה", "36-sim-exam.html"]]],
    ],
    ml: [
      ["פייתון ונתונים", [["1 · NumPy", "01-numpy.html"], ["2 · Pandas", "02-pandas.html"]]],
      ["סטטיסטיקה", [["3 · סטטיסטיקה תיאורית", "03-descriptive-stats.html"], ["4 · סטטיסטיקה מסקנתית", "04-inferential-stats.html"]]],
      ["למידה מונחית", [["5 · רגרסיה לינארית", "05-linear-regression.html"], ["6 · רגרסיה מרובה", "06-multiple-regression.html"], ["7 · סיווג בסיסי", "07-classification-basics.html"], ["8 · רשתות נוירונים", "08-neural-networks.html"], ["9 · הערכת סיווג", "09-evaluation.html"]]],
      ["למידה לא מונחית", [["10 · K-Means", "10-clustering-kmeans.html"], ["11 · DBSCAN", "11-clustering-dbscan.html"], ["12 · עיבוד תמונה ולמידה עצמית", "12-image-and-self-supervised.html"]]],
      ["חומרי עזר", [["תבניות קוד למטלות", "13-code-patterns.html"]]],
      ["תרגול ומבחנים", [["מבחן מועד א׳ ופתרונות", "14-moed-a.html"], ["הכנה למועד ב׳", "15-moed-b-prep.html"], ["מבחן לדוגמה", "16-mock-exam.html"]]],
    ],
    algo: [
      ["יסודות", [["1 · מושג האלגוריתם", "01-intro.html"], ["2 · ייצוג מספרים", "02-numbers.html"]]],
      ["גרפים בסיסיים", [["3 · מושגי יסוד", "03-graph-basics.html"], ["4 · מיון טופולוגי", "04-toposort.html"]]],
      ["סריקות", [["5 · DFS", "05-dfs.html"], ["6 · יישומי DFS", "06-dfs-apps.html"], ["7 · BFS", "07-bfs.html"]]],
      ["מסלולים קלים ביותר", [["8 · מסלולים קלים א׳", "08-shortest-paths-1.html"], ["9 · מסלולים קלים ב׳", "09-shortest-paths-2.html", [["9.1 · DAG ו-Dijkstra", "09-shortest-paths-2.html"], ["9.2 · A* ובחירת אלגוריתם", "09-astar.html"]]]]],
      ["אופטימיזציה ורשתות", [["10 · עצים פורשים", "10-mst.html"], ["11 · תכנות דינמי", "11-dp.html"], ["12 · זרימה", "12-flow.html"]]],
      ["חומרי עזר", [["דף סיכום", "cheatsheet.html"]]],
    ],
    stats: [
      ["בסיס הסתברותי", [["1 · חזרה: הסתברות ומשתנים מקריים", "01-revision.html"], ["2 · התפלגות נורמלית ומשפט הגבול המרכזי", "02-normal-clt.html"]]],
      ["תהליכים סטוכסטיים", [["3 · שרשרת מרקוב", "03-markov.html"], ["4 · Hidden Markov", "04-hmm.html"]]],
      ["סטטיסטיקה תיאורית", [["5 · סטטיסטיקה תיאורית", "05-descriptive.html"]]],
      ["בדיקת השערות", [["6 · יסודות בדיקת השערות", "06-hypothesis-intro.html"], ["7 · מבחן z", "07-z-test.html"], ["8 · מבחני t ו־F", "08-t-tests.html"], ["9 · מבחנים א־פרמטריים", "09-nonparametric.html"], ["10 · χ²: טיב התאמה ואי־תלות", "10-chi-squared.html"]]],
      ["חומרי עזר", [["דף נוסחאות", "formulas.html"], ["Cheat sheet ומילון מושגים", "cheat-sheet.html"]]],
    ],
    os: [
      ["תהליכים", [["1 · מבוא", "intro.html"], ["2 · סביבת העבודה", "workenv.html", [["2.1 · VM, טרמינל ופקודות", "workenv.html"], ["2.2 · סקריפטים, הפניות והרשאות", "scripts.html"], ["2.3 · בדיקה והגשה", "submit.html"]]], ["3 · תהליכים", "processes.html", [["3.1 · תהליך ו-context switch", "processes.html"], ["3.2 · fork, wait ו-exec", "fork.html"], ["3.3 · קריאות מערכת ו-shell", "shell.html"]]], ["4 · תזמון", "scheduling.html"], ["5 · זומבים וסיגנלים", "signals.html", [["5.1 · ספירת תהליכים ופלטים", "signals.html"], ["5.2 · יתומים, זומבים וסיגנלים", "zombies.html"], ["5.3 · חזית, רקע ואיסוף זומבים", "background.html"]]], ["6 · הפניות וצינורות", "redir.html", [["6.1 · exec וקבצים", "redir.html"], ["6.2 · dup2 ו-pipe", "pipes.html"]]], ["📌 סיכום: תהליכים", "sum-processes.html"]]],
      ["זיכרון וירטואלי", [["7 · זיכרון וירטואלי", "vmem.html", [["7.1 · למה זיכרון וירטואלי, ו-segmentation", "vmem.html"], ["7.2 · Paging ותרגום כתובת", "paging.html"], ["7.3 · TLB וטבלה רב-שלבית", "tlb.html"], ["7.4 · טבלה לינארית: חישובי גדלים", "vmsize.html"], ["7.5 · טבלה היררכית: רמות וגדלים", "vmsize-multi.html"], ["7.6 · Swapping ו-page fault", "swap.html"], ["7.7 · מדיניות החלפת דפים", "replace.html"]]], ["📌 סיכום: זיכרון וירטואלי", "sum-vmem.html"]]],
      ["מקביליות וסנכרון", [["8 · מקביליות", "threads.html", [["8.1 · חוטים", "threads.html"], ["8.2 · יצירה, join וסיום חוט", "pthreads.html"], ["8.3 · Race condition ומנעולים", "locks.html"], ["8.4 · פקודות אטומיות ו-ticket lock", "atomic.html"], ["8.5 · ביצועים: cache, TTAS ו-ALock", "lockperf.html"]]], ["9 · סנכרון", "sync.html", [["9.1 · מנעול קוראים-כותבים", "sync.html"], ["9.2 · משתני תנאי ויצרן-צרכן", "condvars.html"], ["9.3 · סמפורים", "semaphores.html"]]], ["10 · באגים וקיפאון", "deadlock.html"], ["📌 סיכום: מקביליות", "sum-concurrency.html"], ["📌 חזרה: כללים וסוגי שאלות", "quiz2.html"]]],
      ["אחסון קבוע", [["11 · קלט/פלט ודיסקים", "io.html", [["11.1 · התקני קלט/פלט", "io.html"], ["11.2 · דיסק קשיח ותזמון", "disk.html"], ["11.3 · RAID", "raid.html"]]], ["🧮 חישובי דיסק", "diskcalc.html"], ["12 · מערכות קבצים", "files.html", [["12.1 · קבצים, inode ותיקיות", "files.html"], ["12.2 · VSFS: מבנה והקצאה", "vsfs.html"], ["12.3 · קריסות ו-journaling", "crash.html"]]], ["🔧 מודול גרעין", "kmod.html"], ["🔌 מנהלי התקן", "drivers.html"]]],
      ["חומרי עזר", [["📚 סיכום כללי: נוסחאות ומילון", "summary.html"]]],
      ["העשרה", [["מעבדת עץ תהליכים: fork, exec, wait", "forklab.html"], ["זיכרון וירטואלי: מעבדת כתובות", "vmcalc.html"], ["זיכרון וירטואלי: חישובים ותרגול", "vmcalc-ex.html"],["מעבדת קוד: מה כל קוד עושה ולמה", "codes.html"]]],
    ],
    db: [
      ["מודלים ושאילתות", [["1 · מודל ER", "er.html", "er-ex.html"], ["2 · מודל היחסים", "relational.html", [["2.1 · מושגי היסוד ו-ER לטבלאות", "relational.html", "relational-ex.html"], ["2.2 · האופרטורים ושיטת כתיבה", "algebra.html", "relational-ex.html"], ["2.3 · פתרונות מודרכים", "ra-worked.html", "relational-ex.html"], ["2.4 · תחשיב יחסים, דגשים ומלכודות", "drc.html", "relational-ex.html"]]], ["3 · SQL", "sql.html", [["3.1 · שאילתות, תתי-שאילתות וצירופים", "sql.html", "sql-ex.html"], ["3.2 · הקבצה, עדכונים והגדרת טבלאות", "sql-agg.html", "sql-ex.html"], ["3.3 · מאלגברה ל-SQL, דגשים ומלכודות", "sql-tips.html", "sql-ex.html"]]], ["📌 סיכום: מודלים ושאילתות", "sum-queries.html"]]],
      ["תכנון סכמה ומימוש", [["4 · תלויות פונקציונליות", "fd.html", [["4.1 · ההגדרה והדוגמה של ההרצאה", "fd.html", "fd-ex.html"], ["4.2 · ארמסטרונג, סגור ומפתחות", "closure.html", "fd-ex.html"], ["4.3 · כיסוי קנוני, שיטה ומלכודות", "canon.html", "fd-ex.html"]]], ["5 · תיכון ונרמול", "norm.html", [["5.1 · פירוק משמר מידע ותלויות", "norm.html", "norm-ex.html"], ["5.2 · BCNF", "nf.html", "norm-ex.html"], ["5.3 · 3NF", "nf3.html", "norm-ex.html"], ["5.4 · שיטת פתרון ו-4NF", "nf-more.html", "norm-ex.html"]]], ["6 · אינדקסים ו־hashing", "indexing.html", [["6.1 · אחסון ואינדקסים מסודרים", "indexing.html", "indexing-ex.html"], ["6.2 · עץ B+", "bplus.html", "indexing-ex.html"], ["6.3 · hashing ומפת סיביות", "hashing.html", "indexing-ex.html"]]], ["7 · בקרת בו־זמניות", "cc.html", "cc-ex.html"], ["📌 סיכום: תכנון ומימוש", "sum-design.html"]]],
      ["חומרי עזר", [["📚 סיכום כללי: נוסחאות ומילון", "summary.html"]]],
      ["תרגילים ומטלות", [["תרגיל 1 · מודל ER", "er-ex.html"], ["תרגיל 2 · מודל היחסים", "relational-ex.html"], ["תרגיל 3 · SQL", "sql-ex.html"], ["תרגיל 4 · SQL מעשי", "sql-ex4.html"], ["תרגיל 5 · תלויות פונקציונליות", "fd-ex.html"], ["תרגיל 6 · נרמול", "norm-ex.html"], ["תרגיל 7 · אינדקסים", "indexing-ex.html"], ["תרגיל 8 · בקרת בו־זמניות", "cc-ex.html"], ["מטלות תרגול נוספות", "practice.html"]]],
    ],
    crypto: [
      ["יסודות והצפנה במפתח ציבורי", [["0 · ידע מקדים וסימונים", "ch0.html"], ["1 · מבוא והצפנה סימטרית בסיסית", "ch1.html", [["1א · מושגי יסוד וצפנים קלאסיים", "ch1.html"], ["1ב · החלפה, XOR ופנקס חד-פעמי", "ch1-otp.html"], ["1ג · מודלי התקפה ואקראיות", "ch1-2.html"], ["1ד · ECB, CBC וסיכום פרק 1", "ch1-modes.html"]]], ["2 · חשבון מודולרי ו-RSA", "ch2.html", [["2א · מודולו ואוקלידס", "ch2.html"], ["2ב · הופכי, φ ופרמה", "ch2-euler.html"], ["2ג · RSA: מפתחות, הצפנה ודוגמאות", "ch2-2.html"], ["2ד · ריבוע וכפל וסיכום פרק 2", "ch2-sam.html"]]], ["3 · חבורות, Diffie-Hellman ולוג דיסקרטי", "ch3.html", [["3א · חבורות וסדר", "ch3.html"], ["3ב · יוצרים ו-Diffie-Hellman", "ch3-dh.html"], ["3ג · לוג דיסקרטי ו-BSGS", "ch3-2.html"], ["3ד · השוואת התקפות, אדם בתווך וסיכום", "ch3-mitm.html"]]], ["📌 סיכום: יסודות ומפתח ציבורי", "sum-basics.html"]]],
      ["צפני בלוקים", [["4 · DES", "ch4.html", [["4א · בלבול, פיזור ותמורות", "ch4.html"], ["4ב · פייסטל, f ו-S-boxes", "ch4-feistel.html"], ["4ג · תזמון מפתחות, פענוח והתקפות", "ch4-2.html"], ["4ד · 2-DES, 3-DES וסיכום פרק 4", "ch4-3des.html"]]], ["5 · AES", "ch5.html", [["5א · רקע, פרמטרים ומבנה הסבב", "ch5.html"], ["5ב · ארבעת השלבים", "ch5-steps.html"], ["5ג · סבב אחרון, פענוח וסיכום", "ch5-2.html"]]], ["📌 סיכום: צפני בלוקים", "sum-symmetric.html"]]],
      ["חתימות, Hash ובלוקצ'יין", [["6 · חתימות דיגיטליות", "ch6.html", [["6א · חתימה ו-RSA", "ch6.html"], ["6ב · זיוף, ריפוד וסיכום", "ch6-forgery.html"]]], ["7 · פונקציות Hash", "ch7.html", [["7א · תכונות והתקפות", "ch7.html"], ["7ב · מבנה, היסטוריה וסיסמאות", "ch7-passwords.html"]]], ["8 · ביטקוין", "ch8.html", [["8א · מפתחות, כתובות וארנקים", "ch8.html"], ["8ב · טרנזקציות ועץ מרקל", "ch8-tx.html"], ["8ג · כרייה וקונצנזוס", "ch8-2.html"], ["8ד · פיצולים, התקפות ופרטיות", "ch8-3.html"], ["8ה · מקצה לקצה, בורסות וסיכום", "ch8-sum.html"]]], ["9 · בלוקצ'יין כללי ו-Ethereum", "ch9.html"], ["📌 סיכום: חתימות, Hash ובלוקצ'יין", "sum-signatures.html"]]],
      ["קריפטוגרפיה בעולם האמיתי", [["10 · תעודות, TLS ושיתוף סודות", "ch10.html", [["10א · תעודות ורשויות מאשרות", "ch10.html"], ["10ב · TLS: מתעודה לשיחה מוצפנת", "ch10-tls.html"], ["10ג · DNS, שיתוף סודות וסיכום", "ch10-keys.html"]]]]],
      ["חומרי עזר", [["📚 סיכום כללי: נוסחאות ומילון", "summary.html"]]],
      ["תרגילים ומטלות", [["תרגיל בית 1 · שיטת עבודה ובוחן מסכם", "hw1.html"], ["תרגיל בית 2 · הצפנה עם ספריות", "hw2.html"]]],
    ],
    comp: [
      ["חלק א׳ · שפות ותכנות", [
        ["1 · מבוא, פונקציות חלקיות ועצים", "ch1.html", [["1.1 · חישוביות ופונקציות חלקיות", "ch1.html"], ["1.2 · עצים בינאריים וכתיב רשימות", "ch1-trees.html"], ["1.3 · רשימות, cons וקידודים", "ch1-cons.html"]]],
        ["2 · שפת WHILE", "ch2.html", [["2.1 · תחביר וסמנטיקה", "ch2.html"], ["2.2 · דוגמאות, זמן ריצה וממתיקים", "ch2-sugar.html"], ["2.3 · הממתיק case", "ch2-case.html"], ["2.4 · מ-case ל-WHILE טהור", "ch2-desugar.html"], ["2.5 · תחביר קונקרטי ומעבדה", "ch2-concrete.html"]]],
        ["3 · מטה-תכנות", "ch3.html", [["3.1 · קומפיילר ותיאור רקורסיבי", "ch3.html"], ["3.2 · מפרש, מקבע ומצמצם", "ch3-int.html"]]],
        ["4 · השוואה בין שפות", "ch4.html", [["4.1 · היחס ⪰ וקומפילציה", "ch4.html"], ["4.2 · מפרש ב-WHILE והטלות פוטמורה", "ch4-int.html"]]],
        ["5 · אלגוריתמי קומפילציה", "ch5.html", [["5.1 · טבלאות המרה: DOWHILE ו-OP1", "ch5.html"], ["5.2 · GOTO: קומפילציה בשני הכיוונים", "ch5-goto.html"], ["5.3 · מפרש ל-GOTO ב-WHILE", "ch5-int.html"], ["5.4 · משתנה אחד, לולאה אחת ו-stop", "ch5-1var.html"]]],
        ["6 · שפת F", "chf.html", [["6.1 · שפה פונקציונלית: תחביר וזמן", "chf.html"], ["6.2 · תוכניות לדוגמה וגרסאות של F", "chf-examples.html"], ["6.3 · קומפילציה מ-F ל-GOTO", "chf-compile.html"], ["6.4 · מפרש ב-F, מעבדה ומבחנים", "chf-int.html"]]],
        ["7 · שפות מלאות-סבירות", "chrc.html", [["7.1 · התזה ושתי הגדרות", "chrc.html"], ["7.2 · תכונות של שפות מ\"ס", "chrc-props.html"]]],
        ["📌 סיכום: שפות ותכנות", "sum-langs.html"]]],
      ["חלק ב׳ · חשיבות והכרעה", [
        ["8 · פונקציות חשיבות ולא חשיבות", "chcomp.html", [["8.1 · הפונקציה האוניברסלית ולכסון", "chcomp.html"], ["8.2 · דרך השלילה ובעיית העצירה", "chcomp-halt.html"], ["8.3 · עשר דוגמאות", "chcomp-ex.html"], ["8.4 · מבחני עבר", "chcomp-exams.html"]]],
        ["9 · בעיות הכרעה: R, RE, coRE", "chdec.html", [["9.1 · בעיות הכרעה והמחלקה R", "chdec.html"], ["9.2 · RE ותכונות סגירות", "chdec-re.html"], ["9.3 · הרצה לסירוגין, משלים ו-coRE", "chdec-dovetail.html"]]],
        ["10 · רדוקציות ומשפט רייס", "chred.html", [["10.1 · רדוקציה ומשפט הרדוקציה", "chred.html"], ["10.2 · דירוג בעיות ומשפט רייס", "chred-rice.html"], ["10.3 · מבחני עבר", "chred-exams.html"]]],
        ["11 · מכונות טיורינג", "chtm.html", [["11.1 · הגדרה, חשיבות והכרעה", "chtm.html"], ["11.2 · וריאציות, קידוד ושקילות", "chtm-var.html"], ["11.3 · דוגמאות סיווג ומבחנים", "chtm-exs.html"]]],
        ["12 · בעיות הכרעה מפורסמות", "chfam.html"],
        ["📌 סיכום: חשיבות והכרעה", "sum-decide.html"]]],
      ["חומרי עזר", [["📚 סיכום כללי: נוסחאות ומילון", "summary.html"]]],
      ["העשרה", [["משוואות מטה-תוכניות, לאט", "meta.html"]]],
      ["תרגילים ומטלות", [["מטלה 1 · מפת עזרה", "hw1.html"], ["מטלה 1 · פתרון מלא", "hw1sol.html"]]],
    ],
    dl: [
      ["יסודות", [["1 · מודל הלמידה", "basics.html", [["1.1 · ארבעת הרכיבים ומושגים", "basics.html"], ["1.2 · ארבע תצוגות ושיטת 7 הצעדים", "method.html"]]], ["2 · מהנוירון לרשת", "neuron.html", [["2.1 · הפרספטרון", "neuron.html"], ["2.2 · מרגרסיה לוגיסטית לרשת", "network.html"]]], ["3 · הכללה, דאטה וייצוג", "data.html", [["3.1 · הכללה ורגולריזציה", "data.html"], ["3.2 · ייצוג", "representation.html"]]], ["4 · fastai", "fastai.html", [["4.1 · צינור fastai מלא", "fastai.html"], ["4.2 · DataBlock, Learners ותרגיל 1", "datablock.html"]]], ["5 · אימון נוירון ממאפס", "scratch.html", [["5.1 · רגרסיה ממאפס", "scratch.html"], ["5.2 · סיווג בינארי", "cls.html"], ["5.3 · וקטוריזציה ו-broadcasting", "vectorize.html"]]], ["📌 סיכום: יסודות", "sum-basics.html"]]],
      ["PyTorch ומערכות המלצה", [["6 · PyTorch: טנזורים ו-autograd", "pytorch.html", [["6.1 · טנזורים", "pytorch.html"], ["6.2 · autograd", "autograd.html"]]], ["7 · PyTorch: בניית רשת ואימון", "pytorch-nn.html", [["7.1 · מודל ושכבות", "pytorch-nn.html"], ["7.2 · Loss, אופטימייזר ולולאת אימון", "training.html"], ["7.3 · ארבע רשתות מלאות", "nets.html"]]], ["8 · סינון שיתופי", "cf.html", [["8.1 · הבעיה: מטריצה עם חורים", "cf.html"], ["8.2 · פירוק מטריצה", "mf.html"], ["8.3 · הטיות, רגולריזציה ו-nn.Embedding", "biased.html"], ["8.4 · CF מבוסס שכנים ומדדי דמיון", "neighbors.html"], ["8.5 · משוב מרומז, Neural CF והערכה", "cf-more.html"]]], ["📌 סיכום: PyTorch והמלצות", "sum-pytorch.html"]]],
      ["רשתות קונבולוציה (CNN)", [["9 · יסודות CNN", "cnn.html", [["9.1 · פילטר וקונבולוציה", "cnn.html"], ["9.2 · גודל שכבה, padding וערוצים", "cnn-size.html"], ["9.3 · Pooling, שיתוף משקלים ו-LeNet-5", "cnn-pool.html"]]], ["10 · היפר-פרמטרים לעומק", "cnn-hyper.html", [["10.1 · Stride ו-padding לעומק", "cnn-hyper.html"], ["10.2 · Dilation ושדה קליטה", "cnn-dilation.html"], ["10.3 · קונבולוציות מיוחדות", "cnn-special.html"], ["10.4 · ספירת פרמטרים ושאלות", "cnn-params.html"]]], ["11 · שכבות וארכיטקטורה", "cnn-layers.html", [["11.1 · אקטיבציה, BatchNorm וראש הסיווג", "cnn-layers.html"], ["11.2 · מבנה כללי ועלות חישובית", "cnn-arch-design.html"], ["11.3 · העלות של פילטר גדול ושל תמונה גדולה", "cnn-cost.html"]]], ["12 · איך CNN לומדת", "cnn-train.html", [["12.1 · Cross-entropy ו-backprop", "cnn-train.html"], ["12.2 · Backprop בפילטר: דוגמה מלאה", "cnn-bp2d.html"], ["12.3 · אופטימייזרים, אתחול ואבחון", "cnn-optim.html"]]], ["13 · קוד CNN", "cnn-code.html", [["13.1 · קונבולוציה ב-NumPy", "cnn-code.html"], ["13.2 · CNN ב-PyTorch", "cnn-torch.html"]]], ["14 · ארכיטקטורות ויישומים", "cnn-arch.html", [["14.1 · ארכיטקטורות מפורסמות", "cnn-arch.html"], ["14.2 · דף נוסחאות ותרגילים", "cnn-review.html"]]], ["📌 סיכום: CNN", "sum-cnn.html"]]],
      ["אימון רשתות", [["15 · רגולריזציה, אופטימייזרים והיפר-פרמטרים", "train-reg.html", [["15.1 · הכללה ורגולריזציית משקלים", "train-reg.html"], ["15.2 · Dropout, נרמול ואוגמנטציה", "train-norm.html"], ["15.3 · אופטימייזרים", "train-opt.html"], ["15.4 · יציבות ולוחות זמנים ל-LR", "train-sched.html"], ["15.5 · היפר-פרמטרים וחיפוש", "train-hp.html"], ["15.6 · דיבאגינג, שחזוריות וצ׳קליסט", "train-debug.html"]]], ["📌 סיכום: אימון רשתות", "sum-train.html"]]],
      ["ResNet ו-Super-Resolution", [["16 · ResNet דרך Super-Resolution", "rn-sr.html", [["16.1 · Super-Resolution ולמידת שארית", "rn-sr.html"], ["16.2 · בעיית ההתדרדרות", "rn-degrade.html"], ["16.3 · בלוק ה-Residual", "rn-block.html"], ["16.4 · למה זה עובד: המתמטיקה", "rn-math.html"], ["16.5 · Shortcut, Bottleneck ו-ResNet-50", "rn-arch.html"], ["16.6 · גרסאות מודרניות", "rn-variants.html"], ["16.7 · רשתות SR: מ-SRCNN ל-EDSR", "rn-srnets.html"], ["16.8 · מדדים והפסד", "rn-loss.html"], ["16.9 · ResNet ו-SR בקוד", "rn-code.html"]]], ["📌 סיכום: ResNet", "sum-resnet.html"]]],
      ["חזרה וחומרי עזר", [["📚 סיכום כללי: נוסחאות ומילון", "summary.html"], ["חזרה ותרגול", "practice.html"]]]
    ],
    nlp: [
      ["טקסט ומודלי שפה", [["1 · מבוא ויסודות הסתברות", "intro.html"],
        ["2 · טקסט, טוקנים וחוקי השפה", "text.html", [["2.1 · קורפוסים, נרמול וטוקנים", "text.html"], ["2.2 · חוק Zipf ו-BPE", "bpe.html"]]],
        ["3 · מרחק עריכה מינימלי", "med.html"],
        ["4 · מודלי שפה n-gram", "ngram.html", [["4.1 · מודל שפה ו-n-grams", "ngram.html"], ["4.2 · הערכה, החלקה ויצירה", "ngram-eval.html"]]],
        ["📌 סיכום: טקסט ומודלי שפה", "sum-text.html"]]],
      ["סיווג, ייצוג ותחביר", [["5 · סיווג טקסטים ו-Naive Bayes", "nb.html"],
        ["6 · ייצוג מסמכים", "vectors.html", [["6.1 · term-document ו-TF-IDF", "vectors.html"], ["6.2 · הקטנת ממד והערכת מסווג", "dimred.html"]]],
        ["7 · תיוג חלקי דיבר ו-HMM", "pos.html", [["7.1 · חלקי דיבר ושרשראות מרקוב", "pos.html"], ["7.2 · HMM ו-Viterbi", "hmm.html"]]],
        ["8 · סמנטיקה וקטורית", "semantics.html", [["8.1 · ההשערה הדיסטריבוציונית ו-word2vec", "semantics.html"], ["8.2 · שכנים, אנלוגיות והטיות", "w2v-use.html"]]],
        ["9 · ניתוח תחבירי", "parsing.html", [["9.1 · תחביר ו-CFG", "parsing.html"], ["9.2 · CKY ו-PCFG", "cky.html"], ["9.3 · הערכה, יישומים ותרגול", "parsing-more.html"]]],
        ["10 · מודלי שפה מבוססי רשתות", "nn.html", [["10.1 · נוירון, אקטיבציה ואימון", "nn.html"], ["10.2 · מודל שפה feed-forward", "neural.html"], ["10.3 · דגימה, top-k/top-p ו-LLM", "gen.html"]]],
        ["📌 סיכום: סיווג, ייצוג ותחביר", "sum-models.html"]]],
      ["חזרה ומבחנים", [["📚 סיכום כללי: נוסחאות ומילון", "summary.html"], ["מבחני אמצע קודמים, פתורים", "exams.html"], ["דף נוסחאות לבוחן", "formulas.html"]]]
    ],
  };
  /* each family's own side menu and menu buttons, hidden in favour of the shared menu */
  var OLD_MENU = {
    ind: ".sidebar, .menu-toggle, .sidebar-toggle, .side-toggle",
    rail: ".rail, #menu-btn",
    os: "nav.side, .menu-btn, .side-toggle",
    db: "nav.side, .menubtn, .scrim",
    cr: "nav.side, .menu-btn, .side-toggle, #menuBtn, .menu-toggle",
  };
  var root = document.documentElement;
  root.setAttribute("data-course", cfg.course);
  if (cfg.fam) root.setAttribute("data-fam", cfg.fam);

  var KEY = "mta-theme";
  var SVG = function (d) { return '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var THEMES = [
    ["light", SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'), "בהיר"],
    ["sepia", SVG('<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>'), "ספיה"],
    ["dark", SVG('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'), "כהה"],
  ];
  function get() { try { return localStorage.getItem(KEY) || "light"; } catch (e) { return "light"; } }
  function set(t) {
    root.setAttribute("data-mta-theme", t);
    root.setAttribute("data-theme", "light"); /* keeps older built-in dark modes off; dark is handled here */
    if (typeof applyDark === "function" && document.body) { if (t !== "dark") darkOff(); else setTimeout(function () { darkOn(); }, 0); }
    try { localStorage.setItem(KEY, t); } catch (e) {}
    var bs = document.querySelectorAll("[data-mta-theme]");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-mta-theme") === t ? "true" : "false");
  }
  root.setAttribute("data-mta-theme", get());
  root.setAttribute("data-theme", "light");

  function switcher(cls) {
    var w = document.createElement("div");
    w.className = "mta-theme " + cls;
    w.setAttribute("role", "group");
    w.setAttribute("aria-label", "ערכת צבע");
    THEMES.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-mta-theme", t[0]);
      b.title = "ערכת צבע: " + t[2];
      b.innerHTML = t[1] + '<span class="mta-l">' + t[2] + "</span>";
      b.addEventListener("click", function () { set(t[0]); });
      w.appendChild(b);
    });
    return w;
  }

  /* donation links. The Bit link expires on 21.11.2027 — renew it (and check the others) once a year.
     When BIT or PAYBOX changes, regenerate img/bit-qr.png / img/paybox-qr.png from the new link (shown to desktop visitors; both apps work only on phones) */
  var COFFEE = "https://buymeacoffee.com/elior", PAYBOX = "https://links.payboxapp.com/juFsgRGlh8b",
      BIT = "https://www.bitpay.co.il/app/share-info?i=z4ZSd5kC&j=true";
  var IMG = (me && me.src ? me.src.replace(/site-theme\.js.*$/, "") : "../main/") + "img/";
  /* set to false after the first donation: the chooser goes back to the regular text */
  var NO_COFFEE_YET = true;
  /* the chooser opens by itself once every POP_DAYS days per visitor, counted separately for each site
     (first folder in the address); a click on a donation link stops it on all the sites for DONATE_DAYS */
  var POP_SITE = "mta-coffee-next:" + (location.pathname.split("/")[1] || "home"), POP_ALL = "mta-coffee-clicked-until",
      POP_DELAY = 8000, POP_DAYS = 7, DONATE_DAYS = 60;
  function popSnooze(key, days) { try { localStorage.setItem(key, Date.now() + days * 864e5); return true; } catch (e) { return false; } }
  function popDue() {
    try { return Date.now() >= Math.max(+localStorage.getItem(POP_SITE) || 0, +localStorage.getItem(POP_ALL) || 0); } catch (e) { return false; }
  }
  function coffee() {
    var ua = navigator.userAgent, phone = /iPhone|iPod/.test(ua) || (/Android/.test(ua) && /Mobile/.test(ua));
    if (document.querySelector(".mta-coffee")) return;
    var a = document.createElement("div");
    a.className = "mta-coffee"; a.setAttribute("dir", "rtl");
    a.innerHTML =
      '<div class="mta-coffee-pop" hidden>' +
        '<button type="button" class="mta-cf-x" aria-label="סגירה">×</button>' +
        (NO_COFFEE_YET
          ? '<p><span class="mta-cf-head">אני על אפס קפה, ו-<bdi dir="ltr">Claude</bdi> על מנוי בתשלום 🥲</span><span class="mta-cf-any"><span class="mta-cf-sub" hidden>ו-<bdi dir="ltr">Claude</bdi> על מנוי בתשלום. </span>אם האתר חסך לך זמן לפני המבחן, אפשר לעזור לי לממן אותו. כל סכום יתקבל בברכה.</span></p>'
          : '<p>האתר עזר לך? אפשר לפרגן בקפה ☕<span class="mta-cf-any">כל סכום יתקבל בברכה ויעזור לי לממן את <bdi dir="ltr">Claude</bdi> שמתחזק את האתרים</span></p>') +
        '<a class="mta-cf mta-cf-app" href="' + BIT + '" target="_blank" rel="noopener"><img src="' + IMG + 'bit.png" alt=""><span><b dir="ltr">bit</b></span></a>' +
        '<div class="mta-cf-qr" hidden><img src="' + IMG + 'bit-qr.png" alt="QR לתשלום בביט"><span>ביט עובד רק מהטלפון:<br>סרקו את הקוד במצלמה</span><a class="mta-cf-open" href="' + BIT + '" target="_blank" rel="noopener">או לפתוח את הקישור כאן</a></div>' +
        '<a class="mta-cf mta-cf-app" href="' + PAYBOX + '" target="_blank" rel="noopener"><img src="' + IMG + 'paybox.png" alt=""><span><b dir="ltr">PayBox</b></span></a>' +
        '<div class="mta-cf-qr" hidden><img src="' + IMG + 'paybox-qr.png" alt="QR לתשלום ב-PayBox"><span>PayBox עובד רק מהטלפון:<br>סרקו את הקוד במצלמה</span><a class="mta-cf-open" href="' + PAYBOX + '" target="_blank" rel="noopener">או לפתוח את הקישור כאן</a></div>' +
        '<a class="mta-cf" href="' + COFFEE + '" target="_blank" rel="noopener"><img src="' + IMG + 'bmc.png" alt=""><span><b dir="ltr">Buy Me a Coffee</b></span></a>' +
      '</div>' +
      '<button type="button" class="mta-coffee-btn" aria-expanded="false" aria-label="קנו לי קפה"><span class="mta-coffee-i">☕</span><span class="mta-coffee-t">קנו לי קפה</span></button>';
    var btn = a.querySelector(".mta-coffee-btn"), pop = a.querySelector(".mta-coffee-pop");
    /* "X visits in the last week, 0 coffees": the number (all the sites together) comes from GoatCounter's public counter, which must be turned on there
       ("Allow adding visitor counts on your website"). If it can't be read, the regular headline stays */
    var counted = false;
    function visits() {
      var head = a.querySelector(".mta-cf-head");
      if (counted || !head || !window.fetch) return;
      counted = true;
      fetch("https://eliorch.goatcounter.com/counter/TOTAL.json?start=week")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var n = d ? +String(d.count).replace(/\D/g, "") : 0;
          if (!n) return;
          head.innerHTML = '<bdi dir="ltr">' + n.toLocaleString("en-US") + "</bdi> כניסות בשבוע האחרון, אבל 0 קפה 🥲";
          a.querySelector(".mta-cf-sub").hidden = false;
        }).catch(function () {});
    }
    function show(on) { if (on) visits(); pop.hidden = !on; if (!on) [].forEach.call(a.querySelectorAll(".mta-cf-qr"), function (q) { q.hidden = true; }); btn.setAttribute("aria-expanded", on ? "true" : "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); show(pop.hidden); });
    a.querySelector(".mta-cf-x").addEventListener("click", function () { show(false); });
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".mta-cf,.mta-cf-open,.mta-coffee-line a")) popSnooze(POP_ALL, DONATE_DAYS);
    }, true);
    function autoPop() {
      if (!a.isConnected || !pop.hidden || !popDue()) return;
      var f = document.activeElement;
      /* wait while the tab is in the background or the visitor is typing */
      if (document.hidden || (f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))) { setTimeout(autoPop, 3000); return; }
      if (popSnooze(POP_SITE, POP_DAYS)) show(true);
    }
    if (!/\/(ops|issues)\.html$/.test(location.pathname)) setTimeout(autoPop, POP_DELAY);
    /* on a computer the Bit link can't open, so show a QR code to scan with the phone instead */
    /* only phones open the app link directly; computers and tablets (iPad, Android tablets) get the QR */
    [].forEach.call(a.querySelectorAll(".mta-cf-app"), function (l) {
      l.addEventListener("click", function (e) {
        if (phone) return;
        e.preventDefault();
        var qr = l.nextElementSibling, open = qr.hidden;
        [].forEach.call(a.querySelectorAll(".mta-cf-qr"), function (q) { q.hidden = true; });
        qr.hidden = !open;
      });
    });
    /* the bit / PayBox links in the footer behave like the chooser: on a computer or tablet they open it with that QR */
    document.addEventListener("click", function (e) {
      var f = e.target.closest && e.target.closest(".mta-foot-app");
      if (!f || phone) return;
      e.preventDefault(); e.stopImmediatePropagation();
      show(true);
      var qrs = a.querySelectorAll(".mta-cf-qr");
      [].forEach.call(qrs, function (q, i) { q.hidden = i !== +f.dataset.app; });
    });
    document.addEventListener("click", function (e) { if (!a.contains(e.target)) show(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") show(false); });
    document.body.appendChild(a);
    /* sit above anything else pinned to the bottom-left corner (theme switcher, a site's own floating button) */
    function lift() {
      /* other floating corner buttons (dbsum's command store) get the switcher's size too */
      var sw0 = document.querySelector(".mta-theme-float");
      if (sw0 && sw0.offsetHeight) document.querySelectorAll(".palfab").forEach(function (f) {
        f.style.height = sw0.offsetHeight + "px"; f.style.width = sw0.offsetWidth + "px";
        f.style.bottom = (parseFloat(getComputedStyle(sw0).bottom) + sw0.offsetHeight + 8) + "px";
      });
      var top = innerHeight - 14;
      document.querySelectorAll("body *").forEach(function (e) {
        if (e === a || a.contains(e) || e.closest(".mta-menu")) return;
        var st = getComputedStyle(e); if (st.position !== "fixed" || st.display === "none" || st.visibility === "hidden") return;
        var q = e.getBoundingClientRect();
        if (q.width < 2 || q.height < 2 || q.height > 200 || q.left > 260 || q.bottom < innerHeight - 160) return;
        top = Math.min(top, q.top);
      });
      a.style.bottom = Math.round(innerHeight - top + 8) + "px";
      /* same height as the theme switcher below it */
      var sw = document.querySelector(".mta-theme-float");
      var cb = a.querySelector(".mta-coffee-btn");
      if (sw && sw.offsetHeight) { cb.style.height = sw.offsetHeight + "px"; cb.style.width = sw.offsetWidth + "px"; }
    }
    lift(); setTimeout(lift, 900);
    addEventListener("resize", lift);
  }
  function footer() {
    if (document.querySelector(".mta-foot")) return;
    var f = document.createElement("footer");
    f.className = "mta-foot";
    f.setAttribute("dir", "rtl");
    f.innerHTML =
      '<p class="mta-by">נבנה על ידי אליאור חן · <a href="mailto:eliorchen@gmail.com" dir="ltr">eliorchen@gmail.com</a></p>' +
      '<p class="mta-coffee-line">האתר עזר לך? ☕ אפשר לקנות לי קפה: <a class="mta-foot-app" data-app="0" href="' + BIT + '" target="_blank" rel="noopener">bit</a> · <a class="mta-foot-app" data-app="1" href="' + PAYBOX + '" target="_blank" rel="noopener">PayBox</a> · <a href="' + COFFEE + '" target="_blank" rel="noopener">Buy Me a Coffee</a></p>' +
      '<p class="mta-note">האתר נועד לעזור בלמידה ונבנה בעזרת בינה מלאכותית, ולכן ייתכנו בו טעויות. כדאי להצליב עם חומרי הקורס. השימוש באתר הוא באחריות הלומד.</p>';
    f.appendChild(switcher("mta-theme-inline"));
    var host = cfg.footer && document.querySelector(cfg.footer);
    (host || document.body).appendChild(f);
  }

  function topbar() {
    if (!cfg.topbar || document.querySelector(".mta-topbar")) return;
    var b = document.createElement("div");
    b.className = "mta-topbar";
    b.setAttribute("dir", "rtl");
    var h = '<span class="mta-tb-t"></span>' + (C ? '<span class="mta-tb-who">' + esc(C.who) + "</span>" : "");
    cfg.links.split(";").filter(Boolean).forEach(function (l) {
      var p = l.split("|");
      h += '<a href="' + p[1] + '">' + p[0] + "</a>";
    });
    b.innerHTML = h;
    b.querySelector(".mta-tb-t").textContent = (C ? C.icon + " " : "") + cfg.topbar;
    document.body.insertBefore(b, document.body.firstChild);
  }


  /* ---- dark theme: recolor what is actually on screen into a calm dark palette ----
     Follows Material's dark-theme guidance: a dark grey page (not black), off-white text,
     desaturated light accents. Works from the computed colors, so it also handles colors
     that are written directly into a site's pages, and keeps code, pictures and the menus as they are. */
  var DK = { on: false, list: [], seen: new WeakSet(), obs: null, busy: false };
  var SKIP_DARK = ".mta-menu, .mta-menu-btn, .mta-expand, .mta-srch-ov, .mta-srch-fab, .mta-topbar, .mta-theme, .mta-keep, svg, img, video, canvas, picture, iframe, header.top, #nilv, .nil-float, script, style";
  function rgbOf(s) {
    var k = /color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.]+%?))?\s*\)/.exec(s || "");
    if (k) return [+k[1], +k[2], +k[3], k[4] === undefined ? 1 : (k[4].slice(-1) === "%" ? parseFloat(k[4]) / 100 : +k[4])];
    var m = /rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/.exec(s || "");
    if (!m) return null;
    var a = m[4] === undefined ? 1 : (m[4].slice(-1) === "%" ? parseFloat(m[4]) / 100 : +m[4]);
    return [+m[1] / 255, +m[2] / 255, +m[3] / 255, a];
  }
  function lum(c) { var f = function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  function hsl(c) {
    var r = c[0], g = c[1], b = c[2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    return [h, s, l];
  }
  function css(h, s, l, a) { return "hsla(" + Math.round(h * 360) + "," + Math.round(s * 100) + "%," + Math.round(l * 100) + "%," + (a === undefined ? 1 : a) + ")"; }
  function darkBg(c, page) { var x = hsl(c); return css(x[0], x[1] * (x[2] > 0.95 ? 0.15 : 0.45), page ? 0.075 : Math.min(0.2, 0.105 + (1 - x[2]) * 0.9), c[3]); }
  function lightFg(c) { var x = hsl(c); return css(x[0], x[1] * 0.7, Math.max(0.7, Math.min(0.9, 1 - x[2] * 0.55)), c[3]); }
  function darkLine(c) { var x = hsl(c); return css(x[0], x[1] * 0.4, 0.24, c[3]); }
  function fixGradient(g) {
    return g.replace(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g, function (m) { var c = rgbOf(m); return c && lum(c) > 0.45 ? darkBg(c) : m; });
  }
  function paint(el) {
    if (DK.seen.has(el)) return;
    DK.seen.add(el);
    if (el.closest(SKIP_DARK)) {
      if (el.tagName === "svg" || el.tagName === "SVG") svgCard(el);
      return;
    }
    var cs = getComputedStyle(el), set = {};
    var bg = rgbOf(cs.backgroundColor);
    if (bg && bg[3] > 0.05 && lum(bg) > 0.42) set["background-color"] = darkBg(bg, el === document.body || el === root);
    var bi = cs.backgroundImage;
    if (bi && bi.indexOf("gradient") >= 0) { var nb = fixGradient(bi); if (nb !== bi) set["background-image"] = nb; }
    var fg = rgbOf(cs.color);
    if (fg && lum(fg) < 0.3) set.color = lightFg(fg);
    ["top", "right", "bottom", "left"].forEach(function (sd) {
      if (parseFloat(cs["border-" + sd + "-width"]) > 0) { var bc = rgbOf(cs["border-" + sd + "-color"]); if (bc && bc[3] > 0 && lum(bc) > 0.45) set["border-" + sd + "-color"] = darkLine(bc); }
    });
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") set["caret-color"] = "#e7e5e2";
    var keys = Object.keys(set); if (!keys.length) return;
    var orig = {}; keys.forEach(function (k) { orig[k] = [el.style.getPropertyValue(k), el.style.getPropertyPriority(k)]; el.style.setProperty(k, set[k], "important"); });
    DK.list.push([el, orig]);
  }
  function svgCard(el) {
    if (el.closest(".mta-menu, .mta-theme, .mta-topbar, header.top, button, a")) return;
    if (el.ownerSVGElement || !el.getAttribute("viewBox")) return;
    var w = parseFloat(el.getAttribute("width") || "0"); if (w && w < 48) return;
    var orig = { "background-color": [el.style.backgroundColor, ""], "border-radius": [el.style.borderRadius, ""] };
    el.style.setProperty("background-color", "#ebe7df", "important"); el.style.setProperty("border-radius", "10px", "important");
    DK.list.push([el, orig]);
  }
  function unpaint(el) {
    for (var i = DK.list.length - 1; i >= 0; i--) if (DK.list[i][0] === el) {
      var o = DK.list[i][1]; Object.keys(o).forEach(function (k) { if (o[k][0]) el.style.setProperty(k, o[k][0], o[k][1]); else el.style.removeProperty(k); });
      DK.list.splice(i, 1);
    }
    DK.seen.delete(el);
  }
  function paintTree(node) {
    if (node.nodeType !== 1) return;
    paint(node);
    var all = node.getElementsByTagName("*");
    for (var i = 0; i < all.length; i++) paint(all[i]);
  }
  var pending = [];
  function flush() {
    DK.busy = false; var p = pending; pending = [];
    p.forEach(function (n) { if (n.isConnected) paintTree(n); });
  }
  function darkOn() {
    if (DK.on) return; DK.on = true;
    root.style.colorScheme = "dark";
    paint(root); paintTree(document.body);
    root.classList.add("mta-dark-ready");
    DK.obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "attributes") { var el = m.target; if (el.nodeType === 1 && !el.closest(SKIP_DARK)) { unpaint(el); pending.push(el); } }
        else m.addedNodes.forEach(function (n) { if (n.nodeType === 1) pending.push(n); });
      });
      if (pending.length && !DK.busy) { DK.busy = true; requestAnimationFrame(flush); }
    });
    DK.obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-pressed", "open", "hidden"] });
  }
  function darkOff() {
    if (!DK.on) return; DK.on = false;
    if (DK.obs) DK.obs.disconnect();
    DK.list.slice().forEach(function (e) { unpaint(e[0]); });
    DK.list = []; DK.seen = new WeakSet(); root.style.colorScheme = ""; root.classList.remove("mta-dark-ready");
  }
  function applyDark(t) {
    if (t === "dark") { if (document.body) darkOn(); }
    else darkOff();
  }

  var C = COURSES[cfg.course];
  var SRCH_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  /* shared header for every site's home page */
  function hero() {
    if (!cfg.hero || !C || document.querySelector(".mta-hero")) return;
    var old = document.querySelector(cfg.hero); if (!old) return;
    var desc = "";
    var p = old.querySelector("p"); if (p) desc = p.innerHTML;
    root.classList.add("mta-home");
    var h = document.createElement("header");
    h.className = "mta-hero"; h.setAttribute("dir", "rtl");
    var btns = "";
    btns += '<button type="button" class="mta-hero-btn ghost mta-open-search">' + SRCH_ICON + " חיפוש באתר</button>";
    if (C.que) btns += '<a class="mta-hero-btn" href="../' + C.que + '/">📝 לאתר התרגול</a>';
    btns += '<a class="mta-hero-btn ghost" href="../main/">כל הקורסים ←</a>';
    h.innerHTML = '<div class="mta-hero-pill">' + C.sem + " · MTA" + (C.num ? " · " + C.num : "") + "</div>" +
      '<h1><span class="mta-hero-icon" aria-hidden="true">' + C.icon + "</span>" + C.name + "</h1>" +
      '<p class="mta-hero-who">' + C.who + "</p>" + (desc ? '<p class="mta-hero-desc">' + desc + "</p>" : "") +
      '<div class="mta-hero-btns">' + btns + "</div>";
    var at = (cfg.heroAt && document.querySelector(cfg.heroAt)) || old;
    at.parentNode.insertBefore(h, at);
    old.classList.add("mta-hidden");
    if (cfg.heroHide) document.querySelectorAll(cfg.heroHide).forEach(function (e) { e.classList.add("mta-hidden"); });
  }


  /* shared chapter grid on every summary site's home page (built from MENUS; descriptions are read from the site's own old grid) */
  function descFor(href) {
    var all = document.querySelectorAll('a[href="' + href + '"]'), best = "";
    for (var i = 0; i < all.length; i++) {
      var a = all[i], d = "";
      if (a.closest(".mta-menu, .mta-home-grid, .mta-hero, nav, aside, .sidebar, .rail")) continue;
      var p = a.querySelector(".card-desc, p, .desc");
      if (p) d = p.textContent;
      else { var lis = a.querySelectorAll("li"); if (lis.length) d = [].slice.call(lis, 0, 4).map(function (l) { return l.textContent.trim(); }).join(" · "); }
      if (!d) { var sp = a.querySelectorAll(":scope > span"); if (sp.length > 1) d = sp[sp.length - 1].textContent; }
      d = (d || "").replace(/\s+/g, " ").trim();
      if (d.length > best.length) best = d;
    }
    return best;
  }
  function homeGrid() {
    var menu = MENUS[cfg.course], hero = document.querySelector(".mta-hero");
    if (!menu || !hero || document.querySelector(".mta-home-grid")) return;
    var g = document.createElement("div"); g.className = "mta-home-grid"; g.setAttribute("dir", "rtl");
    var h = "";
    menu.forEach(function (grp) {
      h += '<div class="mta-hg-label">' + esc(grp[0]) + '</div><div class="mta-hg-grid">';
      grp[1].forEach(function (it) {
        var m = /^(\S+)\s+·\s+(.*)$/.exec(it[0]), num = m ? m[1] : "", title = m ? m[2] : it[0];
        var d = descFor(it[1]);
        h += '<a class="mta-hg-card" href="' + it[1] + '">' + (num ? '<span class="mta-hg-num">' + (/^\d+$/.test(num) ? "פרק " + num : num) + "</span>" : "") +
          '<span class="mta-hg-title">' + esc(title) + "</span>" + (d ? '<span class="mta-hg-desc">' + esc(d) + "</span>" : "") + "</a>";
      });
      h += "</div>";
    });
    g.innerHTML = h;
    hero.parentNode.insertBefore(g, hero.nextSibling);
    if (cfg.homeHide) document.querySelectorAll(cfg.homeHide).forEach(function (e) { if (!e.closest(".mta-home-grid")) e.classList.add("mta-hidden"); });
  }
  /* ---- the shared side menu ---- */
  function here() {
    var f = location.pathname.split("/").pop() || "index.html";
    return f;
  }
  function hrefOf(u) { return u.charAt(0) === "#" && here() !== "index.html" ? "index.html" + u : u; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function currentItem(menu) {
    var f = here(), h = location.hash, best = null;
    menu.forEach(function (g) { g[1].forEach(function (top) { (Array.isArray(top[2]) ? top[2] : [top]).forEach(function (it) {   /* a split chapter: [label, href, [[part], ...]] */
      if (it[1].charAt(0) === "#") { if (h && (h === it[1] || (document.querySelector(h) && document.querySelector(h).closest && document.querySelector(h).closest("section.chapter") && "#" + document.querySelector(h).closest("section.chapter").id === it[1]))) best = it; }
      else if (it[1] === f) best = it;
    }); }); });
    return best;
  }
  function secsOf(it) {
    if (!it) return [];
    var scope = it[1].charAt(0) === "#" ? document.querySelector(it[1]) : (document.querySelector("main") || document.body);
    if (!scope) return [];
    function pick(sel) {
      var out = [];
      scope.querySelectorAll(sel).forEach(function (h) {
        if (h.closest(".mta-menu, .mta-hero, .box, details") || h.offsetParent === null && it[1].charAt(0) !== "#") return;
        var c = h.cloneNode(true);   /* "4.1" + "Title" → "4.1 Title" */
        c.querySelectorAll(".num, .sec").forEach(function (s) { s.textContent = s.textContent.trim() + " "; });
        var t = c.textContent.replace(/\s+/g, " ").trim(); if (t) out.push([t, "#" + h.id]);
      });
      return out;
    }
    /* headings without an id get one, so every page can list (and scroll-spy) its sections */
    var k = 0;
    scope.querySelectorAll("h2:not([id]):not(.chapter), h3:not([id])").forEach(function (h) {
      if (h.closest(".mta-menu, .mta-hero, .box, details")) return;
      do { k++; } while (document.getElementById("sec-" + k));
      h.id = "sec-" + k;
    });
    /* sections are the h2s; a page whose only h2 is its chapter title (cryptosum) keeps its sections in h3 */
    var out = pick("h2[id]:not(.chapter)");
    return out.length ? out : pick("h3[id]");
  }
  var SUMMARY_FAMS = { ind: 1, rail: 1, os: 1, db: 1, cr: 1 };   /* the side menu belongs to summary sites only */
  function buildMenu() {
    var menu = SUMMARY_FAMS[cfg.fam] && MENUS[cfg.course];
    if (!menu || !C) return;
    var nav = document.querySelector(".mta-menu");
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "mta-menu"; nav.setAttribute("dir", "rtl"); nav.setAttribute("aria-label", "תפריט הקורס");
      document.body.appendChild(nav);
      root.classList.add("mta-has-menu");
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "mta-menu-btn"; btn.innerHTML = "☰ תפריט";
      btn.addEventListener("click", function () { root.classList.toggle("mta-menu-open"); });
      document.body.appendChild(btn);
      var scrim = document.createElement("div"); scrim.className = "mta-scrim";
      scrim.addEventListener("click", function () { root.classList.remove("mta-menu-open"); });
      document.body.appendChild(scrim);
      nav.addEventListener("click", function (e) {
        if (e.target.closest(".mta-collapse")) { setCollapsed(true); return; }
        if (e.target.closest("a")) root.classList.remove("mta-menu-open");
      });
      var ex = document.createElement("button");
      ex.type = "button"; ex.className = "mta-expand"; ex.innerHTML = "☰ תפריט"; ex.title = "פתיחת התפריט";
      ex.addEventListener("click", function () { setCollapsed(false); });
      document.body.appendChild(ex);
      var c0 = false; try { c0 = localStorage.getItem(CKEY) === "1"; } catch (e) {}
      if (c0) root.classList.add("mta-menu-collapsed");
    }
    var cur = currentItem(menu), homeHref = cfg.course === "comp" ? hrefOf("#home") : "index.html";
    var isHome = !cur && (here() === "index.html" || (cfg.course === "comp" && (!location.hash || location.hash === "#home")));
    var h = '<div class="mta-menu-top"><div class="mta-menu-head"><a class="mta-menu-brand" href="' + homeHref + '" title="לדף הבית של הקורס"><span class="mta-brand-icon" aria-hidden="true">' + C.icon + "</span><span>" + esc(C.name) + "</span></a>" +
      '<span class="mta-menu-tools"><button type="button" class="mta-menu-srch mta-open-search" title="חיפוש באתר (Ctrl+K)" aria-label="חיפוש באתר">' + SRCH_ICON + "</button>" +
      '<button type="button" class="mta-collapse" title="קיפול התפריט" aria-label="קיפול התפריט">⇥</button></span></div>' +
      '<div class="mta-menu-who">' + esc(C.who) + "</div>" +
      '<div class="mta-menu-meta">' + esc(C.sem) + " · MTA" + (C.num ? " · " + C.num : "") + "</div>";
    h += '</div><div class="mta-menu-scroll">';   /* the top stays put; only the list below scrolls */
    h += '<a class="mta-menu-item' + (isHome ? " on" : "") + '" href="' + homeHref + '">דף הבית של הקורס</a>';
    menu.forEach(function (g) {
      h += '<div class="mta-menu-group">' + esc(g[0]) + "</div>";
      function item(it, cls) {
        var on = it === cur;
        h += '<a class="mta-menu-item' + cls + (on ? " on" : "") + '" href="' + hrefOf(it[1]) + '">' + esc(it[0]) + "</a>";
        if (on) {
          var ss = secsOf(it);
          if (ss.length) h += '<div class="mta-menu-secs">' + ss.map(function (s) { return '<a href="' + s[1] + '">' + esc(s[0]) + "</a>"; }).join("") + "</div>";
        }
      }
      g[1].forEach(function (it) {
        if (!Array.isArray(it[2])) { item(it, ""); return; }
        /* a chapter split into parts: the parent, and its parts nested under it while you are in one of them */
        var open = it[2].indexOf(cur) >= 0;
        h += '<a class="mta-menu-item mta-menu-parent' + (open ? " open" : "") + '" href="' + hrefOf(it[1]) + '">' + esc(it[0]) + "</a>";
        if (open) {
          h += '<div class="mta-menu-kids">';
          it[2].forEach(function (k) { item(k, " mta-menu-kid"); });
          h += "</div>";
        }
      });
    });
    if (C.que) h += '<a class="mta-menu-que" href="../' + C.que + '/">📝 לאתר התרגול</a>';
    h += '<a class="mta-side-home" href="../main/"><span aria-hidden="true">🏠</span> כל הקורסים</a></div>';
    nav.innerHTML = h;
    var sc = menuScroller(nav), on = nav.querySelector(".mta-menu-item.on");
    if (on && on.offsetTop > sc.clientHeight - 80) sc.scrollTop = on.offsetTop - 120;
    exerciseLink(cur);
    spy();
  }
  function menuScroller(nav) { return nav.querySelector(".mta-menu-scroll") || nav; }
  /* scroll-spy: mark the section you are reading in the side menu, and keep it in view */
  var spyOn = false, spyQ = false;
  function spyUpdate() {
    spyQ = false;
    var nav = document.querySelector(".mta-menu"); if (!nav) return;
    var links = [].slice.call(nav.querySelectorAll(".mta-menu-secs a[href^='#']"));
    if (!links.length) return;
    var cur = null, line = Math.min(140, innerHeight * 0.3);
    links.forEach(function (a) {
      var t = null; try { t = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))); } catch (e) {}
      if (!t || t.offsetParent === null) return;
      if (t.getBoundingClientRect().top - line <= 0) cur = a;
    });
    if (!cur && scrollY < 40) cur = null;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = links[links.length - 1];
    links.forEach(function (a) { a.classList.toggle("on", a === cur); });
    if (cur) {
      var sc = menuScroller(nav), r = cur.getBoundingClientRect(), n = sc.getBoundingClientRect();
      if (r.top < n.top + 60 || r.bottom > n.bottom - 40) sc.scrollTop += r.top - n.top - sc.clientHeight / 2;
    }
  }
  function spy() {
    if (!spyOn) {
      spyOn = true;
      addEventListener("scroll", function () { if (!spyQ) { spyQ = true; requestAnimationFrame(spyUpdate); } }, { passive: true });
      addEventListener("resize", function () { if (!spyQ) { spyQ = true; requestAnimationFrame(spyUpdate); } });
    }
    spyUpdate();
  }
  /* fold the side menu away (desktop) and bring it back; remembered per browser */
  var CKEY = "mta-menu-collapsed";
  function setCollapsed(on) {
    if (on && window.matchMedia && window.matchMedia("(max-width:900px)").matches) { root.classList.remove("mta-menu-open"); return; }
    root.classList.toggle("mta-menu-collapsed", on);
    try { localStorage.setItem(CKEY, on ? "1" : "0"); } catch (e) {}
  }
  /* at the end of a chapter page: a pointer to that chapter's exercise */
  function exerciseLink(cur) {
    if (!cur || !cur[2] || document.querySelector(".mta-ex-link")) return;
    /* a chapter split into parts: the exercise belongs to the whole chapter, so it is offered only after its last part */
    var notLast = false;
    (MENUS[cfg.course] || []).forEach(function (g) { g[1].forEach(function (it) {
      if (Array.isArray(it[2]) && it[2].indexOf(cur) >= 0 && it[2][it[2].length - 1] !== cur) notLast = true;
    }); });
    if (notLast) return;
    var host = document.querySelector("main .wrap") || document.querySelector("main"); if (!host) return;
    var a = document.createElement("a");
    a.className = "mta-ex-link"; a.href = cur[2];
    a.innerHTML = "<b>✎ סיימת את הפרק?</b> <span>לתרגיל של הפרק, עם שאלות ופתרונות ←</span>";
    host.appendChild(a);
  }
  /* previous / next chapter, in the order of the shared menu (one look on every summary site) */
  function pagerLabel(t) { var m = /^(\d+)\s+·\s+(.*)$/.exec(t); return m ? "פרק " + m[1] + " · " + m[2] : t; }
  function pagerHtml(prev, next) {
    var h = "";
    if (prev) h += '<a class="prev" href="' + hrefOf(prev[1]) + '"><span class="dir">→ הקודם</span><span class="nm">' + esc(pagerLabel(prev[0])) + "</span></a>";
    if (next) h += '<a class="next" href="' + hrefOf(next[1]) + '"><span class="dir">הבא ←</span><span class="nm">' + esc(pagerLabel(next[0])) + "</span></a>";
    return h;
  }
  function pagers() {
    var menu = SUMMARY_FAMS[cfg.fam] && MENUS[cfg.course]; if (!menu) return;
    var flat = []; menu.forEach(function (g) { g[1].forEach(function (it) {   /* split chapters: walk their parts in order */
      if (Array.isArray(it[2])) it[2].forEach(function (k) { flat.push(k); }); else flat.push(it);
    }); });
    document.querySelectorAll(".pager:not(.mta-pager), .chap-nav").forEach(function (e) { if (!e.closest(".mta-menu")) e.classList.add("mta-hidden"); });
    function place(host, it, before) {
      var i = flat.indexOf(it); if (i < 0 || !host) return;
      var nav = host.querySelector(":scope > .mta-pager");
      if (!nav) { nav = document.createElement("nav"); nav.className = "mta-pager"; nav.setAttribute("aria-label", "מעבר בין פרקים"); }
      nav.innerHTML = pagerHtml(flat[i - 1], flat[i + 1]);
      if (before && before.parentNode === host) host.insertBefore(nav, before); else if (nav.parentNode !== host) host.appendChild(nav);
    }
    /* one-page courses (computability): every chapter section gets its own */
    flat.forEach(function (it) {
      if (it[1].charAt(0) !== "#") return;
      var sec = document.querySelector(it[1]); if (!sec || !sec.matches("section, .chapter")) return;
      var old = sec.querySelector(":scope > .pager"); place(sec, it, old);
    });
    var cur = currentItem(menu);
    if (!cur || cur[1].charAt(0) === "#") return;
    var old = document.querySelector(".mta-hidden.pager, .mta-hidden.chap-nav");
    var host = old ? old.parentNode : (document.querySelector("main .wrap") || document.querySelector("main") || document.querySelector(".wrap"));
    place(host, cur, old);
    var ex = document.querySelector(".mta-ex-link"), nav = host && host.querySelector(":scope > .mta-pager");
    if (ex && nav && ex.parentNode === host) host.insertBefore(ex, nav);
  }
  /* databases: a short <code class="xp"> is either math (σ, π, A→B) or a bit of SQL; SQL keeps the code font */
  var SQL_RE = /\b(select|from|where|group\s+by|order\s+by|having|insert|update|delete|create|join|distinct|values|union|intersect|except|exists|count|avg|like|between)\b/i;
  function markSql(scope) {
    if (cfg.fam !== "db") return;
    (scope || document).querySelectorAll("code.xp:not(.mta-sql)").forEach(function (c) { if (SQL_RE.test(c.textContent)) c.classList.add("mta-sql"); });
  }
  function watchSql() {
    if (cfg.fam !== "db" || !window.MutationObserver) return;
    var t = 0;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { markSql(); }, 80); }).observe(document.body, { childList: true, subtree: true });
  }
  function hideOld() {
    var sel = OLD_MENU[cfg.fam]; if (!sel || !SUMMARY_FAMS[cfg.fam] || !MENUS[cfg.course]) return;
    document.querySelectorAll(sel).forEach(function (e) { e.classList.add("mta-old-menu"); });
  }
  var WKEY = "mta-side-w";
  function resizer() {
    var nav = document.querySelector(".mta-menu"); if (!nav || document.querySelector(".mta-resize")) return;
    var w = 0; try { w = +localStorage.getItem(WKEY) || 0; } catch (e) {}
    if (w) root.style.setProperty("--mta-side-w", w + "px");
    var h = document.createElement("div");
    h.className = "mta-resize"; h.title = "גררו כדי לשנות את רוחב התפריט · לחיצה כפולה מחזירה לרוחב הרגיל";
    h.setAttribute("role", "separator"); h.setAttribute("aria-orientation", "vertical"); h.tabIndex = 0;
    document.body.appendChild(h);
    function setW(x) {
      x = Math.max(220, Math.min(520, Math.round(x)));
      root.style.setProperty("--mta-side-w", x + "px");
      try { localStorage.setItem(WKEY, x); } catch (e) {}
    }
    h.addEventListener("pointerdown", function (e) {
      e.preventDefault(); h.setPointerCapture(e.pointerId); root.classList.add("mta-resizing");
      function mv(ev) { setW(innerWidth - ev.clientX); }
      function up() { h.removeEventListener("pointermove", mv); h.removeEventListener("pointerup", up); root.classList.remove("mta-resizing"); }
      h.addEventListener("pointermove", mv); h.addEventListener("pointerup", up);
    });
    h.addEventListener("dblclick", function () { root.style.removeProperty("--mta-side-w"); try { localStorage.removeItem(WKEY); } catch (e) {} });
    h.addEventListener("keydown", function (e) {
      var cur = nav.getBoundingClientRect().width;
      if (e.key === "ArrowLeft") { setW(cur + 20); e.preventDefault(); }
      if (e.key === "ArrowRight") { setW(cur - 20); e.preventDefault(); }
    });
  }
  /* code and answer boxes grow with their content instead of scrolling inside */
  function autoGrow(ta) {
    if (ta.closest(".mta-fb") || ta.offsetParent === null) return;
    ta.style.overflowY = "hidden"; ta.style.height = "auto"; ta.style.height = (ta.scrollHeight + 4) + "px";
  }
  function growAll() { document.querySelectorAll("textarea").forEach(autoGrow); }
  document.addEventListener("input", function (e) { if (e.target.tagName === "TEXTAREA") autoGrow(e.target); });
  ["change", "click"].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(growAll, 60); }); });

  function osqBrand() {
    var b = cfg.fam === "osq" && C && document.querySelector("header.top .brand");
    if (b && !b.querySelector(".mta-brand-icon")) b.insertAdjacentHTML("afterbegin", '<span class="mta-brand-icon" aria-hidden="true">' + C.icon + "</span>");
  }

  /* site-wide search: every summary site with a menu gets it; the pages to search are the menu's pages */
  function searchBoot() {
    var menu = SUMMARY_FAMS[cfg.fam] && MENUS[cfg.course];
    if (!menu || !C || window.MTASearch || document.querySelector("script[src*='site-search.js']")) return;
    var pages = [{ href: "index.html", label: "דף הבית" }];
    menu.forEach(function (g) { g[1].forEach(function (it) { pages.push({ href: it[1].charAt(0) === "#" ? "index.html" : it[1], label: it[0] }); }); });
    window.MTA_SITE = { course: cfg.course, name: C.name, pages: pages };
    var base = me && me.src ? me.src.replace(/site-theme\.js.*$/, "") : "../main/";
    var s = document.createElement("script"); s.src = base + "site-search.js"; document.body.appendChild(s);
  }
  /* ---- browser tab: one notebook icon ("מחברת") in the course color, and the title "topic · course | מחברת" ---- */
  var BRAND = "מחברת", origTitle = document.title;
  function favicon() {
    var c = (getComputedStyle(document.documentElement).getPropertyValue("--mta-acc") || "").trim() || "#44403c";
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="3" width="23" height="26" rx="4" fill="' + c + '"/>' +
      '<g fill="#fff"><rect x="22" y="6.5" width="7" height="2.6" rx="1.3"/><rect x="22" y="12.3" width="7" height="2.6" rx="1.3"/>' +
      '<rect x="22" y="18.1" width="7" height="2.6" rx="1.3"/><rect x="22" y="23.9" width="7" height="2.6" rx="1.3"/><rect x="8" y="9" width="10" height="3" rx="1"/></g></svg>';
    document.querySelectorAll('link[rel~="icon"]').forEach(function (l) { l.parentNode.removeChild(l); });
    var l = document.createElement("link"); l.rel = "icon"; l.type = "image/svg+xml";
    l.href = "data:image/svg+xml," + encodeURIComponent(svg);
    document.head.appendChild(l);
  }
  function tabTitle() {
    var first = origTitle.split(/\s+[—–|·-]\s+|\s*\|\s*/)[0].trim(), topic = first;
    var menu = SUMMARY_FAMS[cfg.fam] && MENUS[cfg.course];
    if (menu) {
      var cur = currentItem(menu);
      if (cur) topic = cur[0].replace(/^\S+\s+·\s+/, "");
      else if (here() === "index.html" && (cfg.course !== "comp" || !location.hash || location.hash === "#home")) topic = "דף הבית";
    } else if (C && C.que && location.pathname.indexOf("/" + C.que + "/") > -1 && here() === "index.html") topic = "תרגול";
    var parts = [];
    if (topic && (!C || topic !== C.short)) parts.push(topic);
    if (C && C.short) parts.push(C.short);
    document.title = (parts.length ? parts.join(" · ") + " | " : "") + BRAND;
  }
  function boot() {
    osqBrand();
    hero();
    homeGrid();
    hideOld();
    buildMenu();
    pagers();
    markSql(); watchSql();
    searchBoot();
    resizer();
    topbar();
    footer();
    if (!document.querySelector(".mta-theme-float")) document.body.appendChild(switcher("mta-theme-float"));
    coffee();
    set(get());
    favicon();
    tabTitle();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  /* single-page apps that re-render their main view: put the footer back if it was wiped */
  window.addEventListener("hashchange", function () { setTimeout(function () { footer(); coffee(); buildMenu(); tabTitle(); growAll(); }, 60); });
  window.addEventListener("load", function () { growAll(); setTimeout(growAll, 800); });
  window.MTATheme = { set: set, get: get, footer: footer };
})();
