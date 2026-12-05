// ==========================================
// اِقْتِفَاء | البيانات الرئيسية
// ==========================================

const stations = [

{
name:"غزوة الأبواء (ودّان)",
place:"ودّان • السنة الثانية للهجرة",
story:"كانت من أوائل خروج النبي ﷺ في مغازيه. لم يقع فيها قتال، وعُقد فيها حلف مع بني ضمرة.",
lesson:"التخطيط وبناء العلاقات",
q:"هل وقع قتال في غزوة الأبواء؟",
a:["نعم، قتال شديد","لا، لم يقع قتال","كانت في مكة"],
correct:1,
why:"لم يقع قتال في غزوة الأبواء."
},

{
name:"غزوة بواط",
place:"ناحية رضوى • السنة الثانية للهجرة",
story:"خرج النبي ﷺ في هذه الغزوة لاعتراض عير لقريش، ثم عاد المسلمون دون قتال.",
lesson:"الاستعداد وحسن التدبير",
q:"ما النتيجة العامة لغزوة بواط؟",
a:["وقوع معركة كبيرة","عاد المسلمون دون قتال","فتح مكة"],
correct:1,
why:"عاد المسلمون دون وقوع قتال."
},

{
name:"غزوة سفوان (بدر الأولى)",
place:"ناحية بدر • السنة الثانية للهجرة",
story:"خرج النبي ﷺ في طلب كرز بن جابر الفهري بعد إغارته على مراعي المدينة. وتُعرف هذه الغزوة ببدر الأولى.",
lesson:"حماية المجتمع",
q:"بماذا تُعرف غزوة سفوان أيضًا؟",
a:["بدر الأولى","بدر الموعد","غزوة تبوك"],
correct:0,
why:"تُعرف غزوة سفوان باسم بدر الأولى."
},

{
name:"غزوة العُشيرة",
place:"العُشيرة • السنة الثانية للهجرة",
story:"خرج النبي ﷺ في هذه الغزوة في طريقه إلى ناحية ينبع، ولم يقع قتال.",
lesson:"الصبر والثبات",
q:"هل شهدت غزوة العشيرة قتالًا؟",
a:["نعم","لا"],
correct:1,
why:"لم يقع قتال في غزوة العشيرة."
},

{
name:"غزوة بدر الكبرى",
place:"بدر • رمضان، السنة الثانية للهجرة",
story:"كانت بدر أول مواجهة كبرى بين المسلمين وقريش، وانتهت بنصر المسلمين.",
lesson:"الثقة بالله والثبات",
q:"في أي شهر وقعت غزوة بدر الكبرى؟",
a:["رمضان","شوال","ذي الحجة"],
correct:0,
why:"وقعت غزوة بدر الكبرى في شهر رمضان."
},

{
name:"غزوة بني سُليم (الكُدر)",
place:"ماء الكدر • السنة الثانية للهجرة",
story:"خرج النبي ﷺ إلى ديار بني سليم بعد ورود أخبار عن تجمعهم، فعاد المسلمون دون وقوع قتال.",
lesson:"التحقق والاستعداد",
q:"ما الذي حدث في غزوة بني سليم بالكدر؟",
a:["لم يقع قتال","تم فتح خيبر","وقعت عند مكة"],
correct:0,
why:"لم يقع قتال في هذه الغزوة."
},

{
name:"غزوة السَّويق",
place:"نواحي المدينة • السنة الثانية للهجرة",
story:"كانت بعد بدر، وخرج النبي ﷺ في طلب أبي سفيان ومن معه، ثم عاد المسلمون دون إدراكهم.",
lesson:"اليقظة وحماية المدينة",
q:"متى كانت غزوة السويق؟",
a:["قبل الهجرة","بعد بدر الكبرى","بعد فتح مكة"],
correct:1,
why:"كانت غزوة السويق بعد بدر الكبرى."
},

{
name:"غزوة ذي أَمَر (غطفان)",
place:"نجد • السنة الثالثة للهجرة",
story:"خرج النبي ﷺ بعد ورود أخبار عن تجمع من غطفان، ولم يقع قتال.",
lesson:"الحذر وحسن القيادة",
q:"إلى أي جهة كانت غزوة ذي أمر؟",
a:["نجد","الشام","اليمن"],
correct:0,
why:"كانت في ناحية نجد."
},

{
name:"غزوة بُحران",
place:"بُحران • السنة الثالثة للهجرة",
story:"خرج النبي ﷺ إلى ناحية بحران بعد أخبار عن تجمع، ثم عاد إلى المدينة دون قتال.",
lesson:"التثبت قبل اتخاذ القرار",
q:"كيف انتهت غزوة بحران؟",
a:["بصلح الحديبية","بالعودة دون قتال","بفتح الطائف"],
correct:1,
why:"عاد المسلمون دون وقوع قتال."
},

{
name:"غزوة أُحد",
place:"جبل أُحد • السنة الثالثة للهجرة",
story:"وقعت أُحد قرب المدينة. وفيها دروس عن أهمية الالتزام بالتوجيهات والصبر والتعلم من نتائج القرارات.",
lesson:"الالتزام والتعلم من التجربة",
q:"ما الدرس الذي تؤكده أحداث أُحد؟",
a:["ترك مواقع المسؤولية","أهمية الالتزام بالتوجيهات","عدم التخطيط"],
correct:1,
why:"من أبرز الدروس أهمية الثبات والالتزام بالتوجيهات."
},

{
name:"غزوة حمراء الأسد",
place:"حمراء الأسد • السنة الثالثة للهجرة",
story:"خرج النبي ﷺ بالمسلمين عقب أُحد لإظهار القوة واليقظة.",
lesson:"الشجاعة ورفع المعنويات",
q:"جاءت حمراء الأسد بعد أي غزوة؟",
a:["بدر","أُحد","خيبر"],
correct:1,
why:"جاءت بعد غزوة أُحد."
},

{
name:"غزوة بني النضير",
place:"نواحي المدينة • السنة الرابعة للهجرة",
story:"كانت أحداث بني النضير في المدينة وما حولها، وانتهت بإجلائهم بعد نقض العهد.",
lesson:"الوفاء بالعهود",
q:"ما القيمة التي تبرزها هذه المحطة؟",
a:["الوفاء بالعهود","إهمال الاتفاقات","التسرع"],
correct:0,
why:"تبرز أهمية العهود."
},

{
name:"غزوة ذات الرِّقاع",
place:"نجد • السنة الرابعة أو الخامسة للهجرة",
story:"تذكر كتب السيرة خروج النبي ﷺ إلى نجد في غزوة ذات الرقاع، وترتبط بها روايات صلاة الخوف.",
lesson:"المحافظة على الصلاة",
q:"بأي حكم فقهي ارتبطت ذات الرقاع؟",
a:["صلاة الاستسقاء","صلاة الخوف","صلاة العيد"],
correct:1,
why:"ارتبطت ذات الرقاع بذكر صلاة الخوف."
},

{
name:"غزوة بدر الموعد",
place:"بدر • السنة الرابعة للهجرة",
story:"خرج المسلمون إلى بدر في الموعد الذي كان قد ضُرب بعد أُحد، لكن قريشًا لم تخرج للمواجهة.",
lesson:"الوفاء بالموعد",
q:"لماذا سميت بدر الموعد؟",
a:["لأنها في موسم الحج","لأنها ارتبطت بموعد سابق","لأنها وقعت ليلًا"],
correct:1,
why:"ارتبطت بموعد حدده الطرفان بعد أُحد."
},

{
name:"غزوة دومة الجندل",
place:"دومة الجندل • السنة الخامسة للهجرة",
story:"خرج النبي ﷺ إلى دومة الجندل بعد ورود أخبار عن تجمع وتهديد للطريق.",
lesson:"تأمين الطرق",
q:"ما الهدف العام من الخروج إلى دومة الجندل؟",
a:["حماية الطرق ومواجهة التهديد","زيارة البحر","فتح الأندلس"],
correct:0,
why:"ارتبطت الغزوة بتأمين المنطقة والطريق."
},

{
name:"غزوة بني المصطلق (المريسيع)",
place:"المريسيع • السنة الخامسة أو السادسة للهجرة",
story:"وقعت هذه الغزوة عند ماء المريسيع، وتُعرف أيضًا بغزوة بني المصطلق.",
lesson:"التثبت وحفظ اللسان",
q:"ما الاسم الآخر لغزوة بني المصطلق؟",
a:["المريسيع","الكدر","السويق"],
correct:0,
why:"تُعرف أيضًا بغزوة المريسيع."
},

{
name:"غزوة الخندق (الأحزاب)",
place:"المدينة المنورة • السنة الخامسة للهجرة",
story:"اجتمعت أحزاب من قريش وغيرها لحصار المدينة، فحفر المسلمون خندقًا لحمايتها، وكانت فكرة الخندق من اقتراح سلمان الفارسي رضي الله عنه.",
lesson:"الشورى والابتكار",
q:"من الصحابي الذي أشار بحفر الخندق؟",
a:["بلال بن رباح","سلمان الفارسي","أبو هريرة"],
correct:1,
why:"أشار سلمان الفارسي رضي الله عنه بحفر الخندق."
},

{
name:"غزوة بني قريظة",
place:"المدينة المنورة • السنة الخامسة للهجرة",
story:"جاءت أحداث بني قريظة عقب غزوة الأحزاب.",
lesson:"المسؤولية والعهود",
q:"عقب أي غزوة وقعت أحداث بني قريظة؟",
a:["الأحزاب","حنين","تبوك"],
correct:0,
why:"جاءت عقب غزوة الأحزاب."
},

{
name:"غزوة بني لِحيان",
place:"عُسفان • السنة السادسة للهجرة",
story:"خرج النبي ﷺ إلى بني لحيان في سياق أحداث متصلة بما وقع من اعتداء على بعض المسلمين.",
lesson:"حفظ الحقوق",
q:"إلى من كانت الغزوة متجهة؟",
a:["بني لحيان","بني النضير","ثقيف"],
correct:0,
why:"كانت الغزوة متجهة إلى بني لحيان."
},

{
name:"غزوة ذي قَرَد",
place:"قرب المدينة • السنة السادسة للهجرة",
story:"تُعرف كذلك بغزوة الغابة، ووقعت بعد اعتداء على لقاح النبي ﷺ.",
lesson:"حماية الممتلكات",
q:"ما الاسم الآخر لغزوة ذي قرد؟",
a:["غزوة الغابة","غزوة العشيرة","غزوة تبوك"],
correct:0,
why:"تُعرف أيضًا بغزوة الغابة."
},

{
name:"غزوة خيبر",
place:"خيبر • السنة السابعة للهجرة",
story:"كانت خيبر في السنة السابعة للهجرة، وانتهت بفتح حصونها.",
lesson:"الصبر وحسن التدبير",
q:"في أي سنة هجرية كان فتح خيبر؟",
a:["السنة الثانية","السنة الخامسة","السنة السابعة"],
correct:2,
why:"كان فتح خيبر في السنة السابعة للهجرة."
},

{
name:"فتح مكة",
place:"مكة المكرمة • السنة الثامنة للهجرة",
story:"دخل النبي ﷺ مكة في السنة الثامنة للهجرة، وكان الفتح حدثًا عظيمًا في السيرة. ومن أبرز معانيه العفو والرحمة.",
lesson:"العفو والتواضع",
q:"ما القيمة التي اشتهر بها موقف النبي ﷺ يوم فتح مكة؟",
a:["الانتقام","العفو والرحمة","التفاخر"],
correct:1,
why:"من أعظم معاني فتح مكة العفو والرحمة."
},

{
name:"غزوة حُنين",
place:"وادي حنين • السنة الثامنة للهجرة",
story:"وقعت حنين بعد فتح مكة، وواجه المسلمون فيها هوازن وثقيف.",
lesson:"التوكل وعدم الاغترار بالكثرة",
q:"ما الدرس الذي تبرزه أحداث حنين؟",
a:["الاغترار بالكثرة","أن النصر من عند الله","ترك الأخذ بالأسباب"],
correct:1,
why:"تذكر أحداث حنين بأن النصر من عند الله."
},

{
name:"غزوة الطائف",
place:"الطائف • السنة الثامنة للهجرة",
story:"جاءت غزوة الطائف عقب حنين، وتوجه المسلمون إلى حصون ثقيف.",
lesson:"الصبر والتروي",
q:"عقب أي غزوة كانت غزوة الطائف؟",
a:["حنين","بدر","أُحد"],
correct:0,
why:"جاءت عقب حنين."
},

{
name:"غزوة تبوك",
place:"تبوك • السنة التاسعة للهجرة",
story:"كانت غزوة تبوك آخر غزوات النبي ﷺ، وخرج المسلمون في ظروف شديدة من الحر وقلة الزاد، وعُرفت أيضًا بغزوة العسرة.",
lesson:"البذل والصبر في الشدائد",
q:"بماذا تعرف غزوة تبوك أيضًا؟",
a:["غزوة الفرقان","غزوة العسرة","غزوة الغابة"],
correct:1,
why:"تُعرف غزوة تبوك بغزوة العسرة."
}

];


// ==========================================
// إعدادات الموقع والتخزين
// ==========================================

const $ = id => document.getElementById(id);

function digits(number) {
    return String(number).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
}

function loadData(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

let completed = loadData("iqtifaCompleted", []);
let score = loadData("iqtifaScore", 0);
let gamesCompleted = loadData("iqtifaGames", 0);
let correctAnswers = loadData("iqtifaCorrect", 0);
let totalAnswers = loadData("iqtifaTotal", 0);

let currentIndex = 0;
let soundOn = false;
let audioCtx = null;

function saveData() {

    localStorage.setItem("iqtifaCompleted", JSON.stringify(completed));

    localStorage.setItem("iqtifaScore", String(score));

    localStorage.setItem("iqtifaGames", String(gamesCompleted));

    localStorage.setItem("iqtifaCorrect", String(correctAnswers));

    localStorage.setItem("iqtifaTotal", String(totalAnswers));

}


// ==========================================
// الخريطة
// ==========================================

const positions = [

    [12,84],[27,75],[43,87],[61,77],[81,84],
    [88,64],[70,59],[51,66],[31,56],[13,48],
    [25,36],[43,43],[62,34],[82,43],[88,22],
    [68,17],[47,23],[27,17],[12,27],[36,8],
    [55,8],[74,8],[91,9],[92,53],[51,91]

];


function renderMap() {

    const nodes = $("mapNodes");

    nodes.innerHTML = "";

    stations.forEach((station, index) => {

        const done = completed.includes(index);

        const available =
            index === 0 || completed.includes(index - 1);

        const [x, y] = positions[index];

        const button = document.createElement("button");

        button.className = "node";

        if (done) {
            button.classList.add("done");
        } else if (available) {
            button.classList.add("available");
        }

        button.style.left = x + "%";

        button.style.top = y + "%";

        button.textContent = digits(index + 1);

        button.disabled = !available;

        button.title = station.name;

        button.addEventListener("click", () => openStation(index));

        nodes.appendChild(button);

        const label = document.createElement("span");

        label.className = "node-label";

        label.style.left = x + "%";

        label.style.top = `calc(${y}% + 25px)`;

        label.textContent = station.name.replace("غزوة ", "");

        nodes.appendChild(label);

    });

    updateStats();

}


function updateStats() {

    const count = completed.length;

    const percentage = Math.round(count / 25 * 100);

    $("topProgress").textContent =
        `${digits(count)} / ٢٥`;

    $("topProgressBar").style.width = percentage + "%";

    $("scoreValue").textContent = digits(score);

    $("panelCompleted").textContent =
        `${digits(count)} / ٢٥`;

    $("panelBadges").textContent =
        `${digits(count)} ✦`;

    $("statCompleted").textContent = digits(count);

    $("statScore").textContent = digits(score);

    $("statGames").textContent = digits(gamesCompleted);

    const accuracy = totalAnswers === 0
        ? 0
        : Math.round(correctAnswers / totalAnswers * 100);

    $("statAccuracy").textContent = digits(accuracy) + "%";

    if (count === 25) {

        $("progressMessage").textContent =
            "رائع! أكملت جميع محطات السيرة. أنت مستكشف متميز!";

    } else if (count === 0) {

        $("progressMessage").textContent =
            "رحلتك المعرفية تبدأ بخطوة صغيرة.";

    } else {

        $("progressMessage").textContent =
            `أنجزت ${digits(count)} محطة من أصل ٢٥. واصل اكتشاف الأثر.`;

    }

    $("continueBtn").textContent =
        count === 25
            ? "شاهد إنجازك ✦"
            : count === 0
                ? "اكتشف أول محطة ←"
                : "تابع من المحطة التالية ←";

}


// ==========================================
// محطات السيرة
// ==========================================

function openStation(index) {

    if (index > 0 && !completed.includes(index - 1)) {

        toast("أكمل المحطة السابقة أولًا.");

        return;

    }

    currentIndex = index;

    const station = stations[index];

    $("modalStep").textContent =
        `المحطة ${digits(index + 1)} من ٢٥`;

    $("modalBar").style.width =
        ((index + 1) / 25 * 100) + "%";

    $("modalContent").innerHTML = `

        <div class="modal-number">
            ✦ مِنْ مَحَطَّاتِ السِّيرَة ✦
        </div>

        <h2 id="modalTitle">${station.name}</h2>

        <div class="location">${station.place}</div>

        <div class="story-box">
            ${station.story}
        </div>

        <span class="lesson-tag">
            القيمة المستفادة: ${station.lesson}
        </span>

        <h3 class="quiz-title">
            اختبر معرفتك
        </h3>

        <p>${station.q}</p>

        <div class="answers">

            ${station.a.map((answer, i) => `
                <button class="answer-btn" data-answer="${i}">
                    ${answer}
                </button>
            `).join("")}

        </div>

        <div class="feedback" id="feedback"></div>

        <button class="primary-btn next-btn" id="nextStation">
            المحطة التالية ←
        </button>

    `;

    document.querySelectorAll(".answer-btn").forEach(button => {

        button.addEventListener("click", () => {

            answerStation(Number(button.dataset.answer));

        });

    });

    $("nextStation").addEventListener("click", () => {

        closeStation();

        if (index < 24) {

            openStation(index + 1);

        } else {

            showFinish();

        }

    });

    if (completed.includes(index)) {

        document.querySelectorAll(".answer-btn").forEach(button => {

            button.disabled = true;

        });

        $("feedback").textContent =
            "أنجزت هذه المحطة سابقًا. يمكنك مراجعة المعلومة.";

        $("nextStation").classList.add("show");

    }

    $("modalBackdrop").classList.add("show");

}


function answerStation(choice) {

    const station = stations[currentIndex];

    const buttons = [
        ...document.querySelectorAll(".answer-btn")
    ];

    if (buttons.some(button => button.disabled)) return;

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === station.correct) {

            button.classList.add("correct");

        } else if (index === choice) {

            button.classList.add("wrong");

        }

    });

    totalAnswers++;

    if (choice === station.correct) {

        correctAnswers++;

        if (!completed.includes(currentIndex)) {

            completed.push(currentIndex);

            score += 100;

        }

        $("feedback").textContent =
            "إجابة صحيحة! +١٠٠ نقطة. " + station.why;

        playTone(660);

    } else {

        $("feedback").textContent =
            "إجابة غير صحيحة. " + station.why;

        playTone(190);

    }

    saveData();

    $("nextStation").classList.add("show");

    renderMap();

}


function closeStation() {

    $("modalBackdrop").classList.remove("show");

}


function showFinish() {

    $("modalStep").textContent = "اكتملت الرحلة";

    $("modalBar").style.width = "100%";

    $("modalContent").innerHTML = `

        <div class="game-result">

            <div class="result-icon">✦</div>

            <h2>أحسنت! أتممت اقتفاء</h2>

            <p>
                أكملت المحطات الخمس والعشرين.
                <br>
                مجموع نقاطك: ${digits(score)}
            </p>

            <span class="lesson-tag">
                وسام مستكشف السيرة
            </span>

            <br><br>

            <button class="primary-btn" onclick="closeStation()">
                العودة إلى الخريطة
            </button>

        </div>

    `;

    $("modalBackdrop").classList.add("show");

}


// ==========================================
// نظام الألعاب
// ==========================================

let activeGame = null;

let gameRound = 0;

let gameScore = 0;

let gameQuestions = [];

let timerInterval = null;

let timeLeft = 60;

let gameFinished = false;


const gameData = {

    detective: [
        {
            clue: "أنا غزوة وقعت في شهر رمضان من السنة الثانية للهجرة، وكنت أول مواجهة كبرى بين المسلمين وقريش. فمن أكون؟",
            answer: "غزوة بدر الكبرى",
            options: ["غزوة أُحد", "غزوة بدر الكبرى", "غزوة تبوك"]
        },
        {
            clue: "ارتبط اسمي بحفر الخندق، وكان سلمان الفارسي رضي الله عنه صاحب الاقتراح. فمن أكون؟",
            answer: "غزوة الخندق",
            options: ["غزوة الخندق", "غزوة حنين", "غزوة خيبر"]
        },
        {
            clue: "أنا آخر غزوات النبي ﷺ، وعُرفت بغزوة العسرة. فمن أكون؟",
            answer: "غزوة تبوك",
            options: ["غزوة تبوك", "غزوة بدر", "غزوة الطائف"]
        },
        {
            clue: "وقعت أحداثي عقب غزوة أُحد، وخرج المسلمون بعدها لإظهار القوة واليقظة. فمن أكون؟",
            answer: "غزوة حمراء الأسد",
            options: ["غزوة حمراء الأسد", "غزوة خيبر", "غزوة بدر"]
        },
        {
            clue: "وقعت بعد فتح مكة، وتضمنت درسًا مهمًا في عدم الاغترار بالكثرة. فمن أكون؟",
            answer: "غزوة حنين",
            options: ["غزوة أُحد", "غزوة حنين", "غزوة بواط"]
        }
    ],

    compass: [
        {
            clue: "أين وقعت غزوة بدر الكبرى؟",
            answer: "بدر",
            options: ["بدر", "تبوك", "الطائف"]
        },
        {
            clue: "أين وقعت غزوة أُحد؟",
            answer: "جبل أُحد",
            options: ["خيبر", "جبل أُحد", "نجد"]
        },
        {
            clue: "أين وقعت غزوة تبوك؟",
            answer: "تبوك",
            options: ["مكة", "بدر", "تبوك"]
        },
        {
            clue: "أين وقعت غزوة حنين؟",
            answer: "وادي حنين",
            options: ["وادي حنين", "المدينة", "خيبر"]
        },
        {
            clue: "أين وقعت غزوة خيبر؟",
            answer: "خيبر",
            options: ["تبوك", "خيبر", "الطائف"]
        }
    ],

    race: [],

    journey: [
        {
            clue: "وصلت إلى محطة بدر الكبرى. ما المعلومة الصحيحة التي ينبغي أن تتذكرها؟",
            answer: "وقعت في رمضان من السنة الثانية للهجرة",
            options: [
                "وقعت في رمضان من السنة الثانية للهجرة",
                "وقعت في السنة التاسعة للهجرة",
                "وقعت بعد فتح مكة"
            ]
        },
        {
            clue: "أنت عند محطة الخندق. ما الفكرة التي ارتبطت بالدفاع عن المدينة؟",
            answer: "حفر الخندق",
            options: [
                "حفر الخندق",
                "بناء السفن",
                "إنشاء الأسواق"
            ]
        },
        {
            clue: "وصلت إلى محطة فتح مكة. أي قيمة بارزة تتذكرها من أحداث الفتح؟",
            answer: "العفو والرحمة",
            options: [
                "التفاخر",
                "العفو والرحمة",
                "الانتقام"
            ]
        },
        {
            clue: "أنت في محطة حنين. ما الدرس الذي ينبغي أن تتذكره؟",
            answer: "عدم الاغترار بالكثرة",
            options: [
                "عدم الاغترار بالكثرة",
                "ترك التخطيط",
                "الاعتماد على العدد فقط"
            ]
        },
        {
            clue: "وصلت إلى نهاية الطريق عند تبوك. بماذا عُرفت هذه الغزوة؟",
            answer: "غزوة العسرة",
            options: [
                "غزوة الغابة",
                "غزوة العسرة",
                "بدر الموعد"
            ]
        }
    ]

};


// ==========================================
// بدء لعبة
// ==========================================

function startGame(gameName) {

    clearInterval(timerInterval);

    activeGame = gameName;

    gameRound = 0;

    gameScore = 0;

    gameFinished = false;

    timeLeft = 60;

    $("gameBackdrop").classList.add("show");

    if (gameName === "memory") {

        startMemoryGame();

        return;

    }

    if (gameName === "race") {

        gameQuestions = createRaceQuestions();

        startTimer();

    } else {

        gameQuestions = [...gameData[gameName]];

    }

    showGameQuestion();

}


// ==========================================
// سباق الراوي
// ==========================================

function createRaceQuestions() {

    const pool = stations.map(station => ({

        clue: station.q,

        answer: station.a[station.correct],

        options: station.a

    }));

    return shuffle(pool);

}


function startTimer() {

    $("gameStep").textContent = "سباق الراوي";

    timerInterval = setInterval(() => {

        timeLeft--;

        const timer = $("gameTimer");

        if (timer) {

            timer.textContent = digits(timeLeft);

        }

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            finishGame();

        }

    }, 1000);

}


// ==========================================
// عرض سؤال اللعبة
// ==========================================

function showGameQuestion() {

    if (gameRound >= gameQuestions.length) {

        finishGame();

        return;

    }

    const question = gameQuestions[gameRound];

    const total = gameQuestions.length;

    $("gameStep").textContent =
        `الجولة ${digits(gameRound + 1)} من ${digits(total)}`;

    $("gameBar").style.width =
        ((gameRound + 1) / total * 100) + "%";

    const timerHTML = activeGame === "race"
        ? `<div class="timer" id="gameTimer">${digits(timeLeft)}</div>`
        : "";

    $("gameContent").innerHTML = `

        <h2>${getGameTitle()}</h2>

        ${timerHTML}

        <p class="game-intro">
            ${getGameDescription()}
        </p>

        <div class="game-clue">
            ${question.clue}
        </div>

        <div class="choice-list">

            ${shuffle(question.options).map(option => `

                <button class="choice-btn" data-choice="${option}">
                    ${option}
                </button>

            `).join("")}

        </div>

        <div class="feedback" id="gameFeedback"></div>

    `;

    document.querySelectorAll(".choice-btn").forEach(button => {

        button.addEventListener("click", () => {

            answerGame(button.dataset.choice, question.answer);

        });

    });

}


function getGameTitle() {

    const titles = {

        detective: "محقّق الأثر",

        race: "سباق الراوي",

        compass: "بوصلة الغزوات",

        journey: "سرّ الطريق"

    };

    return titles[activeGame];

}


function getGameDescription() {

    const descriptions = {

        detective: "حلّل الأدلة واكتشف المحطة التاريخية.",

        race: "أجب بسرعة قبل انتهاء الوقت.",

        compass: "اختر المكان الصحيح لكل غزوة.",

        journey: "اتخذ القرار المعرفي الصحيح لتكمل رحلتك."

    };

    return descriptions[activeGame];

}


// ==========================================
// الإجابة عن سؤال اللعبة
// ==========================================

function answerGame(choice, correct) {

    if (gameFinished) return;

    const buttons = document.querySelectorAll(".choice-btn");

    buttons.forEach(button => {

        button.disabled = true;

        if (button.dataset.choice === correct) {

            button.classList.add("correct");

        }

        if (button.dataset.choice === choice &&
            choice !== correct) {

            button.classList.add("wrong");

        }

    });

    totalAnswers++;

    if (choice === correct) {

        correctAnswers++;

        gameScore += 100;

        score += 100;

        $("gameFeedback").textContent =
            "إجابة صحيحة! حصلت على ١٠٠ نقطة ✦";

        playTone(650);

    } else {

        $("gameFeedback").textContent =
            "ليست الإجابة الصحيحة. حاول في الجولة القادمة.";

        playTone(180);

    }

    saveData();

    updateStats();

    const nextButton = document.createElement("button");

    nextButton.className = "primary-btn";

    nextButton.textContent = "السؤال التالي ←";

    nextButton.style.marginTop = "15px";

    nextButton.onclick = () => {

        gameRound++;

        showGameQuestion();

    };

    $("gameContent").appendChild(nextButton);

}


// ==========================================
// ذاكرة الرايات
// ==========================================

let memoryCards = [];

let flippedCards = [];

let matchedPairs = 0;

let memoryMoves = 0;

function startMemoryGame() {

    matchedPairs = 0;

    memoryMoves = 0;

    flippedCards = [];

    const pairs = [

        ["بدر الكبرى", "رمضان • السنة الثانية"],

        ["أُحد", "جبل أُحد"],

        ["الخندق", "سلمان الفارسي"],

        ["خيبر", "السنة السابعة"],

        ["حنين", "بعد فتح مكة"],

        ["تبوك", "غزوة العسرة"]

    ];

    memoryCards = [];

    pairs.forEach((pair, index) => {

        memoryCards.push({
            id: index,
            text: pair[0]
        });

        memoryCards.push({
            id: index,
            text: pair[1]
        });

    });

    memoryCards = shuffle(memoryCards);

    renderMemory();

}


function renderMemory() {

    $("gameStep").textContent =
        `الأزواج المكتشفة: ${digits(matchedPairs)} / ٦`;

    $("gameBar").style.width =
        (matchedPairs / 6 * 100) + "%";

    $("gameContent").innerHTML = `

        <h2>ذاكرة الرايات</h2>

        <p class="game-intro">
            اقلب بطاقتين في كل محاولة واكتشف العلاقة بينهما.
        </p>

        <div class="memory-grid" id="memoryGrid"></div>

        <p class="feedback" id="memoryFeedback">
            عدد المحاولات: ${digits(memoryMoves)}
        </p>

    `;

    memoryCards.forEach((card, index) => {

        const button = document.createElement("button");

        button.className = "memory-card";

        button.textContent = "✦";

        button.dataset.index = index;

        button.addEventListener("click", () => {

            flipMemoryCard(index, button);

        });

        $("memoryGrid").appendChild(button);

    });

}


function flipMemoryCard(index, button) {

    if (button.classList.contains("matched")) return;

    if (button.classList.contains("flipped")) return;

    if (flippedCards.length === 2) return;

    button.classList.add("flipped");

    button.textContent = memoryCards[index].text;

    flippedCards.push({
        index: index,
        button: button,
        id: memoryCards[index].id
    });

    if (flippedCards.length === 2) {

        memoryMoves++;

        const first = flippedCards[0];

        const second = flippedCards[1];

        if (first.id === second.id) {

            first.button.classList.add("matched");

            second.button.classList.add("matched");

            matchedPairs++;

            gameScore += 100;

            score += 100;

            correctAnswers += 1;

            totalAnswers += 1;

            flippedCards = [];

            saveData();

            updateStats();

            $("memoryFeedback").textContent =
                "رائع! وجدت زوجًا متطابقًا ✦";

            if (matchedPairs === 6) {

                setTimeout(finishGame, 700);

            }

        } else {

            totalAnswers++;

            $("memoryFeedback").textContent =
                "ليست متطابقة، حاول مرة أخرى.";

            const previous = [...flippedCards];

            setTimeout(() => {

                previous.forEach(card => {

                    card.button.classList.remove("flipped");

                    card.button.textContent = "✦";

                });

                flippedCards = [];

            }, 900);

            saveData();

            updateStats();

        }

    } else {

        $("memoryFeedback").textContent =
            "اختر البطاقة الثانية.";

    }

}


// ==========================================
// إنهاء اللعبة
// ==========================================

function finishGame() {

    if (gameFinished) return;

    gameFinished = true;

    clearInterval(timerInterval);

    gamesCompleted++;

    saveData();

    updateStats();

    $("gameStep").textContent = "انتهى التحدي";

    $("gameBar").style.width = "100%";

    $("gameContent").innerHTML = `

        <div class="game-result">

            <div class="result-icon">✦</div>

            <h2>أحسنت!</h2>

            <p>
                انتهيت من لعبة ${getGameTitle()}.
                <br>
                نقاطك في هذه اللعبة:
                <b>${digits(gameScore)}</b>
            </p>

            <p>
                مجموع إنجازك محفوظ على جهازك.
            </p>

            <button class="primary-btn" onclick="closeGame()">
                العودة إلى الألعاب
            </button>

        </div>

    `;

}


function closeGame() {

    clearInterval(timerInterval);

    $("gameBackdrop").classList.remove("show");

}


// ==========================================
// أدوات مساعدة
// ==========================================

function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];

    }

    return result;

}


function toast(message) {

    $("toast").textContent = message;

    $("toast").classList.add("show");

    setTimeout(() => {

        $("toast").classList.remove("show");

    }, 2200);

}


// ==========================================
// المؤثرات الصوتية
// ==========================================

function playTone(frequency) {

    if (!soundOn) return;

    try {

        audioCtx = audioCtx ||
            new (window.AudioContext || window.webkitAudioContext)();

        const oscillator = audioCtx.createOscillator();

        const gain = audioCtx.createGain();

        oscillator.frequency.value = frequency;

        oscillator.connect(gain);

        gain.connect(audioCtx.destination);

        gain.gain.setValueAtTime(.05, audioCtx.currentTime);

        gain.gain.exponentialRampToValueAtTime(
            .001,
            audioCtx.currentTime + .18
        );

        oscillator.start();

        oscillator.stop(audioCtx.currentTime + .18);

    } catch (error) {

        console.log("الصوت غير متاح.");

    }

}


// ==========================================
// أزرار الموقع
// ==========================================

$("startBtn").addEventListener("click", () => {

    $("journey").scrollIntoView({
        behavior: "smooth"
    });

});


$("continueBtn").addEventListener("click", () => {

    const next = stations.findIndex((station, index) =>
        !completed.includes(index)
    );

    if (next === -1) {

        showFinish();

    } else {

        openStation(next);

    }

});


$("closeModal").addEventListener("click", closeStation);

$("closeGame").addEventListener("click", closeGame);


$("modalBackdrop").addEventListener("click", event => {

    if (event.target === $("modalBackdrop")) {

        closeStation();

    }

});


$("gameBackdrop").addEventListener("click", event => {

    if (event.target === $("gameBackdrop")) {

        closeGame();

    }

});


$("soundToggle").addEventListener("click", () => {

    soundOn = !soundOn;

    $("soundToggle").textContent =
        soundOn ? "♫ الصوت يعمل" : "♫ الصوت";

    toast(
        soundOn
            ? "تم تشغيل المؤثرات"
            : "تم إيقاف المؤثرات"
    );

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeStation();

        closeGame();

    }

});


// ==========================================
// تشغيل الموقع
// ==========================================

renderMap();

updateStats();