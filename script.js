
let balance = 1000;

function updateBalance() {
    document.getElementById("balance").innerText = balance;
}

function showGame(game) {
    document.getElementById("slots").classList.add("hidden");
    document.getElementById("wheel").classList.add("hidden");

    document.getElementById(game).classList.remove("hidden");
}

function spin() {
    if (balance < 50) {
        document.getElementById("result").innerText =
            "Танга намерасад!";
        return;
    }

    balance -= 50;

    const symbols = ["🍒", "🍋", "💎", "7️⃣", "⭐"];

    let a = symbols[Math.floor(Math.random() * symbols.length)];
    let b = symbols[Math.floor(Math.random() * symbols.length)];
    let c = symbols[Math.floor(Math.random() * symbols.length)];

    document.getElementById("s1").innerText = a;
    document.getElementById("s2").innerText = b;
    document.getElementById("s3").innerText = c;

    if (a === b && b === c) {
        balance += 500;
        document.getElementById("result").innerText =
            "🎉 ШУМО 500 ТАНГА БУРДЕД!";
    } else if (a === b || b === c || a === c) {
        balance += 100;
        document.getElementById("result").innerText =
            "👏 Шумо 100 танга гирифтед!";
    } else {
        document.getElementById("result").innerText =
            "Боз кӯшиш кунед!";
    }

    updateBalance();
}

function spinWheel() {
    if (balance < 50) {
        document.getElementById("wheelResult").innerText =
            "Танга намерасад!";
        return;
    }

    balance -= 50;

    let prizes = [0, 25, 50, 100, 200, 500];
    let prize = prizes[Math.floor(Math.random() * prizes.length)];

    balance += prize;

    document.getElementById("wheelResult").innerText =
        "🎁 Шумо " + prize + " танга гирифтед!";

    document.getElementById("wheelCircle").style.transform =
        "rotate(" + (360 + Math.random() * 1080) + "deg)";

    updateBalance();
}

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}
