// DOM元素
const navBtns = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const alertList = document.getElementById('alertList');
const refreshBtn = document.getElementById('refreshBtn');
const updateTimeEl = document.getElementById('updateTime');
const mapPoints = document.getElementById('mapPoints');
const knowledgeWrap = document.getElementById('knowledgeWrap');
const saveWrap = document.getElementById('saveWrap');
const locateBtn = document.getElementById('locateBtn');
const locationDebug = document.getElementById('locationDebug');

// 模拟灾害预警数据
let disasterData = [
    {
        type: "暴雨预警",
        level: "red",
        levelName: "红色预警（特别严重）",
        area: "河南濮阳、安阳、鹤壁",
        time: "2026-07-14 08:30",
        desc: "未来24小时将出现特大暴雨，累计降雨量250mm以上，极易引发城市内涝、山洪、山体滑坡。"
    },
    {
        type: "台风预警",
        level: "orange",
        levelName: "橙色预警（严重）",
        area: "浙江温州、台州沿海",
        time: "2026-07-14 07:10",
        desc: "台风中心风力12~14级，伴随风暴潮，沿海居民立即转移至高地避险。"
    },
    {
        type: "地质滑坡预警",
        level: "yellow",
        levelName: "黄色预警（较重）",
        area: "四川雅安、乐山山区",
        time: "2026-07-14 06:45",
        desc: "持续降雨导致山体土壤饱和，山区道路、村落存在滑坡、泥石流风险。"
    },
    {
        type: "高温干旱预警",
        level: "blue",
        levelName: "蓝色预警（一般）",
        area: "新疆吐鲁番、哈密",
        time: "2026-07-14 09:00",
        desc: "连续7日最高气温超38℃，户外作业需做好防暑，节约用水。"
    },
    {
        type: "洪水预警",
        level: "orange",
        levelName: "橙色预警（严重）",
        area: "湖南洞庭湖流域",
        time: "2026-07-14 08:00",
        desc: "河流水位超警戒水位，低洼村庄、农田有漫堤淹没风险。"
    }
];

// 灾害科普数据
const knowledgeData = [
    {title:"暴雨灾害",text:"暴雨分为小雨、中雨、大雨、暴雨、大暴雨、特大暴雨，短时间强降雨易引发内涝、山洪、泥石流。"},
    {title:"台风灾害",text:"台风中心风力≥12级，伴随狂风、暴雨、风暴潮，对沿海建筑、渔业、交通破坏极强。"},
    {title:"地震灾害",text:"地壳快速释放能量引发震动，次生灾害包含滑坡、火灾、堰塞湖，破坏力极强。"},
    {title:"山体滑坡泥石流",text:"山区连续降雨后土体松动，滑坡速度快、掩埋性强，雨季山区尽量避免进山。"},
    {title:"寒潮霜冻",text:"冷空气快速入侵，气温骤降10℃以上，冻害农作物、道路结冰影响出行。"},
    {title:"干旱高温",text:"长期无降水导致水源短缺，高温易引发中暑、山林火灾，农业大幅减产。"}
];

// 自救指南数据
const saveData = [
    {title:"暴雨内涝自救",text:"1.远离地下车库、低洼河道；2.不蹚未知积水，防止触电；3.快速向高处楼房、高地转移；4.储备饮用水、应急食物。"},
    {title:"台风避险方法",text:"1.提前加固门窗，转移阳台重物；2.不靠近海岸、广告牌、大树；3.居住低洼地区提前撤离；4.断电减少漏电风险。"},
    {title:"地震逃生技巧",text:"1.室内蹲伏护住头部，躲承重墙角落；2.不乘坐电梯；3.室外远离高楼、桥梁；4.避开山体陡坡。"},
    {title:"滑坡泥石流自救",text:"1.发现泥土滚落立刻向两侧山坡横向逃离；2.不在山谷、河道停留；3.雨后不进山；4.提前关注地质预警。"},
    {title:"洪水逃生要点",text:"1.向高处高地、山坡转移；2.来不及撤离爬上坚固屋顶；3.抓住漂浮木板、救生器材；4.远离电线、水库堤坝。"},
    {title:"高温防暑措施",text:"1.减少正午户外作业；2.多补充淡盐水；3.常备藿香正气水；4.避免长时间密闭车内停留。"}
];

// 地图点位（left横向百分比 top纵向百分比）
const mapPointList = [
    {left:"22%",top:"42%",level:"red"},
    {left:"78%",top:"35%",level:"orange"},
    {left:"30%",top:"62%",level:"yellow"},
    {left:"12%",top:"48%",level:"blue"},
    {left:"65%",top:"55%",level:"orange"}
];

// 页面切换
navBtns.forEach(btn=>{
    btn.onclick = ()=>{
        const tab = btn.dataset.tab;
        navBtns.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        pages.forEach(p=>p.classList.remove("show"));
        document.querySelector(`.page-${tab}`).classList.add("show");
    }
});

// 渲染预警列表
function renderAlert(){
    alertList.innerHTML = "";
    disasterData.forEach(item=>{
        const div = document.createElement("div");
        div.className = `alert-card ${item.level}`;
        div.innerHTML = `
            <h3>${item.type} · ${item.levelName}</h3>
            <div class="alert-info">发布地区：${item.area}</div>
            <div class="alert-info">发布时间：${item.time}</div>
            <div class="alert-info">预警说明：${item.desc}</div>
        `;
        alertList.appendChild(div);
    })
}

// 渲染地图灾害点位
function renderMap(){
    mapPoints.innerHTML = "";
    mapPointList.forEach(p=>{
        const dot = document.createElement("div");
        dot.className = `map-point point-${p.level}`;
        dot.style.left = p.left;
        dot.style.top = p.top;
        mapPoints.appendChild(dot);
    })
}

// 在地图绘制用户当前位置标记
function renderUserLocation(lat, lng) {
    // 删除旧标记
    const oldMarker = document.getElementById('userMarker');
    if(oldMarker) oldMarker.remove();

    const marker = document.createElement('div');
    marker.id = 'userMarker';
    marker.style.position = 'absolute';
    marker.style.width = '16px';
    marker.style.height = '16px';
    marker.style.borderRadius = '50%';
    marker.style.background = '#00ccff';
    marker.style.border = '2px solid #fff';
    marker.style.transform = 'translate(-50%, -50%)';
    marker.style.zIndex = '99';
    marker.title = `我的位置 纬度:${lat.toFixed(4)} 经度:${lng.toFixed(4)}`;

    // 经纬度映射到简易中国地图百分比范围
    // 经度 75 ~ 135 ｜纬度 20 ~ 50
    const leftPercent = 10 + (Number(lng) - 75) / 60 * 80;
    const topPercent = 80 - (Number(lat) - 20) / 30 * 70;

    marker.style.left = `${leftPercent}%`;
    marker.style.top = `${topPercent}%`;
    mapPoints.appendChild(marker);
}

// 渲染科普
function renderKnowledge(){
    knowledgeWrap.innerHTML = "";
    knowledgeData.forEach(k=>{
        const div = document.createElement("div");
        div.className = "card-item";
        div.innerHTML = `<h3>${k.title}</h3><p>${k.text}</p>`;
        knowledgeWrap.appendChild(div);
    })
}

// 渲染自救指南
function renderSave(){
    saveWrap.innerHTML = "";
    saveData.forEach(s=>{
        const div = document.createElement("div");
        div.className = "card-item";
        div.innerHTML = `<h3>${s.title}</h3><p>${s.text}</p>`;
        saveWrap.appendChild(div);
    })
}

// 刷新按钮
refreshBtn.onclick = ()=>{
    const now = new Date();
    const timeStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    updateTimeEl.innerText = `数据更新时间：${timeStr}`;
    alert("预警模拟数据已刷新");
}

// 获取定位函数（仅点击触发，解决浏览器拦截）
function getUserLocation(){
    locationDebug.innerText = "📍 正在请求位置授权，请在弹窗点击【允许】...";
    if(!navigator.geolocation){
        locationDebug.innerText = "❌ 当前浏览器不支持定位功能，建议使用Chrome/Edge";
        return;
    }
    const geoOption = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };
    navigator.geolocation.getCurrentPosition(
        function(pos){
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            const accuracy = pos.coords.accuracy;
            locationDebug.innerHTML = `
                ✅ 定位成功<br>
                纬度：${lat.toFixed(6)}｜经度：${lng.toFixed(6)}<br>
                定位精度：±${accuracy}米
                ${accuracy > 500 ? "<br>提示：精度大于500米，仅城市级定位（电脑无GPS为正常现象）" : ""}
            `;
            renderUserLocation(lat, lng);
        },
        function(err){
            let errMsg = "";
            switch(err.code){
                case err.PERMISSION_DENIED:
                    errMsg = "❌ 你拒绝了位置权限，请点击地址栏左侧锁图标，开启网站【位置】权限后重试";
                    break;
                case err.POSITION_UNAVAILABLE:
                    errMsg = "❌ 位置信息获取失败，网络或设备定位模块异常";
                    break;
                case err.TIMEOUT:
                    errMsg = "❌ 定位请求超时，检查网络或手机GPS是否开启";
                    break;
                default:
                    errMsg = `❌ 定位未知错误：${err.message}`;
            }
            locationDebug.innerText = errMsg;
        },
        geoOption
    )
}

// 绑定定位点击事件
locateBtn.addEventListener('click', getUserLocation);

// 页面初始化加载
window.onload = ()=>{
    renderAlert();
    renderMap();
    renderKnowledge();
    renderSave();
}
