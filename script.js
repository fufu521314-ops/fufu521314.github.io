// script.js

// 將占卜結果資料統一集中在此，方便日後修改文字與主題
const fortunes = [
    {
        name: "大吉 (Great Blessing) ✨",
        description: "星辰為你指路，今日運勢不可阻擋！",
        work: "工作順利，將有意外的收穫或貴人相助，大膽提出你的想法。",
        study: "思緒清晰，學習效率極高，考試或報告都能獲得優異成績。",
        love: "桃花盛開，有機會遇到令人心動的對象，或與伴侶感情升溫。",
        money: "財運亨通，投資或理財有不錯的回報，但也別忘了適當儲蓄。",
        conclusion: "大膽前進吧，宇宙都站在你這邊！"
    },
    {
        name: "中吉 (Middle Blessing) 🌟",
        description: "平穩之中帶有驚喜，是個愉快的一天。",
        work: "日常任務能順利完成，與同事合作愉快，效率不錯。",
        study: "按部就班就能有穩定的進步，適合積累基礎知識。",
        love: "感情狀態穩定，適合安排溫馨的小約會。",
        money: "收支平衡，或許會有一點小確幸般的額外收入。",
        conclusion: "保持微笑，好運自然會靠近你！"
    },
    {
        name: "小吉 (Small Blessing) 🍀",
        description: "微小的幸運正在你身邊悄悄發生。",
        work: "可能會遇到一點小挑戰，但最終都能迎刃而解。",
        study: "需要稍微集中注意力，克服分心後就能有所收穫。",
        love: "一句體貼的話語就能讓對方開心，注重溝通的細節。",
        money: "不宜進行大額投資，保守理財為上策。",
        conclusion: "用心感受生活中的每一點善意。"
    },
    {
        name: "吉 (Blessing) 🕊️",
        description: "整體平順，無風無浪也是一種幸福。",
        work: "例行公事為主，保持耐心完成即可。",
        study: "適合複習舊進度，溫故而知新。",
        love: "平淡是福，單身者可多參加社交活動擴展圈子。",
        money: "正常收入，無破財之虞，可考慮買個小禮物犒賞自己。",
        conclusion: "穩紮穩打，平靜的心能看見更遠的路。"
    },
    {
        name: "末吉 (Ending Blessing) 🌿",
        description: "好運來得稍晚，但終究會到來。",
        work: "上午可能有些忙亂，下午會逐漸步入正軌。",
        study: "遇到瓶頸別氣餒，換個思考角度就能豁然開朗。",
        love: "有些小誤會需要及時澄清，坦誠相待是關鍵。",
        money: "可能會有預期外的支出，購物前請三思。",
        conclusion: "耐心等待，迷霧散去後就是晴天！"
    },
    {
        name: "平 (Neutral) ⚖️",
        description: "運勢平平，一切取決於你的努力。",
        work: "一分耕耘一分收穫，沒有捷徑可走。",
        study: "狀態普通，建議制定明確的計畫按表操課。",
        love: "感情平淡，需要主動製造一點驚喜與浪漫。",
        money: "守財為主，避免衝動消費。",
        conclusion: "平凡的一天，也能因為你的行動而不凡。"
    },
    {
        name: "小凶 (Small Curse) 🌧️",
        description: "偶有陣雨，記得帶把傘出門。",
        work: "可能會有些突發狀況，請保持冷靜應對，避免急躁。",
        study: "注意力容易渙散，建議分段學習，多休息。",
        love: "容易因為小事發生口角，各退一步海闊天空。",
        money: "當心遺失小物品或不必要的罰款支出。",
        conclusion: "烏雲總會散去，小心謹慎即可平安度過。"
    },
    {
        name: "凶 (Curse) 🌩️",
        description: "挑戰變多，今天是鍛鍊心智的好時機。",
        work: "壓力較大，任務繁重，建議尋求團隊協助，不要硬撐。",
        study: "遇到難題容易卡關，不如先暫停，明天再戰。",
        love: "容易產生信任危機，給彼此多一點空間與包容。",
        money: "財運不佳，避免任何形式的賭博或高風險投資。",
        conclusion: "逆風飛翔雖然辛苦，但也飛得最高！"
    },
    {
        name: "大凶 (Great Curse) ⛈️",
        description: "運勢低迷，宜靜不宜動。",
        work: "容易犯錯或被誤解，重要決策請延後再議，低調行事。",
        study: "根本無心學習，硬逼自己效果也不好，去散散步吧。",
        love: "避免在今天討論嚴肅話題，以免不歡而散。",
        money: "有破財風險，看緊錢包，拒絕不必要的應酬。",
        conclusion: "觸底就會反彈，明天一定會比今天更好！"
    },
    {
        name: "神蹟 (Miracle) 🌌",
        description: "極其罕見的奇蹟降臨，今天是你的幸運日！",
        work: "靈感爆發，表現令人驚豔，是展露頭角的絕佳時機。",
        study: "如同打通任督二脈，任何難題都能輕鬆破解。",
        love: "充滿魅力的你，走到哪都是焦點，浪漫際遇就在轉角。",
        money: "財神爺敲門，可能有意想不到的財富降臨。",
        conclusion: "把握機會，去實現你最渴望的夢想吧！"
    }
];

// 取得DOM元素
const startSection = document.getElementById('start-section');
const loadingSection = document.getElementById('loading-section');
const resultSection = document.getElementById('result-section');

const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

// 綁定按鈕事件
drawBtn.addEventListener('click', performDivination);
retryBtn.addEventListener('click', resetDivination);

function performDivination() {
    // 隱藏開始區域，顯示載入動畫
    startSection.classList.remove('active');
    startSection.classList.add('hidden');
    
    loadingSection.classList.remove('hidden');
    loadingSection.classList.add('active');

    // 模擬行星運轉與連結能量的過程 (延遲 1.5 秒後顯示結果)
    setTimeout(() => {
        showResult();
    }, 1500);
}

function showResult() {
    // 隨機抽取一個占卜結果
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const result = fortunes[randomIndex];

    // 更新結果畫面內容
    document.getElementById('result-name').textContent = result.name;
    document.getElementById('result-desc').textContent = result.description;
    document.getElementById('result-work').textContent = result.work;
    document.getElementById('result-study').textContent = result.study;
    document.getElementById('result-love').textContent = result.love;
    document.getElementById('result-money').textContent = result.money;
    document.getElementById('result-conclusion').textContent = result.conclusion;

    // 隱藏載入動畫，顯示占卜結果
    loadingSection.classList.remove('active');
    loadingSection.classList.add('hidden');
    
    resultSection.classList.remove('hidden');
    resultSection.classList.add('active');
}

function resetDivination() {
    // 重置畫面狀態，準備下一次占卜
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    
    startSection.classList.remove('hidden');
    startSection.classList.add('active');
}
