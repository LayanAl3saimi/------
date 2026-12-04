// ===================================
// بيانات محطات السيرة النبوية
// ===================================

const stations = [

{
name:"غزوة الأبواء (ودّان)",
place:"ودّان • السنة الثانية للهجرة",
story:"كانت من أوائل خروج النبي ﷺ في مغازيه. لم يقع فيها قتال، وعُقد فيها حلف مع بني ضمرة. تذكّر أن بعض الغزوات لم تشهد مواجهة.",
lesson:"التخطيط وبناء العلاقات",
q:"هل وقع قتال في غزوة الأبواء؟",
a:["نعم، قتال شديد","لا، لم يقع قتال","كانت في مكة"],
correct:1,
why:"صحيح؛ لم يقع قتال في غزوة الأبواء، وكان من أحداثها عقد حلف مع بني ضمرة."
},

{
name:"غزوة بواط",
place:"ناحية رضوى • السنة الثانية للهجرة",
story:"خرج النبي ﷺ في هذه الغزوة لاعتراض عير لقريش، ثم عاد المسلمون دون قتال. وهي محطة تبيّن أهمية متابعة الأحداث والاستعداد.",
lesson:"الاستعداد وحسن التدبير",
q:"ما النتيجة العامة لغزوة بواط؟",
a:["وقوع معركة كبيرة","عاد المسلمون دون قتال","فتح مكة"],
correct:1,
why:"أحسنت؛ عاد المسلمون دون وقوع قتال في غزوة بواط."
},

{
name:"غزوة سفوان (بدر الأولى)",
place:"ناحية بدر • السنة الثانية للهجرة",
story:"خرج النبي ﷺ في طلب كرز بن جابر الفهري بعد إغارته على مراعي المدينة، ولم يدركه المسلمون. وتُعرف هذه الغزوة ببدر الأولى.",
lesson:"حماية المجتمع",
q:"بماذا تُعرف غزوة سفوان أيضًا؟",
a:["بدر الأولى","بدر الموعد","غزوة تبوك"],
correct:0,
why:"صحيح؛ تُعرف غزوة سفوان باسم بدر الأولى."
},

{
name:"غزوة العُشيرة",
place:"العُشيرة • السنة الثانية للهجرة",
story:"خرج النبي ﷺ في هذه الغزوة في طريقه إلى ناحية ينبع، ولم يقع قتال. وترد في كتب السيرة ضمن الغزوات المبكرة.",
lesson:"الصبر والثبات",
q:"هل شهدت غزوة العشيرة قتالًا؟",
a:["نعم","لا"],
correct:1,
why:"صحيح؛ لم يقع قتال في غزوة العشيرة."
},

{
name:"غزوة بدر الكبرى",
place:"بدر • رمضان، السنة الثانية للهجرة",
story:"كانت بدر أول مواجهة كبرى بين المسلمين وقريش، وانتهت بنصر المسلمين. وتُعد من الأحداث الفاصلة في السيرة النبوية.",
lesson:"الثقة بالله والثبات",
q:"في أي شهر وقعت غزوة بدر الكبرى؟",
a:["رمضان","شوال","ذي الحجة"],
correct:0,
why:"أحسنت؛ وقعت غزوة بدر الكبرى في شهر رمضان من السنة الثانية للهجرة."
},

{
name:"غزوة بني سُليم (الكُدر)",
place:"ماء الكدر • السنة الثانية للهجرة",
story:"خرج النبي ﷺ إلى ديار بني سليم بعد ورود أخبار عن تجمعهم، فعاد المسلمون دون وقوع قتال.",
lesson:"التحقق والاستعداد",
q:"ما الذي حدث في غزوة بني سليم بالكدر؟",
a:["لم يقع قتال","تم فتح خيبر","وقعت عند مكة"],
correct:0,
why:"صحيح؛ لم يقع قتال في هذه الغزوة."
},

{
name:"غزوة السَّويق",
place:"نواحي المدينة • السنة الثانية للهجرة",
story:"كانت بعد بدر، وخرج النبي ﷺ في طلب أبي سفيان ومن معه بعد تحركهم قرب المدينة، ثم عاد المسلمون دون إدراكهم.",
lesson:"اليقظة وحماية المدينة",
q:"متى كانت غزوة السويق؟",
a:["قبل الهجرة","بعد بدر الكبرى","بعد فتح مكة"],
correct:1,
why:"صحيح؛ كانت غزوة السويق بعد بدر الكبرى في السنة الثانية للهجرة."
},

{
name:"غزوة ذي أَمَر (غطفان)",
place:"نجد • السنة الثالثة للهجرة",
story:"خرج النبي ﷺ بعد ورود أخبار عن تجمع من غطفان، ولم يقع قتال. وتُذكر ضمن الغزوات التي أظهرت يقظة المسلمين تجاه ما يهدد المدينة.",
lesson:"الحذر وحسن القيادة",
q:"إلى أي جهة كانت غزوة ذي أمر؟",
a:["نجد","الشام","اليمن"],
correct:0,
why:"أحسنت؛ كانت في ناحية نجد."
},

{
name:"غزوة بُحران",
place:"بُحران • السنة الثالثة للهجرة",
story:"خرج النبي ﷺ إلى ناحية بحران بعد أخبار عن تجمع، ثم عاد إلى المدينة دون قتال. وهي من الغزوات التي لم تقع فيها مواجهة.",
lesson:"التثبت قبل اتخاذ القرار",
q:"كيف انتهت غزوة بحران؟",
a:["بصلح الحديبية","بالعودة دون قتال","بفتح الطائف"],
correct:1,
why:"صحيح؛ عاد المسلمون دون وقوع قتال."
},

{
name:"غزوة أُحد",
place:"جبل أُحد • السنة الثالثة للهجرة",
story:"وقعت أُحد قرب المدينة. وفيها دروس عظيمة عن أهمية الالتزام بالتوجيهات، والصبر، والتعلم من نتائج القرارات.",
lesson:"الالتزام والتعلم من التجربة",
q:"ما الدرس الذي تؤكده أحداث أُحد؟",
a:["ترك مواقع المسؤولية","أهمية الالتزام بالتوجيهات","عدم التخطيط"],
correct:1,
why:"صحيح؛ من أبرز الدروس أهمية الثبات والالتزام بالتوجيهات."
},

{
name:"غزوة حمراء الأسد",
place:"حمراء الأسد • السنة الثالثة للهجرة",
story:"خرج النبي ﷺ بالمسلمين عقب أُحد لإظهار القوة واليقظة، وكانت هذه الغزوة امتدادًا لأحداث أُحد.",
lesson:"الشجاعة ورفع المعنويات",
q:"جاءت حمراء الأسد بعد أي غزوة؟",
a:["بدر","أُحد","خيبر"],
correct:1,
why:"أحسنت؛ جاءت حمراء الأسد بعد غزوة أُحد مباشرة."
},

{
name:"غزوة بني النضير",
place:"نواحي المدينة • السنة الرابعة للهجرة",
story:"كانت أحداث بني النضير في المدينة وما حولها، وانتهت بإجلائهم بعد نقض العهد وفق ما تذكره مصادر السيرة.",
lesson:"الوفاء بالعهود",
q:"ما القيمة التي تبرزها هذه المحطة؟",
a:["الوفاء بالعهود","إهمال الاتفاقات","التسرع"],
correct:0,
why:"صحيح؛ تبرز أهمية العهود وما يترتب على نقضها."
},

{
name:"غزوة ذات الرِّقاع",
place:"نجد • السنة الرابعة أو الخامسة للهجرة",
story:"تذكر كتب السيرة خروج النبي ﷺ إلى نجد في غزوة ذات الرقاع. وتُعرف كذلك بأحكام صلاة الخوف التي ارتبطت بأحداثها في الروايات.",
lesson:"المحافظة على الصلاة",
q:"بأي حكم فقهي ارتبطت ذات الرقاع في روايات السيرة؟",
a:["صلاة الاستسقاء","صلاة الخوف","صلاة العيد"],
correct:1,
why:"صحيح؛ ارتبطت ذات الرقاع بذكر صلاة الخوف في روايات السيرة."
},

{
name:"غزوة بدر الموعد",
place:"بدر • السنة الرابعة للهجرة",
story:"خرج المسلمون إلى بدر في الموعد الذي كان قد ضُرب بعد أُحد، لكن قريشًا لم تخرج للمواجهة، فعاد المسلمون.",
lesson:"الوفاء بالموعد",
q:"لماذا سُمّيت بدر الموعد؟",
a:["لأنها كانت في موسم الحج","لأنها ارتبطت بموعد سابق","لأنها وقعت ليلًا"],
correct:1,
why:"أحسنت؛ ارتبطت بموعد حدده الطرفان بعد أُحد."
},

{
name:"غزوة دومة الجندل",
place:"دومة الجندل • السنة الخامسة للهجرة",
story:"خرج النبي ﷺ إلى دومة الجندل بعد ورود أخبار عن تجمع وتهديد للطريق، وعاد المسلمون دون وقوع معركة كبيرة.",
lesson:"تأمين الطرق وحماية الناس",
q:"ما الهدف العام من الخروج إلى دومة الجندل؟",
a:["حماية الطرق ومواجهة التهديد","زيارة البحر","فتح الأندلس"],
correct:0,
why:"صحيح؛ ارتبطت الغزوة بتأمين المنطقة والطريق من التهديد."
},

{
name:"غزوة بني المصطلق (المريسيع)",
place:"المريسيع • السنة الخامسة أو السادسة للهجرة",
story:"وقعت هذه الغزوة عند ماء المريسيع، وتُعرف أيضًا بغزوة بني المصطلق. وترتبط بها أحداث مهمة في السيرة.",
lesson:"التثبت وحفظ اللسان",
q:"ما الاسم الآخر لغزوة بني المصطلق؟",
a:["المريسيع","الكدر","السويق"],
correct:0,
why:"صحيح؛ تُعرف أيضًا بغزوة المريسيع."
},

{
name:"غزوة الخندق (الأحزاب)",
place:"المدينة المنورة • السنة الخامسة للهجرة",
story:"اجتمعت أحزاب من قريش وغيرها لحصار المدينة، فحفر المسلمون خندقًا لحمايتها، وكانت فكرة الخندق من اقتراح سلمان الفارسي رضي الله عنه.",
lesson:"الشورى والابتكار",
q:"من الصحابي الذي أشار بحفر الخندق؟",
a:["بلال بن رباح","سلمان الفارسي","أبو هريرة"],
correct:1,
why:"أحسنت؛ أشار سلمان الفارسي رضي الله عنه بحفر الخندق."
},

{
name:"غزوة بني قريظة",
place:"المدينة المنورة • السنة الخامسة للهجرة",
story:"جاءت أحداث بني قريظة عقب غزوة الأحزاب، وتناولت كتب السيرة ما جرى بعد انتهاء حصار المدينة.",
lesson:"المسؤولية والعهود",
q:"عقب أي غزوة وقعت أحداث بني قريظة؟",
a:["الأحزاب","حنين","تبوك"],
correct:0,
why:"صحيح؛ جاءت عقب غزوة الأحزاب."
},

{
name:"غزوة بني لِحيان",
place:"عُسفان • السنة السادسة للهجرة",
story:"خرج النبي ﷺ إلى بني لحيان، وكان ذلك في سياق أحداث متصلة بما وقع من اعتداء على بعض المسلمين. وتذكر المصادر أن المسلمين وصلوا إلى ديارهم ثم عادوا.",
lesson:"حفظ الحقوق",
q:"ترتبط هذه الغزوة بأحداث أي فئة؟",
a:["بني لحيان","بني النضير","ثقيف"],
correct:0,
why:"صحيح؛ كانت الغزوة متجهة إلى بني لحيان."
},

{
name:"غزوة ذي قَرَد",
place:"قرب المدينة • السنة السادسة للهجرة",
story:"تُعرف كذلك بغزوة الغابة، ووقعت بعد اعتداء على لقاح النبي ﷺ. وتذكرها كتب السيرة ضمن أحداث الدفاع عن ممتلكات المسلمين.",
lesson:"نصرة المظلوم وحماية الممتلكات",
q:"ما الاسم الآخر لغزوة ذي قرد؟",
a:["غزوة الغابة","غزوة العشيرة","غزوة تبوك"],
correct:0,
why:"أحسنت؛ تُعرف أيضًا بغزوة الغابة."
},

{
name:"غزوة خيبر",
place:"خيبر • السنة السابعة للهجرة",
story:"كانت خيبر في السنة السابعة للهجرة، وانتهت بفتح حصونها. وتُعد من المحطات البارزة في استقرار المجتمع المسلم.",
lesson:"الصبر وحسن التدبير",
q:"في أي سنة هجرية كان فتح خيبر؟",
a:["السنة الثانية","السنة الخامسة","السنة السابعة"],
correct:2,
why:"صحيح؛ كان فتح خيبر في السنة السابعة للهجرة."
},

{
name:"فتح مكة",
place:"مكة المكرمة • السنة الثامنة للهجرة",
story:"دخل النبي ﷺ مكة في السنة الثامنة للهجرة، وكان الفتح حدثًا عظيمًا في السيرة. ومن أبرز معانيه العفو والرحمة عند المقدرة.",
lesson:"العفو والتواضع",
q:"ما القيمة التي اشتهر بها موقف النبي ﷺ يوم فتح مكة؟",
a:["الانتقام","العفو والرحمة","التفاخر"],
correct:1,
why:"أحسنت؛ من أعظم معاني فتح مكة العفو والرحمة."
},

{
name:"غزوة حُنين",
place:"وادي حنين • السنة الثامنة للهجرة",
story:"وقعت حنين بعد فتح مكة، وواجه المسلمون فيها هوازن وثقيف. وتضمنت أحداثها درسًا في عدم الاغترار بالكثرة.",
lesson:"التوكل وعدم الاغترار بالكثرة",
q:"ما الدرس الذي تبرزه أحداث حنين؟",
a:["الاغترار بالكثرة","أن النصر من عند الله","ترك الأخذ بالأسباب"],
correct:1,
why:"صحيح؛ تذكّر أحداث حنين بأن النصر من عند الله، وألا يغتر الإنسان بالكثرة."
},

{
name:"غزوة الطائف",
place:"الطائف • السنة الثامنة للهجرة",
story:"جاءت غزوة الطائف عقب حنين، وتوجه المسلمون إلى حصون ثقيف. ثم عاد النبي ﷺ والمسلمون إلى الجعرانة.",
lesson:"الصبر والتروي",
q:"عقب أي غزوة كانت غزوة الطائف؟",
a:["حنين","بدر","أُحد"],
correct:0,
why:"أحسنت؛ جاءت غزوة الطائف عقب حنين."
},

{
name:"غزوة تبوك",
place:"تبوك • السنة التاسعة للهجرة",
story:"كانت غزوة تبوك آخر غزوات النبي ﷺ، وخرج المسلمون في ظروف شديدة من الحر وقلة الزاد، وعُرفت أيضًا بغزوة العسرة.",
lesson:"البذل والصبر في الشدائد",
q:"بماذا تُعرف غزوة تبوك أيضًا؟",
a:["غزوة الفرقان","غزوة العسرة","غزوة الغابة"],
correct:1,
why:"صحيح؛ تُعرف غزوة تبوك بغزوة العسرة."
}

];


// ===================================
// مواقع المحطات على الخريطة
// ===================================

const positions = [

[12,84],[27,75],[43,87],[61,77],[81,84],
[88,64],[70,59],[51,66],[31,56],[13,48],
[25,36],[43,43],[62,34],[82,43],[88,22],
[68,17],[47,23],[27,17],[12,27],[36,8],
[55,8],[74,8],[91,9],[92,53],[51,91]

];


// ===================================
// المتغيرات الأساسية
// ===================================

const $ = id => document.getElementById(id);

let completed = JSON.parse(
    localStorage.getItem("iqtifaCompleted") || "[]"
);

let score = Number(
    localStorage.getItem("iqtifaScore") || 0
);

let currentIndex = 0;

let soundOn = false;

let audioCtx = null;


// تحويل الأرقام إلى أرقام عربية

function digits(n) {

    return String(n).replace(
        /\d/g,
        d => "٠١٢٣٤٥٦٧٨٩"[d]
    );

}


// ===================================
// عرض الخريطة والتقدم
// ===================================

function render() {

    const nodes = $("mapNodes");

    nodes.innerHTML = "";

    stations.forEach((s,i) => {

        const done = completed.includes(i);

        const available =
            i === 0 || completed.includes(i-1);

        const [x,y] = positions[i];

        const btn = document.createElement("button");

        btn.className = "node " +
            (done ? "done" : available ? "available" : "");

        btn.style.left = x + "%";

        btn.style.top = y + "%";

        btn.textContent = digits(i+1);

        btn.disabled = !available;

        btn.title = s.name;

        btn.setAttribute(
            "aria-label",
            s.name + (
                done ? " مكتملة" :
                available ? " متاحة" : " مقفلة"
            )
        );

        if(done) {

            const star = document.createElement("span");

            star.className = "tiny-star";

            star.textContent = "✦";

            btn.append(star);

        }

        btn.addEventListener("click", () => openStation(i));

        nodes.append(btn);


        const label = document.createElement("span");

        label.className = "node-label";

        label.style.left = x + "%";

        label.style.top = `calc(${y}% + 25px)`;

        label.textContent = s.name.replace("غزوة ","");

        nodes.append(label);

    });


    const count = completed.length;

    const pct = count / 25 * 100;

    $("topProgress").textContent =
        `${digits(count)} / ٢٥`;

    $("topProgressBar").style.width = pct + "%";

    $("scoreValue").textContent = digits(score);

    $("panelCompleted").textContent =
        `${digits(count)} / ٢٥`;

    $("panelBadges").textContent =
        `${digits(count)} ✦`;


    $("continueBtn").textContent =
        count === 25
        ? "شاهد إنجازك ✦"
        : count === 0
        ? "اكتشف أول محطة ←"
        : "تابع من المحطة التالية ←";


    $("missionPanel").querySelector("h3").textContent =
        count === 25
        ? "أتممت الرحلة!"
        : count === 0
        ? "رحلتك تبدأ من هنا"
        : "أحسنت، واصل التقدّم";


    $("missionPanel").querySelector("p").textContent =
        count === 25
        ? "أكملت جميع المحطات الخمس والعشرين. احتفظ بإنجازك وشارك المعرفة."
        : count === 0
        ? "اضغط على المحطة الأولى في الخريطة لتتعرف على قصتها وتخوض التحدي المعرفي."
        : `أنجزت ${digits(count)} محطة. المحطة التالية بانتظارك لتضيف معرفة جديدة إلى رحلتك.`;

}


// ===================================
// فتح محطة
// ===================================

function openStation(i) {

    if(i > 0 && !completed.includes(i-1)) {

        toast("أكمل المحطة السابقة أولًا.");

        return;

    }

    currentIndex = i;

    const s = stations[i];

    $("modalStep").textContent =
        `المحطة ${digits(i+1)} من ٢٥`;

    $("modalBar").style.width =
        ((i+1)/25*100) + "%";


    $("modalContent").innerHTML = `

        <div class="modal-number">
            ✦ مِنْ مَحَطَّاتِ السِّيرَة ✦
        </div>

        <h2 id="modalTitle">${s.name}</h2>

        <div class="location">
            ${s.place}
        </div>

        <div class="story-box">
            ${s.story}
        </div>

        <span class="lesson-tag">
            القيمة المستفادة: ${s.lesson}
        </span>

        <h3 class="quiz-title">
            اختبر معرفتك
        </h3>

        <p style="font-size:12px;color:#78847a">
            ${s.q}
        </p>

        <div class="answers">

            ${s.a.map((a,j) => `
                <button class="answer-btn" data-answer="${j}">
                    ${a}
                </button>
            `).join("")}

        </div>

        <div class="feedback" id="feedback"></div>

        <button class="primary-btn next-btn" id="nextStation">
            ${i === 24 ? "إنهاء الرحلة ✦" : "المحطة التالية ←"}
        </button>

    `;


    document.querySelectorAll(".answer-btn").forEach(b => {

        b.addEventListener("click", () =>
            answer(Number(b.dataset.answer))
        );

    });


    $("nextStation").addEventListener("click", () => {

        if(!completed.includes(i)) {

            openStation(i);

            return;

        }

        closeModal();

        if(i < 24) {

            openStation(i+1);

        } else {

            showFinish();

        }

    });


    $("modalBackdrop").classList.add("show");

    $("modalBackdrop").setAttribute("aria-hidden","false");


    if(completed.includes(i)) {

        document.querySelectorAll(".answer-btn").forEach(b => {
            b.disabled = true;
        });

        $("feedback").textContent =
            "أنجزت هذه المحطة سابقًا. يمكنك مراجعة المعلومة والانتقال للمحطة التالية.";

        $("nextStation").classList.add("show");

    }

}


// ===================================
// التحقق من الإجابات
// ===================================

function answer(choice) {

    const s = stations[currentIndex];

    const buttons = [
        ...document.querySelectorAll(".answer-btn")
    ];

    if(buttons.some(b => b.disabled)) return;


    buttons.forEach((b,j) => {

        b.disabled = true;

        if(j === s.correct) {

            b.classList.add("correct");

        } else if(j === choice) {

            b.classList.add("wrong");

        }

    });


    const good = choice === s.correct;


    if(good) {

        if(!completed.includes(currentIndex)) {

            completed.push(currentIndex);

            score += 100;

            save();

            playTone(660);

        }

        $("feedback").textContent =
            "إجابة صحيحة! +١٠٠ نقطة. " + s.why;

    } else {

        $("feedback").textContent =
            "ليست هذه الإجابة الصحيحة. " + s.why;

        $("nextStation").textContent = "حاول مرة أخرى ↻";

        playTone(190);

    }


    $("nextStation").classList.add("show");

    render();

}


// ===================================
// حفظ التقدم
// ===================================

function save() {

    localStorage.setItem(
        "iqtifaCompleted",
        JSON.stringify(completed)
    );

    localStorage.setItem(
        "iqtifaScore",
        String(score)
    );

}


// ===================================
// إغلاق النافذة
// ===================================

function closeModal() {

    $("modalBackdrop").classList.remove("show");

    $("modalBackdrop").setAttribute("aria-hidden","true");

}


// ===================================
// شاشة إكمال اللعبة
// ===================================

function showFinish() {

    $("modalStep").textContent = "اكتملت الرحلة";

    $("modalBar").style.width = "100%";


    $("modalContent").innerHTML = `

        <div class="complete-mark">✦</div>

        <h2 id="modalTitle">
            أحسنت! أتممت اقتفاء
        </h2>

        <p style="line-height:2;color:#617268">

            أنهيت المحطات الخمس والعشرين
            وجمعت <b>${digits(score)}</b> نقطة.

            <br>

            المعرفة أثرٌ يبقى، فشارك ما تعلمته.

        </p>

        <span class="lesson-tag">
            وسام مستكشف السيرة
        </span>

        <br>

        <button class="primary-btn"
            style="margin-top:24px"
            id="finishClose">

            العودة إلى الخريطة

        </button>

    `;


    $("finishClose").addEventListener("click",closeModal);

    $("modalBackdrop").classList.add("show");

}


// ===================================
// الرسائل المنبثقة
// ===================================

function toast(msg) {

    $("toast").textContent = msg;

    $("toast").classList.add("show");

    setTimeout(() => {

        $("toast").classList.remove("show");

    },2200);

}


// ===================================
// المؤثرات الصوتية
// ===================================

function playTone(freq) {

    if(!soundOn) return;

    try {

        audioCtx = audioCtx ||
            new(window.AudioContext || window.webkitAudioContext)();

        const o = audioCtx.createOscillator();

        const g = audioCtx.createGain();

        o.frequency.value = freq;

        o.connect(g);

        g.connect(audioCtx.destination);

        g.gain.setValueAtTime(
            .05,
            audioCtx.currentTime
        );

        g.gain.exponentialRampToValueAtTime(
            .001,
            audioCtx.currentTime + .18
        );

        o.start();

        o.stop(audioCtx.currentTime + .18);

    } catch(e) {}

}


// ===================================
// الأزرار والأحداث
// ===================================

$("startBtn").addEventListener("click",() => {

    $("journey").scrollIntoView({
        behavior:"smooth"
    });

});


$("continueBtn").addEventListener("click",() => {

    const next = stations.findIndex(
        (s,i) => !completed.includes(i)
    );

    if(next === -1) {

        showFinish();

    } else {

        openStation(next);

    }

});


$("closeModal").addEventListener("click",closeModal);


$("modalBackdrop").addEventListener("click",e => {

    if(e.target === $("modalBackdrop")) {

        closeModal();

    }

});


$("soundToggle").addEventListener("click",() => {

    soundOn = !soundOn;

    $("soundToggle").innerHTML = soundOn
        ? "♫ <span>الصوت يعمل</span>"
        : "♫ <span>الصوت</span>";

    toast(
        soundOn
        ? "تم تشغيل المؤثرات"
        : "تم إيقاف المؤثرات"
    );

});


document.addEventListener("keydown",e => {

    if(e.key === "Escape") {

        closeModal();

    }

});


// تشغيل اللعبة

render();