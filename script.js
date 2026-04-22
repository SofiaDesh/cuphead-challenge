// ------------------------------------------------------------------
// ПУТИ К КАРТИНКАМ
// ------------------------------------------------------------------
const bossesList = [
    "assets/bosses/1.jpg",
    "assets/bosses/2.webp",
    "assets/bosses/3.webp",
    "assets/bosses/4.webp",
    "assets/bosses/5.webp",
    "assets/bosses/6.webp",
    "assets/bosses/7.webp",
    "assets/bosses/8.webp",
    "assets/bosses/9.webp",
    "assets/bosses/10.webp",
    "assets/bosses/11.webp",
    "assets/bosses/12.webp",
    "assets/bosses/13.webp",
    "assets/bosses/14.webp",
    "assets/bosses/15.webp",
    "assets/bosses/16.webp",
    "assets/bosses/17.webp",
    "assets/bosses/18.webp",
    "assets/bosses/19.webp",
    "assets/bosses/20.webp",
    "assets/bosses/21.webp",
    "assets/bosses/22.webp",
    "assets/bosses/23.webp",
    "assets/bosses/24.webp",
    "assets/bosses/25.webp",
    "assets/bosses/26.webp",
    "assets/bosses/27.webp",
    "assets/bosses/28.webp",
    "assets/bosses/29.webp",
    "assets/bosses/30.webp",
    "assets/bosses/31.webp",
    "assets/bosses/32.webp",
    "assets/bosses/33.webp",
    "assets/bosses/34.webp",
];

const weaponsList = [
    "assets/weapons/1.webp",
    "assets/weapons/2.webp",
    "assets/weapons/3.webp",
    "assets/weapons/4.webp",
    "assets/weapons/5.webp",
    "assets/weapons/6.webp",
    "assets/weapons/7.webp",
    "assets/weapons/8.webp"
];

const charmsList = [
    "assets/charms/2.webp",
    "assets/charms/3.webp",
    "assets/charms/4.webp"
];

const supersList = [
    "assets/supers/1.webp",
    "assets/supers/2.webp",
    "assets/supers/3.webp",
    "assets/supers/4.webp",
    "assets/supers/5.webp",
    "assets/supers/6.webp",
    "assets/supers/7.webp",
    "assets/supers/8.webp",
    "assets/supers/9.webp"
];

const challengesList = [
    "Нельзя пользоваться накопленными карточками",
    "Нельзя делать рывок (dash)",
    "Только маленький самолёт (весь бой)",
    "Нельзя стрелять пульками — только EX атаки",
    "Без супер-ударов",
    "Только первое оружие (второе не использовать)",
    "Нельзя парировать ничего",
    "Одна рука за спиной",
    "Нельзя менять оружие в бою"
];

// DOM элементы
const bossImg = document.getElementById('bossImg');
const weapon1Img = document.getElementById('weapon1Img');
const weapon2Img = document.getElementById('weapon2Img');
const charmImg = document.getElementById('charmImg');
const superImg = document.getElementById('superImg');
const challengeText = document.getElementById('challengeText');
const spinBtn = document.getElementById('spinBtn');
const proveBtn = document.getElementById('proveBtn');
const messageArea = document.getElementById('messageArea');
const challengeToggle = document.getElementById('challengeToggle');
const challengeBox = document.getElementById('challengeBox');

// Кружки
const bossCircle = document.getElementById('bossCircle');
const weapon1Circle = document.getElementById('weapon1Circle');
const weapon2Circle = document.getElementById('weapon2Circle');
const charmCircle = document.getElementById('charmCircle');
const superCircle = document.getElementById('superCircle');

// ------------------------------------------------------------------
// МУЗЫКА
// ------------------------------------------------------------------
const bgMusic = document.getElementById('bgMusic');
const resultMusic = document.getElementById('resultMusic');

// Состояние музыки (включена по умолчанию)
let isMusicMuted = false;

if (bgMusic) {
    bgMusic.volume = 0.25;
    bgMusic.loop = true;
    
    // Пытаемся запустить фоновую музыку при загрузке
    bgMusic.play().catch(e => {
        console.log("Автовоспроизведение заблокировано. Нажми на значок музыки.");
    });
}

if (resultMusic) resultMusic.volume = 0.6;

// Функция проигрывания звука результата (всегда играет, независимо от настроек фона)
function playResultSound() {
    if (resultMusic) {
        resultMusic.currentTime = 0;
        resultMusic.play().catch(e => console.log("Не удалось проиграть звук результата"));
    }
}

// Управление фоновой музыкой
const musicToggleBtn = document.getElementById('musicToggleBtn');
const musicIcon = document.getElementById('musicIcon');

function toggleBackgroundMusic() {
    if (!bgMusic) return;
    
    if (isMusicMuted) {
        // Включаем музыку
        bgMusic.play().catch(e => console.log("Не удалось включить музыку"));
        isMusicMuted = false;
        if (musicIcon) musicIcon.textContent = '🔊';
    } else {
        // Выключаем музыку
        bgMusic.pause();
        isMusicMuted = true;
        if (musicIcon) musicIcon.textContent = '🔇';
    }
}

if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleBackgroundMusic);
}

// ------------------------------------------------------------------
// ОСТАЛЬНЫЕ ФУНКЦИИ
// ------------------------------------------------------------------
let currentBuild = {
    boss: "", weapon1: "", weapon2: "", charm: "", super: "", challenge: ""
};

let isSpinning = false;
let spinTimeouts = [];
let spinIntervals = [];

function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getWeaponOrEmpty() {
    if (Math.random() < 0.15) return null;
    return randomItem(weaponsList);
}

function getSuperOrEmpty() {
    if (Math.random() < 0.10) return null;
    return randomItem(supersList);
}

function randomWeaponDifferentFrom(excludePath) {
    if (excludePath === null) {
        if (Math.random() < 0.15) return null;
        return randomItem(weaponsList);
    }
    let available = weaponsList.filter(w => w !== excludePath);
    if (available.length === 0) return randomItem(weaponsList);
    if (Math.random() < 0.15) return null;
    return randomItem(available);
}

function setWeaponImage(imgElement, circleElement, weaponPath) {
    if (weaponPath === null) {
        circleElement.classList.add('empty');
        let placeholder = circleElement.querySelector('.empty-placeholder');
        if (!placeholder) {
            placeholder = document.createElement('div');
            placeholder.className = 'empty-placeholder';
            placeholder.textContent = '❌';
            circleElement.appendChild(placeholder);
        }
        imgElement.style.display = 'none';
        placeholder.style.display = 'flex';
    } else {
        circleElement.classList.remove('empty');
        const placeholder = circleElement.querySelector('.empty-placeholder');
        if (placeholder) placeholder.style.display = 'none';
        imgElement.style.display = 'block';
        imgElement.src = weaponPath;
    }
}

function setSuperImage(imgElement, circleElement, superPath) {
    if (superPath === null) {
        circleElement.classList.add('empty');
        let placeholder = circleElement.querySelector('.empty-placeholder');
        if (!placeholder) {
            placeholder = document.createElement('div');
            placeholder.className = 'empty-placeholder';
            placeholder.textContent = '💀';
            circleElement.appendChild(placeholder);
        }
        imgElement.style.display = 'none';
        placeholder.style.display = 'flex';
    } else {
        circleElement.classList.remove('empty');
        const placeholder = circleElement.querySelector('.empty-placeholder');
        if (placeholder) placeholder.style.display = 'none';
        imgElement.style.display = 'block';
        imgElement.src = superPath;
    }
}

async function generateRandomBuildWithSpin() {
    if (isSpinning) {
        messageArea.innerText = "Подожди, анимация уже идёт!";
        return;
    }
    
    isSpinning = true;
    spinBtn.disabled = true;
    proveBtn.disabled = true;
    messageArea.innerHTML = "Крутим...";
    
    [bossCircle, weapon1Circle, weapon2Circle, charmCircle, superCircle].forEach(el => {
        if (el) el.classList.add('spinning');
    });
    
    let bossInterval = setInterval(() => { bossImg.src = randomItem(bossesList); }, 60);
    let w1Interval = setInterval(() => { 
        let randomW = getWeaponOrEmpty();
        setWeaponImage(weapon1Img, weapon1Circle, randomW);
    }, 60);
    let w2Interval = setInterval(() => { 
        let randomW = getWeaponOrEmpty();
        setWeaponImage(weapon2Img, weapon2Circle, randomW);
    }, 60);
    let charmInterval = setInterval(() => { charmImg.src = randomItem(charmsList); }, 60);
    let superInterval = setInterval(() => { 
        let randomS = getSuperOrEmpty();
        setSuperImage(superImg, superCircle, randomS);
    }, 60);
    
    spinIntervals = [bossInterval, w1Interval, w2Interval, charmInterval, superInterval];
    
    let finalBoss, finalW1, finalW2, finalCharm, finalSuper;
    
    // БОСС (800ms) + звук
    await new Promise(resolve => setTimeout(() => {
        clearInterval(bossInterval);
        finalBoss = randomItem(bossesList);
        bossImg.src = finalBoss;
        bossCircle.classList.remove('spinning');
        playResultSound();
        resolve();
    }, 7000));
    
    // ОРУЖИЕ 1 (1100ms) + звук
    await new Promise(resolve => setTimeout(() => {
        clearInterval(w1Interval);
        finalW1 = getWeaponOrEmpty();
        setWeaponImage(weapon1Img, weapon1Circle, finalW1);
        weapon1Circle.classList.remove('spinning');
        playResultSound();
        resolve();
    }, 1100));
    
    // ОРУЖИЕ 2 (1400ms) + звук
    await new Promise(resolve => setTimeout(() => {
        clearInterval(w2Interval);
        finalW2 = randomWeaponDifferentFrom(finalW1);
        setWeaponImage(weapon2Img, weapon2Circle, finalW2);
        weapon2Circle.classList.remove('spinning');
        playResultSound();
        resolve();
    }, 1400));
    
    // УСИЛЕНИЕ (1700ms) + звук
    await new Promise(resolve => setTimeout(() => {
        clearInterval(charmInterval);
        finalCharm = randomItem(charmsList);
        charmImg.src = finalCharm;
        charmCircle.classList.remove('spinning');
        playResultSound();
        resolve();
    }, 1200));
    
    // ЭФФЕКТ (2000ms) + звук
    await new Promise(resolve => setTimeout(() => {
        clearInterval(superInterval);
        finalSuper = getSuperOrEmpty();
        setSuperImage(superImg, superCircle, finalSuper);
        superCircle.classList.remove('spinning');
        playResultSound();
        resolve();
    }, 1000));
    
    // Усложнение
    let challenge = "";
    if (challengeToggle.checked) {
        challenge = randomItem(challengesList);
        challengeText.innerText = challenge;
    } else {
        challengeText.innerText = "Без усложнения";
    }
    
    currentBuild = {
        boss: finalBoss.split('/').pop(),
        weapon1: finalW1 === null ? "НЕТ ОРУЖИЯ" : finalW1.split('/').pop(),
        weapon2: finalW2 === null ? "НЕТ ОРУЖИЯ" : finalW2.split('/').pop(),
        charm: finalCharm.split('/').pop(),
        super: finalSuper === null ? "НЕТ ЭФФЕКТА" : finalSuper.split('/').pop(),
        challenge: challengeToggle.checked ? challenge : "Без усложнения"
    };
    
    isSpinning = false;
    spinBtn.disabled = false;
    proveBtn.disabled = false;
    messageArea.innerHTML = "Билд готов! Удачи!";
}

function generateRandomBuildStatic() {
    const bossPath = randomItem(bossesList);
    bossImg.src = bossPath;
    
    const w1 = getWeaponOrEmpty();
    setWeaponImage(weapon1Img, weapon1Circle, w1);
    
    let w2 = randomWeaponDifferentFrom(w1);
    setWeaponImage(weapon2Img, weapon2Circle, w2);
    
    const charm = randomItem(charmsList);
    charmImg.src = charm;
    
    const superItem = getSuperOrEmpty();
    setSuperImage(superImg, superCircle, superItem);
    
    let challenge = "";
    if (challengeToggle.checked) {
        challenge = randomItem(challengesList);
        challengeText.innerText = challenge;
    } else {
        challengeText.innerText = "Без усложнения";
    }
    
    currentBuild = {
        boss: bossPath.split('/').pop(),
        weapon1: w1 === null ? "НЕТ ОРУЖИЯ" : w1.split('/').pop(),
        weapon2: w2 === null ? "НЕТ ОРУЖИЯ" : w2.split('/').pop(),
        charm: charm.split('/').pop(),
        super: superItem === null ? "НЕТ ЭФФЕКТА" : superItem.split('/').pop(),
        challenge: challengeToggle.checked ? challenge : "Без усложнения"
    };
}

function saveProof() {
    if (!currentBuild.boss) {
        messageArea.innerText = "Сначала сгенерируй билд!";
        return;
    }
    
    const proofLink = prompt("📸 Вставь ссылку на скриншот/видео:\nДокажи, что прошёл бой с этим билдом!");
    if (!proofLink) return;
    
    const winRecord = {
        id: Date.now(),
        build: { ...currentBuild },
        proofUrl: proofLink,
        date: new Date().toLocaleString()
    };
    
    let wins = JSON.parse(localStorage.getItem("cupheadWins") || "[]");
    wins.push(winRecord);
    localStorage.setItem("cupheadWins", JSON.stringify(wins));
    
    messageArea.innerHTML = `✅ Победа засчитана!<br>🧾 У тебя ${wins.length} доказанных челленджей.`;
}

spinBtn.addEventListener('click', generateRandomBuildWithSpin);
proveBtn.addEventListener('click', saveProof);

challengeToggle.addEventListener('change', () => {
    if (!isSpinning) {
        if (challengeToggle.checked) {
            challengeText.innerText = randomItem(challengesList);
            messageArea.innerHTML = "Усложнения включены!";
            currentBuild.challenge = challengeText.innerText;
        } else {
            challengeText.innerText = "Без усложнения";
            messageArea.innerHTML = "Усложнения выключены";
            currentBuild.challenge = "Без усложнения";
        }
    }
});

generateRandomBuildStatic();