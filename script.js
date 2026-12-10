
// ======================================
// ԹՎԱՅԻՆ ԳԻՏԵԼԻՔՆԵՐԻ ՄԱՐՏԱՀՐԱՎԵՐ
// 7-րդ դասարան
// ======================================

let timeLeft = 45 * 60;
let finished = false;
let practicalDone = [false, false, false, false, false];

const correctAnswers = [
    1,  // Styles
    1,  // TOC
    1,  // Transitions
    1,  // Ավտոմատ անցումներ
    1,  // IF
    1,  // AND
    1,  // OR
    1,  // AutoFill
    1,  // Բազմապատկում
    1   // Բազմամեդիա և ֆայլեր
];

const explanations = [
    "Styles գործիքը թույլ է տալիս կիրառել վերնագրերի պատրաստի ոճեր։",
    "Ավտոմատ բովանդակության համար պետք է կիրառել Heading ոճերը։",
    "Transitions-ը կարգավորում է սահիկների միջև անցումները։",
    "Ավտոմատ ցուցադրման համար անհրաժեշտ է սահմանել ժամանակային անցումներ։",
    "IF-ը ստուգում է պայմանը և վերադարձնում համապատասխան արդյունքը։",
    "AND-ը TRUE է վերադարձնում, երբ բոլոր պայմանները ճիշտ են։",
    "OR-ը TRUE է վերադարձնում, երբ առնվազն մեկ պայման ճիշտ է։",
    "AutoFill-ը ավտոմատ լրացնում է հաջորդականությունները և բանաձևերը։",
    "A2*B2-ը հաշվում է երկու բջիջների արժեքների արտադրյալը։",
    "Բազմամեդիա նախագիծը համադրում է տարբեր թվային միջոցներ, իսկ ֆայլերը պետք է պահպանվեն կազմակերպված։"
];

// Ժամանակաչափ

const timerElement = document.getElementById("timer");

const timerInterval = setInterval(() => {
    if (finished) return;

    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerElement.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 300) {
        timerElement.style.color = "#dc2626";
    }

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        finishTest(true);
    }
}, 1000);


// Առաջընթացի հաշվարկ

const questions = document.querySelectorAll(".question");

function updateProgress() {
    let answered = 0;

    questions.forEach((question, index) => {
        if (document.querySelector(
            `input[name="q${index}"]:checked`
        )) {
            answered++;
        }
    });

    document.getElementById("progressText").textContent =
        answered + " / 10";

    document.getElementById("progress").style.width =
        (answered / 10 * 100) + "%";
}

document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener("change", updateProgress);
});


// Գործնական առաջադրանքների ստուգում

function checkPractical(number) {
    if (finished) return;

    let correct = false;
    let message = "";

    switch (number) {

        case 0:
            correct = document.getElementById("styleChoice").value
                === "Heading 1";
            message = correct
                ? "Ճիշտ է։ Heading 1-ը վերնագրի ոճ է։"
                : "Փորձիր կրկին։ Ընտրիր Heading 1։";
            break;

        case 1:
            correct = document.getElementById("slideChoice").value
                === "time";
            message = correct
                ? "Գերազանց։ Ժամանակային անցումը ապահովում է ավտոմատ ցուցադրում։"
                : "Մտածիր՝ ինչն է ապահովում ավտոմատ անցումը։";
            break;

        case 2:
            correct = document.getElementById("ifChoice").value
                === "good";
            message = correct
                ? "Ճիշտ է։ 8-ը բավարարում է 8-ից մեծ կամ հավասար պայմանը։"
                : "Կրկին ստուգիր պայմանը՝ A1>=8։";
            break;

        case 3:
            const first = Number(document.getElementById("fill1").value);
            const second = Number(document.getElementById("fill2").value);

            correct = first === 6 && second === 8;
            message = correct
                ? "Հիանալի։ Օրինաչափությունը +2 է։"
                : "Փորձիր կրկին։ Թվերն ավելանում են 2-ով։";
            break;

        case 4:
            correct = document.getElementById("fileChoice").value
                === "right";
            message = correct
                ? "Ճիշտ է։ Նախ ստեղծում ենք թղթապանակը, ապա պահպանում ֆայլերը։"
                : "Հիշիր՝ ֆայլերը պետք է կազմակերպված պահպանել։";
            break;
    }

    const feedback = document.getElementById("p" + number);

    if (correct) {
        practicalDone[number] = true;
        feedback.textContent = "✓ " + message;
        feedback.style.color = "#15803d";
    } else {
        practicalDone[number] = false;
        feedback.textContent = "✗ " + message;
        feedback.style.color = "#dc2626";
    }
}


// Վերջնական գնահատում

function finishTest(auto = false) {
    if (finished) return;

    let score = 0;
    let answered = 0;
    let review = "";

    const name = document.getElementById("studentName").value.trim()
        || "Անանուն սովորող";

    questions.forEach((question, index) => {

        const selected = document.querySelector(
            `input[name="q${index}"]:checked`
        );

        const isCorrect = selected &&
            Number(selected.value) === correctAnswers[index];

        if (selected) answered++;

        if (isCorrect) {
            score++;
        }

        let selectedText = "Պատասխան չի ընտրվել";

        if (selected) {
            selectedText = selected.parentElement.textContent.trim();
        }

        review += `
            <div class="review-item">
                <b>Հարց ${index + 1}:</b>
                <span class="${isCorrect ? "correct" : "incorrect"}">
                    ${isCorrect ? "✓ Ճիշտ" : "✗ Սխալ"}
                </span>
                <p>Քո պատասխանը՝ ${selectedText}</p>
                <p><b>Բացատրություն՝</b> ${explanations[index]}</p>
            </div>
        `;
    });

    finished = true;
    clearInterval(timerInterval);

    document.querySelectorAll("input, select").forEach(element => {
        element.disabled = true;
    });

    document.querySelectorAll(".practical-card button").forEach(button => {
        button.disabled = true;
    });

    document.getElementById("result").classList.remove("hidden");

    document.getElementById("resultName").textContent =
        "Սովորող՝ " + name;

    document.getElementById("score").textContent = score;

    document.getElementById("answersReview").innerHTML = review;

    let grade = "";
    let message = "";

    if (score >= 9) {
        grade = "🏆 Գերազանց արդյունք";
        message = "Դու հիանալի տիրապետում ես ուսումնասիրված նյութին։";
    } else if (score >= 7) {
        grade = "🌟 Շատ լավ արդյունք";
        message = "Դու լավ ես յուրացրել թեմաները։ Շարունակի՛ր զարգանալ։";
    } else if (score >= 5) {
        grade = "👍 Լավ արդյունք";
        message = "Դու ունես լավ հիմք, սակայն որոշ թեմաներ կրկնելու կարիք կա։";
    } else if (score >= 3) {
        grade = "📚 Պետք է կրկնել նյութը";
        message = "Կրկնիր առաջադրանքները և փորձիր կրկին։";
    } else {
        grade = "💪 Շարունակի՛ր փորձել";
        message = "Յուրաքանչյուր փորձ քեզ ավելի մոտեցնում է հաջողությանը։";
    }

    document.getElementById("gradeText").textContent = grade;

    document.getElementById("resultMessage").textContent =
        message + (auto ? " Ժամանակը սպառվել է։" : "");

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

    console.log("Արդյունք:", {
        student: name,
        score: score,
        answered: answered,
        practical: practicalDone
    });
}
