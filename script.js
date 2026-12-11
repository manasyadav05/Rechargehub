// ==================== PART 1: VARIABLES & FETCHING JSON DATA ====================
let allPlans = [];
let selectedDays = "all";
let currentPrice = 0;
let currentSim = "";

async function getPlans() {
  try {
    let response = await fetch("recharge.json");
    allPlans = await response.json();
    displayPlans(allPlans);
  } catch (error) {
    document.getElementById("errorMsg").innerText = "Unable to load recharge plans!";
  }
}

// ==================== PART 2: DISPLAYING PLAN CARDS & CLICK / DOUBLE-CLICK EVENTS ====================
function displayPlans(list) {
  let box = document.getElementById("cardsBox");
  let msg = document.getElementById("errorMsg");

  if (list.length == 0) {
    box.innerHTML = "";
    msg.innerText = "No records found";
    return;
  }

  msg.innerText = "";

  let htmlCards = list.map(function (plan) {
    let perDay = 0;
    if (plan.validity > 0) {
      perDay = (plan.price / plan.validity).toFixed(2);
    }

    return `
      <article class="card" onclick="showBenefits(this)" ondblclick="showCost(this)">
        <div class="card-top">
          <span class="price">₹${plan.price}</span>
          <span class="sim-tag">${plan.operator} - ${plan.planName}</span>
        </div>
        <p>Validity: <b>${plan.validity} Days</b></p>
        <p>Data: <b>${plan.data}</b></p>
        <p style="color: lightgreen;">Calls: ${plan.calls}</p>

        <ul class="benefit-box">
          <li>${plan.benefits}</li>
        </ul>

        <p class="cost-box">Cost per day: ₹${perDay}</p>

        <button class="red-btn" onclick="openPopup(${plan.price}, '${plan.operator}')">Recharge Now</button>
      </article>
    `;
  });

  box.innerHTML = htmlCards.join("");
}

function showBenefits(card) {
  let b = card.querySelector(".benefit-box");
  if (b.style.display == "block") {
    b.style.display = "none";
  } else {
    b.style.display = "block";
  }
}

function showCost(card) {
  let c = card.querySelector(".cost-box");
  if (c.style.display == "block") {
    c.style.display = "none";
  } else {
    c.style.display = "block";
  }
}

// ==================== PART 3: SEARCH, VALIDITY FILTER & SORTING LOGIC ====================
function setValidity(days) {
  selectedDays = days;
  filterAndSort();
}

function filterAndSort() {
  let searchText = document.getElementById("searchBox").value.toLowerCase();
  let sortType = document.getElementById("sortBox").value;

  let result = allPlans.filter(function (plan) {
    let nameMatch = plan.planName.toLowerCase().includes(searchText);
    let simMatch = plan.operator.toLowerCase().includes(searchText);
    let priceMatch = String(plan.price).includes(searchText);

    let searchOk = nameMatch || simMatch || priceMatch;

    let daysOk = false;
    if (selectedDays == "all") {
      daysOk = true;
    } else if (selectedDays == 300) {
      daysOk = plan.validity >= 300;
    } else {
      daysOk = plan.validity == selectedDays;
    }

    return searchOk && daysOk;
  });

  if (sortType == "low") {
    result.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortType == "high") {
    result.sort(function (a, b) {
      return b.validity - a.validity;
    });
  }

  displayPlans(result);
}

// ==================== PART 4: PAYMENT POPUP, PENDING SPINNER & SUCCESS ====================
function openPopup(price, sim) {
  currentPrice = price;
  currentSim = sim;

  document.getElementById("planTitle").innerText = sim + " Recharge - ₹" + price;
  document.getElementById("phoneNum").value = "";
  document.getElementById("popError").innerText = "";

  document.getElementById("formStep").style.display = "block";
  document.getElementById("pendingStep").style.display = "none";
  document.getElementById("doneStep").style.display = "none";
  document.getElementById("popup").style.display = "flex";
}

function startPayment() {
  let mobile = document.getElementById("phoneNum").value;

  if (mobile.length != 10 || isNaN(mobile)) {
    document.getElementById("popError").innerText = "Please enter a valid 10-digit mobile number!";
    return;
  }

  let payMode = document.querySelector('input[name="pay"]:checked').value;

  document.getElementById("formStep").style.display = "none";
  document.getElementById("pendingStep").style.display = "block";

  setTimeout(function () {
    document.getElementById("pendingStep").style.display = "none";
    document.getElementById("doneStep").style.display = "block";
    document.getElementById("doneText").innerText =
      "₹" + currentPrice + " (" + currentSim + ") recharged for " + mobile + " via " + payMode;
  }, 1500);
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

getPlans();