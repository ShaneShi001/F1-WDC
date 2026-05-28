const standings = [
  { pos: 1, driver: "Kimi Antonelli", code: "ANT", team: "Mercedes", pts: 131 },
  { pos: 2, driver: "George Russell", code: "RUS", team: "Mercedes", pts: 88 },
  { pos: 3, driver: "Charles Leclerc", code: "LEC", team: "Ferrari", pts: 75 },
  { pos: 4, driver: "Lewis Hamilton", code: "HAM", team: "Ferrari", pts: 72 },
  { pos: 5, driver: "Lando Norris", code: "NOR", team: "McLaren", pts: 58 },
  { pos: 6, driver: "Oscar Piastri", code: "PIA", team: "McLaren", pts: 48 },
  { pos: 7, driver: "Max Verstappen", code: "VER", team: "Red Bull Racing", pts: 43 },
  { pos: 8, driver: "Pierre Gasly", code: "GAS", team: "Alpine", pts: 20 },
  { pos: 9, driver: "Oliver Bearman", code: "BEA", team: "Haas F1 Team", pts: 18 },
  { pos: 10, driver: "Liam Lawson", code: "LAW", team: "Racing Bulls", pts: 16 },
  { pos: 11, driver: "Franco Colapinto", code: "COL", team: "Alpine", pts: 15 },
  { pos: 12, driver: "Isack Hadjar", code: "HAD", team: "Red Bull Racing", pts: 14 },
  { pos: 13, driver: "Carlos Sainz", code: "SAI", team: "Williams", pts: 6 },
  { pos: 14, driver: "Arvid Lindblad", code: "LIN", team: "Racing Bulls", pts: 5 },
  { pos: 15, driver: "Gabriel Bortoleto", code: "BOR", team: "Audi", pts: 2 },
  { pos: 16, driver: "Esteban Ocon", code: "OCO", team: "Haas F1 Team", pts: 1 },
  { pos: 17, driver: "Alexander Albon", code: "ALB", team: "Williams", pts: 1 },
  { pos: 18, driver: "Nico Hulkenberg", code: "HUL", team: "Audi", pts: 0 },
  { pos: 19, driver: "Valtteri Bottas", code: "BOT", team: "Cadillac", pts: 0 },
  { pos: 20, driver: "Sergio Perez", code: "PER", team: "Cadillac", pts: 0 },
  { pos: 21, driver: "Lance Stroll", code: "STR", team: "Aston Martin", pts: 0 },
  { pos: 22, driver: "Fernando Alonso", code: "ALO", team: "Aston Martin", pts: 0 },
];

const calendar = [
  ["Australia", "澳大利亚", "Albert Park Grand Prix Circuit, Melbourne", "2026-03-08", "12:00", true, false],
  ["China", "中国", "Shanghai International Circuit, Shanghai", "2026-03-15", "15:00", true, true],
  ["Japan", "日本", "Suzuka Circuit, Suzuka", "2026-03-29", "13:00", true, false],
  ["Miami", "迈阿密", "Miami International Autodrome, Miami Gardens", "2026-05-04", "01:00", true, true],
  ["Canada", "加拿大", "Circuit Gilles-Villeneuve, Montreal", "2026-05-25", "04:00", true, true],
  ["Monaco", "摩纳哥", "Circuit de Monaco, Monte Carlo", "2026-06-07", "21:00", false, false],
  ["Barcelona-Catalunya", "巴塞罗那-加泰罗尼亚", "Circuit de Barcelona-Catalunya, Barcelona", "2026-06-14", "21:00", false, false],
  ["Austria", "奥地利", "Red Bull Ring, Spielberg", "2026-06-28", "21:00", false, false],
  ["Great Britain", "英国", "Silverstone Circuit, Silverstone", "2026-07-05", "22:00", false, true],
  ["Belgium", "比利时", "Circuit de Spa-Francorchamps, Stavelot", "2026-07-19", "21:00", false, false],
  ["Hungary", "匈牙利", "Hungaroring, Budapest", "2026-07-26", "21:00", false, false],
  ["Netherlands", "荷兰", "Circuit Zandvoort, Zandvoort", "2026-08-23", "21:00", false, true],
  ["Italy", "意大利", "Autodromo Nazionale Monza, Monza", "2026-09-06", "21:00", false, false],
  ["Spain", "西班牙", "Madring, Madrid", "2026-09-13", "21:00", false, false],
  ["Azerbaijan", "阿塞拜疆", "Baku City Circuit, Baku", "2026-09-26", "19:00", false, false],
  ["Singapore", "新加坡", "Marina Bay Street Circuit, Singapore", "2026-10-11", "20:00", false, true],
  ["United States", "美国", "Circuit of the Americas, Austin", "2026-10-26", "03:00", false, false],
  ["Mexico City", "墨西哥城", "Autodromo Hermanos Rodriguez, Mexico City", "2026-11-02", "04:00", false, false],
  ["Brazil", "巴西", "Interlagos, Sao Paulo", "2026-11-09", "01:00", false, false],
  ["Las Vegas", "拉斯维加斯", "Las Vegas Street Circuit, Las Vegas", "2026-11-22", "12:00", false, false],
  ["Qatar", "卡塔尔", "Lusail International Circuit, Lusail", "2026-11-30", "00:00", false, false],
  ["Abu Dhabi", "阿布扎比", "Yas Marina Circuit, Abu Dhabi", "2026-12-06", "21:00", false, false],
].map((race, index) => ({
  round: index + 1,
  key: race[0],
  name: race[1],
  circuit: race[2],
  date: race[3],
  beijingTime: race[4],
  done: race[5],
  sprint: race[6],
}));

const podiums = [
  { event: "Australia", label: "澳大利亚", type: "race", date: "2026-03-08", top3: ["George Russell", "Kimi Antonelli", "Charles Leclerc"] },
  { event: "China", label: "中国", type: "sprint", date: "2026-03-14", top3: ["George Russell", "Charles Leclerc", "Lewis Hamilton"] },
  { event: "China", label: "中国", type: "race", date: "2026-03-15", top3: ["Kimi Antonelli", "George Russell", "Lewis Hamilton"] },
  { event: "Japan", label: "日本", type: "race", date: "2026-03-29", top3: ["Kimi Antonelli", "Oscar Piastri", "Charles Leclerc"] },
  { event: "Miami", label: "迈阿密", type: "sprint", date: "2026-05-03", top3: ["Lando Norris", "Oscar Piastri", "Charles Leclerc"] },
  { event: "Miami", label: "迈阿密", type: "race", date: "2026-05-04", top3: ["Kimi Antonelli", "Lando Norris", "Oscar Piastri"] },
  { event: "Canada", label: "加拿大", type: "sprint", date: "2026-05-24", top3: ["George Russell", "Lando Norris", "Kimi Antonelli"] },
  { event: "Canada", label: "加拿大", type: "race", date: "2026-05-25", top3: ["Kimi Antonelli", "Lewis Hamilton", "Max Verstappen"] },
];

const racePoints = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const sprintPoints = [8, 7, 6, 5, 4, 3, 2, 1];
const remainingRaces = calendar.filter((race) => !race.done).length;
const remainingSprints = calendar.filter((race) => !race.done && race.sprint).length;
const topTeamStrength = {
  Mercedes: { pace: 92, strategy: 82, reliability: 91, tyre: 84, street: 80, aero: 90, power: 88 },
  Ferrari: { pace: 87, strategy: 73, reliability: 84, tyre: 80, street: 90, aero: 85, power: 91 },
  McLaren: { pace: 86, strategy: 82, reliability: 86, tyre: 91, street: 78, aero: 91, power: 84 },
  "Red Bull Racing": { pace: 84, strategy: 88, reliability: 83, tyre: 83, street: 82, aero: 87, power: 86 },
  Alpine: { pace: 70, strategy: 72, reliability: 76, tyre: 74, street: 68, aero: 72, power: 73 },
  "Haas F1 Team": { pace: 66, strategy: 68, reliability: 72, tyre: 70, street: 65, aero: 66, power: 72 },
  "Racing Bulls": { pace: 67, strategy: 70, reliability: 73, tyre: 69, street: 73, aero: 68, power: 69 },
  Williams: { pace: 64, strategy: 67, reliability: 71, tyre: 64, street: 60, aero: 63, power: 74 },
  Audi: { pace: 61, strategy: 66, reliability: 69, tyre: 63, street: 60, aero: 61, power: 66 },
  Cadillac: { pace: 57, strategy: 62, reliability: 64, tyre: 58, street: 56, aero: 57, power: 62 },
  "Aston Martin": { pace: 58, strategy: 68, reliability: 70, tyre: 61, street: 65, aero: 59, power: 63 },
};

const driverProfiles = {
  "Kimi Antonelli": { form: 92, qualifying: 86, racecraft: 86, consistency: 82, wet: 78, street: 78, tyre: 82, pressure: 76, development: 88 },
  "George Russell": { form: 84, qualifying: 89, racecraft: 84, consistency: 88, wet: 84, street: 82, tyre: 82, pressure: 84, development: 80 },
  "Charles Leclerc": { form: 83, qualifying: 94, racecraft: 85, consistency: 80, wet: 82, street: 92, tyre: 79, pressure: 82, development: 78 },
  "Lewis Hamilton": { form: 82, qualifying: 84, racecraft: 91, consistency: 86, wet: 92, street: 88, tyre: 89, pressure: 92, development: 78 },
  "Lando Norris": { form: 79, qualifying: 86, racecraft: 86, consistency: 82, wet: 86, street: 78, tyre: 90, pressure: 79, development: 84 },
  "Oscar Piastri": { form: 77, qualifying: 84, racecraft: 84, consistency: 86, wet: 78, street: 76, tyre: 88, pressure: 80, development: 85 },
  "Max Verstappen": { form: 76, qualifying: 92, racecraft: 96, consistency: 93, wet: 95, street: 86, tyre: 88, pressure: 95, development: 78 },
  "Pierre Gasly": { form: 65, qualifying: 77, racecraft: 76, consistency: 76, wet: 79, street: 74, tyre: 76, pressure: 75, development: 70 },
  "Oliver Bearman": { form: 63, qualifying: 72, racecraft: 72, consistency: 70, wet: 70, street: 70, tyre: 72, pressure: 68, development: 78 },
  "Liam Lawson": { form: 62, qualifying: 72, racecraft: 72, consistency: 69, wet: 72, street: 72, tyre: 69, pressure: 69, development: 74 },
  "Franco Colapinto": { form: 61, qualifying: 70, racecraft: 71, consistency: 68, wet: 69, street: 68, tyre: 70, pressure: 68, development: 75 },
  "Isack Hadjar": { form: 60, qualifying: 72, racecraft: 70, consistency: 67, wet: 69, street: 69, tyre: 68, pressure: 67, development: 78 },
  "Carlos Sainz": { form: 59, qualifying: 80, racecraft: 84, consistency: 85, wet: 78, street: 84, tyre: 83, pressure: 83, development: 72 },
  "Arvid Lindblad": { form: 56, qualifying: 68, racecraft: 67, consistency: 64, wet: 66, street: 66, tyre: 66, pressure: 64, development: 80 },
  "Gabriel Bortoleto": { form: 54, qualifying: 68, racecraft: 68, consistency: 66, wet: 65, street: 64, tyre: 66, pressure: 65, development: 77 },
  "Esteban Ocon": { form: 54, qualifying: 73, racecraft: 76, consistency: 74, wet: 76, street: 72, tyre: 72, pressure: 74, development: 68 },
  "Alexander Albon": { form: 54, qualifying: 76, racecraft: 76, consistency: 76, wet: 75, street: 72, tyre: 70, pressure: 75, development: 68 },
  "Nico Hulkenberg": { form: 51, qualifying: 75, racecraft: 72, consistency: 76, wet: 74, street: 70, tyre: 70, pressure: 72, development: 64 },
  "Valtteri Bottas": { form: 48, qualifying: 74, racecraft: 72, consistency: 75, wet: 72, street: 68, tyre: 70, pressure: 72, development: 62 },
  "Sergio Perez": { form: 48, qualifying: 70, racecraft: 76, consistency: 68, wet: 76, street: 78, tyre: 74, pressure: 70, development: 60 },
  "Lance Stroll": { form: 47, qualifying: 66, racecraft: 68, consistency: 62, wet: 74, street: 68, tyre: 66, pressure: 62, development: 60 },
  "Fernando Alonso": { form: 50, qualifying: 82, racecraft: 89, consistency: 84, wet: 87, street: 82, tyre: 83, pressure: 88, development: 62 },
};

const futureTrackProfiles = {
  Monaco: { traits: ["street", "qualifying"], historical: { "Charles Leclerc": 9, "Max Verstappen": 7, "Lewis Hamilton": 7, "Fernando Alonso": 5, "Carlos Sainz": 4 } },
  "Barcelona-Catalunya": { traits: ["aero", "tyre"], historical: { "Lewis Hamilton": 8, "Max Verstappen": 8, "Lando Norris": 4, "Charles Leclerc": 4, "George Russell": 3 } },
  Austria: { traits: ["power", "racecraft"], historical: { "Max Verstappen": 9, "Charles Leclerc": 5, "Lewis Hamilton": 4, "Lando Norris": 4, "George Russell": 3 } },
  "Great Britain": { traits: ["aero", "wet"], historical: { "Lewis Hamilton": 10, "Max Verstappen": 6, "Lando Norris": 5, "George Russell": 4, "Oscar Piastri": 3 } },
  Belgium: { traits: ["power", "wet", "racecraft"], historical: { "Max Verstappen": 10, "Lewis Hamilton": 7, "Charles Leclerc": 5, "Oscar Piastri": 3, "George Russell": 3 } },
  Hungary: { traits: ["tyre", "qualifying"], historical: { "Lewis Hamilton": 9, "Max Verstappen": 6, "Lando Norris": 5, "Oscar Piastri": 4, "Charles Leclerc": 3 } },
  Netherlands: { traits: ["aero", "qualifying"], historical: { "Max Verstappen": 10, "Lando Norris": 4, "George Russell": 4, "Oscar Piastri": 3, "Charles Leclerc": 3 } },
  Italy: { traits: ["power", "qualifying"], historical: { "Charles Leclerc": 8, "Max Verstappen": 7, "Lewis Hamilton": 5, "George Russell": 3, "Carlos Sainz": 4 } },
  Spain: { traits: ["street", "qualifying"], historical: { "Carlos Sainz": 6, "Fernando Alonso": 5, "Charles Leclerc": 4, "Lewis Hamilton": 4, "Max Verstappen": 4 } },
  Azerbaijan: { traits: ["street", "power", "strategy"], historical: { "Sergio Perez": 8, "Charles Leclerc": 7, "Lewis Hamilton": 5, "Max Verstappen": 5, "George Russell": 4 } },
  Singapore: { traits: ["street", "tyre", "strategy"], historical: { "Lewis Hamilton": 8, "Carlos Sainz": 7, "Charles Leclerc": 6, "Fernando Alonso": 5, "Lando Norris": 4 } },
  "United States": { traits: ["aero", "tyre"], historical: { "Max Verstappen": 9, "Lewis Hamilton": 8, "Lando Norris": 5, "Charles Leclerc": 4, "Carlos Sainz": 4 } },
  "Mexico City": { traits: ["power", "tyre"], historical: { "Max Verstappen": 9, "Lewis Hamilton": 6, "Charles Leclerc": 5, "Carlos Sainz": 4, "George Russell": 3 } },
  Brazil: { traits: ["wet", "racecraft", "strategy"], historical: { "Max Verstappen": 9, "Lewis Hamilton": 8, "George Russell": 5, "Charles Leclerc": 4, "Fernando Alonso": 4 } },
  "Las Vegas": { traits: ["power", "street"], historical: { "Charles Leclerc": 7, "Max Verstappen": 7, "George Russell": 5, "Lewis Hamilton": 4, "Carlos Sainz": 4 } },
  Qatar: { traits: ["aero", "tyre"], historical: { "Oscar Piastri": 6, "Max Verstappen": 7, "Lando Norris": 6, "Lewis Hamilton": 4, "George Russell": 4 } },
  "Abu Dhabi": { traits: ["aero", "strategy"], historical: { "Max Verstappen": 9, "Lewis Hamilton": 7, "Charles Leclerc": 5, "George Russell": 4, "Lando Norris": 4 } },
};

function renderCalendar(filter = "all") {
  const grid = document.querySelector("#calendar-grid");
  grid.innerHTML = "";
  calendar
    .filter((race) => {
      if (filter === "done") return race.done;
      if (filter === "next") return !race.done;
      if (filter === "sprint") return race.sprint;
      return true;
    })
    .forEach((race) => {
      const card = document.createElement("article");
      card.className = "race-card";
      card.innerHTML = `
        <header>
          <span class="round">R${race.round}</span>
          <span class="badge ${race.done ? "done" : ""}">${race.done ? "已完赛" : "未开赛"}</span>
        </header>
        <div>
          <h3>${race.name}大奖赛</h3>
          <p>${race.circuit}</p>
        </div>
        <div class="race-meta"><span>正赛日期</span><strong>${race.date}</strong></div>
        <div class="race-meta"><span>北京时间</span><strong>${race.beijingTime}</strong></div>
        ${race.sprint ? '<span class="badge sprint">Sprint Weekend</span>' : '<span class="badge">Grand Prix Weekend</span>'}
      `;
      grid.appendChild(card);
    });
}

function renderStandings() {
  document.querySelector("#standings-body").innerHTML = standings
    .map(
      (d) => `
      <tr>
        <td>${d.pos}</td>
        <td><strong>${d.driver}</strong> <span class="badge">${d.code}</span></td>
        <td>${d.team}</td>
        <td><strong>${d.pts}</strong></td>
      </tr>
    `,
    )
    .join("");
}

function normalRandom() {
  const u = Math.max(Number.EPSILON, Math.random());
  const v = Math.max(Number.EPSILON, Math.random());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function seasonPodiumScore(driver) {
  return podiums.reduce((score, event) => {
    const place = event.top3.indexOf(driver);
    if (place === -1) return score;
    return score + [5, 3, 2][place] * (event.type === "sprint" ? 0.55 : 1);
  }, 0);
}

function trackFit(driver, team, track) {
  const driverProfile = driverProfiles[driver.driver];
  const teamProfile = topTeamStrength[team] ?? topTeamStrength["Aston Martin"];
  const historical = track.historical[driver.driver] ?? 0;
  const traitScore = track.traits.reduce((sum, trait) => {
    if (trait === "strategy") return sum + teamProfile.strategy;
    if (trait === "qualifying") return sum + driverProfile.qualifying;
    if (trait === "racecraft") return sum + driverProfile.racecraft;
    return sum + (driverProfile[trait] ?? 72) * 0.55 + (teamProfile[trait] ?? 72) * 0.45;
  }, 0) / track.traits.length;

  return traitScore * 0.16 + historical * 1.25;
}

function buildSeasonScenario() {
  const topTeams = ["Mercedes", "Ferrari", "McLaren", "Red Bull Racing"];
  const teamOffsets = Object.fromEntries(
    Object.keys(topTeamStrength).map((team) => {
      const upgradeWindow = topTeams.includes(team) ? (Math.random() < 0.28 ? 10 + Math.random() * 10 : 0) : 0;
      const wrongDirection = topTeams.includes(team) && Math.random() < 0.18 ? -8 - Math.random() * 9 : 0;
      return [team, normalRandom() * 7 + upgradeWindow + wrongDirection];
    }),
  );
  const driverOffsets = Object.fromEntries(
    standings.map((driver) => {
      const profile = driverProfiles[driver.driver];
      const rookieVolatility = ["Kimi Antonelli", "Oliver Bearman", "Isack Hadjar", "Gabriel Bortoleto", "Arvid Lindblad"].includes(driver.driver)
        ? normalRandom() * 5 - 2
        : 0;
      const chaseBonus = driver.pos > 1 && driver.pos <= 7 ? Math.random() * 4 : 0;
      return [driver.driver, normalRandom() * 6 + profile.pressure * 0.03 + rookieVolatility + chaseBonus];
    }),
  );
  return { teamOffsets, driverOffsets };
}

function scoreEntry(driver, race, isSprint, variance, scenario) {
  const driverProfile = driverProfiles[driver.driver];
  const teamProfile = topTeamStrength[driver.team] ?? topTeamStrength["Aston Martin"];
  const track = futureTrackProfiles[race.key] ?? { traits: ["aero"], historical: {} };
  const currentPointsPressure = Math.sqrt(driver.pts + 1) * 0.8;
  const form = driverProfile.form * 0.22 + teamProfile.pace * 0.22;
  const execution = driverProfile.consistency * 0.12 + teamProfile.strategy * 0.09 + teamProfile.reliability * 0.09;
  const podiumMomentum = seasonPodiumScore(driver.driver) * 0.5;
  const volatility = normalRandom() * variance + normalRandom() * 8;
  const developmentSwing = normalRandom() * driverProfile.development * 0.04;
  const sprintPenalty = isSprint ? (100 - driverProfile.qualifying) * 0.04 : 0;
  const reliabilityRisk = Math.random() > teamProfile.reliability / 108 ? -35 - Math.random() * 30 : 0;
  const strategyRisk = Math.random() > teamProfile.strategy / 110 ? -8 - Math.random() * 16 : 0;
  const leaderPressure = driver.pos === 1 ? -Math.random() * 7 : 0;

  return {
    ...driver,
    score:
      form +
      execution +
      trackFit(driver, driver.team, track) +
      currentPointsPressure +
      podiumMomentum +
      developmentSwing +
      volatility -
      sprintPenalty +
      scenario.teamOffsets[driver.team] +
      scenario.driverOffsets[driver.driver] +
      leaderPressure +
      reliabilityRisk +
      strategyRisk,
  };
}

function simulatedOrder(race, isSprint, variance, scenario) {
  return standings.map((driver) => scoreEntry(driver, race, isSprint, variance, scenario)).sort((a, b) => b.score - a.score);
}

function calculateProbabilities() {
  const variance = Number(document.querySelector("#variance").value);
  const samples = 3500;
  const wins = Object.fromEntries(standings.map((driver) => [driver.driver, 0]));
  const remainingEvents = calendar.filter((race) => !race.done);

  for (let i = 0; i < samples; i += 1) {
    const totals = Object.fromEntries(standings.map((driver) => [driver.driver, driver.pts]));
    const scenario = buildSeasonScenario();
    remainingEvents.forEach((race) => {
      simulatedOrder(race, false, variance, scenario)
        .slice(0, racePoints.length)
        .forEach((driver, index) => {
          totals[driver.driver] += racePoints[index];
        });
      if (race.sprint) {
        simulatedOrder(race, true, variance + 7, scenario)
          .slice(0, sprintPoints.length)
          .forEach((driver, index) => {
            totals[driver.driver] += sprintPoints[index];
          });
      }
    });
    const champion = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0];
    wins[champion] += 1;
  }

  return Object.entries(wins)
    .map(([driver, count]) => {
      const profile = standings.find((item) => item.driver === driver);
      return {
        driver,
        team: profile.team,
        probability: (count / samples) * 100,
        currentPts: profile.pts,
        podiumScore: seasonPodiumScore(driver),
      };
    })
    .sort((a, b) => b.probability - a.probability);
}

function renderProbabilities() {
  const list = document.querySelector("#probability-list");
  const probabilities = calculateProbabilities();
  list.innerHTML = probabilities
    .slice(0, 8)
    .map(
      (item) => `
      <div class="prob-row">
        <strong>${item.driver.split(" ").at(-1)}</strong>
        <div class="bar"><span style="width:${item.probability.toFixed(1)}%"></span></div>
        <span>${item.probability.toFixed(1)}%</span>
      </div>
    `,
    )
    .join("");
  document.querySelector("#model-note").textContent =
    "模型参考：当前积分、已完赛领奖台、车队速度/可靠性/策略、车手排位/正赛/轮胎管理、剩余赛道画像与往年强势赛道，并为事故、策略失误、升级波动保留随机项。";
}

function setupPodiums() {
  const eventSelect = document.querySelector("#event-select");
  eventSelect.innerHTML = `<option value="all">全部分站</option>${[...new Set(podiums.map((p) => p.event))]
    .map((event) => {
      const label = podiums.find((podium) => podium.event === event).label;
      return `<option value="${event}">${label}</option>`;
    })
    .join("")}`;
  renderPodiums();
}

function renderPodiums() {
  const eventValue = document.querySelector("#event-select").value;
  const typeValue = document.querySelector("#type-select").value;
  const grid = document.querySelector("#podium-grid");
  grid.innerHTML = podiums
    .filter((podium) => (eventValue === "all" ? true : podium.event === eventValue))
    .filter((podium) => (typeValue === "all" ? true : podium.type === typeValue))
    .map(
      (podium) => `
      <article class="podium-card">
        <h3>${podium.label}大奖赛</h3>
        <p>${podium.date}</p>
        <span class="badge ${podium.type === "sprint" ? "sprint" : "done"}">${podium.type === "sprint" ? "冲刺赛" : "正赛"}</span>
        ${podium.top3
          .map(
            (driver, index) => `
          <div class="podium-row">
            <span><span class="medal p${index + 1}">${index + 1}</span>${driver}</span>
            <strong>${standings.find((item) => item.driver === driver)?.team ?? ""}</strong>
          </div>
        `,
          )
          .join("")}
      </article>
    `,
    )
    .join("");
}

async function generateAiSummary() {
  const output = document.querySelector("#ai-output");
  const apiKey = document.querySelector("#api-key").value.trim();
  if (!apiKey) {
    output.textContent = "请先输入 Google AI API key。";
    return;
  }
  output.textContent = "正在调用 Gemini API...";

  const model = document.querySelector("#model-select").value;
  const probabilities = calculateProbabilities().slice(0, 6);
  const prompt = `你是F1数据分析师。请用中文、160字以内分析2026赛季WDC争冠形势。已完赛5场正赛3场冲刺赛。车手积分:${JSON.stringify(
    standings.slice(0, 10),
  )}。本地模拟概率:${JSON.stringify(probabilities)}。剩余${remainingRaces}场正赛、${remainingSprints}场冲刺赛。模型参考当前积分、已完赛领奖台、车队速度/可靠性/策略、车手排位/正赛/轮胎管理、剩余赛道画像与历史强势赛道、升级和事故随机项。请说明Antonelli领先优势、Russell/Ferrari/McLaren/Verstappen的机会和模型局限。`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });
    if (!response.ok) {
      let detail = "";
      try {
        const errorBody = await response.json();
        detail = errorBody.error?.message ? `：${errorBody.error.message}` : "";
      } catch (_) {
        detail = "";
      }
      throw new Error(`HTTP ${response.status}${detail}`);
    }
    const data = await response.json();
    output.textContent = `[${model}]\n${data.candidates?.[0]?.content?.parts?.[0]?.text || "Gemini 返回为空。"}`;
  } catch (error) {
    output.textContent = `调用失败：${error.message}
当前测试模型：${model}

如果是 HTTP 403，通常不是页面代码问题，而是 Google AI 侧拒绝了这个 key。
这次返回的 "Your project has been denied access. Please contact support." 表示该 Google Cloud / AI Studio 项目被拒绝访问 Gemini API，需要换一个可用项目创建新 key，或联系 Google 支持解除限制。

可检查：
1. 确认已在 Google AI Studio 创建 API key。
2. 确认 key 所在项目已启用 Generative Language API / Gemini API。
3. 如果 key 设置了 HTTP referrer 限制，请允许当前网页来源；本地双击打开时来源可能是 file://，用本地服务器运行时来源是 localhost。
4. 确认当前账号/地区/项目有权调用 gemini-2.5-flash-lite。`;
  }
}

document.querySelectorAll(".chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderCalendar(button.dataset.filter);
  });
});

document.querySelector("#variance").addEventListener("input", renderProbabilities);
document.querySelector("#event-select").addEventListener("change", renderPodiums);
document.querySelector("#type-select").addEventListener("change", renderPodiums);
document.querySelector("#ai-button").addEventListener("click", generateAiSummary);

renderCalendar();
renderStandings();
renderProbabilities();
setupPodiums();
