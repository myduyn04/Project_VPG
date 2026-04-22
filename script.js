const loginScreen = document.querySelector('[data-screen="login"]');
const homeScreen = document.querySelector('[data-screen="home"]');
const loginForm = document.getElementById("loginForm");
const logoutButton = document.getElementById("logoutButton");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const navItems = document.querySelectorAll(".nav-item");
const dashboardViews = document.querySelectorAll(".dashboard-view");
const hospitalTabs = document.querySelectorAll(".hospital-tab");
const hospitalPanes = document.querySelectorAll(".hospital-pane");
const hospitalSubviews = document.querySelectorAll(".hospital-subview");
const addHospitalButton = document.getElementById("addHospitalButton");
const cancelCreateHospital = document.getElementById("cancelCreateHospital");
const partnerSubviews = document.querySelectorAll(".partner-subview");
const addPartnerButton = document.getElementById("addPartnerButton");
const cancelPartnerCreate = document.getElementById("cancelPartnerCreate");
const partnerListButton = document.getElementById("partnerListButton");
const partnerCards = document.querySelectorAll(".partner-card");
const partnerNameInput = document.getElementById("partnerNameInput");
const partnerPhoneInput = document.getElementById("partnerPhoneInput");
const partnerTaxInput = document.getElementById("partnerTaxInput");
const partnerEmailInput = document.getElementById("partnerEmailInput");
const partnerWebInput = document.getElementById("partnerWebInput");
const partnerImageLogo = document.getElementById("partnerImageLogo");
const partnerImageLogoDhc = document.getElementById("partnerImageLogoDhc");
const areaSubviews = document.querySelectorAll(".area-subview");
const addAreaButton = document.getElementById("addAreaButton");
const cancelAreaCreate = document.getElementById("cancelAreaCreate");
const reportSubviews = document.querySelectorAll(".report-subview");
const addReportButton = document.getElementById("addReportButton");
const cancelReportPlanCreate = document.getElementById("cancelReportPlanCreate");
const cancelReportWeeklyCreate = document.getElementById("cancelReportWeeklyCreate");
const reportPlanTab = document.getElementById("reportPlanTab");
const reportWeeklyTab = document.getElementById("reportWeeklyTab");
const reportPanes = document.querySelectorAll(".report-pane");
const areaListButton = document.getElementById("areaListButton");
const quoteSubviews = document.querySelectorAll(".quote-subview");
const quoteListButton = document.getElementById("quoteListButton");
const addQuoteButton = document.getElementById("addQuoteButton");
const cancelQuoteCreate = document.getElementById("cancelQuoteCreate");
const appraisalSubviews = document.querySelectorAll(".appraisal-subview");
const appraisalListButton = document.getElementById("appraisalListButton");
const addAppraisalButton = document.getElementById("addAppraisalButton");
const cancelAppraisalCreate = document.getElementById("cancelAppraisalCreate");
const consultSubviews = document.querySelectorAll(".consult-subview");
const consultListButton = document.getElementById("consultListButton");
const addConsultButton = document.getElementById("addConsultButton");
const cancelConsultCreate = document.getElementById("cancelConsultCreate");
const tenderPlanSubviews = document.querySelectorAll(".tender-plan-subview");
const tenderPlanListButton = document.getElementById("tenderPlanListButton");
const addTenderPlanButton = document.getElementById("addTenderPlanButton");
const cancelTenderPlanCreate = document.getElementById("cancelTenderPlanCreate");
const bidSubviews = document.querySelectorAll(".bid-subview");
const bidListButton = document.getElementById("bidListButton");
const addBidButton = document.getElementById("addBidButton");
const cancelBidCreate = document.getElementById("cancelBidCreate");
const saveFlowButtons = document.querySelectorAll("[data-save-flow]");
const saveSuccessOverlay = document.getElementById("saveSuccessOverlay");
const saveSuccessClose = document.getElementById("saveSuccessClose");
let currentReportMode = "plan";
let saveSuccessTimeout;

function showScreen(screenName) {
  const showLogin = screenName === "login";
  loginScreen.classList.toggle("is-hidden", !showLogin);
  homeScreen.classList.toggle("is-hidden", showLogin);
}

function setActiveView(viewName) {
  navItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === viewName);
  });

  dashboardViews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.content !== viewName);
  });
}

function setHospitalTab(tabName) {
  hospitalTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.hospitalTab === tabName);
  });

  hospitalPanes.forEach((pane) => {
    pane.classList.toggle("is-hidden", pane.dataset.hospitalPane !== tabName);
  });
}

function setHospitalSubview(viewName) {
  hospitalSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.hospitalSubview !== viewName);
  });
}

function setPartnerSubview(viewName) {
  partnerSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.partnerSubview !== viewName);
  });
}

function fillPartnerForm(card) {
  partnerNameInput.value = card.dataset.partnerName || "";
  partnerPhoneInput.value = card.dataset.partnerPhone || "";
  partnerTaxInput.value = card.dataset.partnerTax || "";
  partnerEmailInput.value = card.dataset.partnerEmail || "";
  partnerWebInput.value = card.dataset.partnerWeb || "";

  const isDhc = card.dataset.partnerLogo === "dhc";
  partnerImageLogo.classList.toggle("is-hidden", isDhc);
  partnerImageLogoDhc.classList.toggle("is-hidden", !isDhc);
}

function setAreaSubview(viewName) {
  areaSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.areaSubview !== viewName);
  });
}

function setReportSubview(viewName) {
  reportSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.reportSubview !== viewName);
  });
}

function setReportMode(modeName) {
  currentReportMode = modeName;
  reportPlanTab.classList.toggle("report-tab-light", modeName === "plan");
  reportPlanTab.classList.toggle("report-tab-dark", modeName !== "plan");
  reportWeeklyTab.classList.toggle("report-tab-dark", modeName === "plan");
  reportWeeklyTab.classList.toggle("report-tab-light", modeName !== "plan");

  reportPanes.forEach((pane) => {
    pane.classList.toggle("is-hidden", pane.dataset.reportPane !== modeName);
  });
}

function setQuoteSubview(viewName) {
  quoteSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.quoteSubview !== viewName);
  });
}

function setAppraisalSubview(viewName) {
  appraisalSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.appraisalSubview !== viewName);
  });
}

function setConsultSubview(viewName) {
  consultSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.consultSubview !== viewName);
  });
}

function setTenderPlanSubview(viewName) {
  tenderPlanSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.tenderPlanSubview !== viewName);
  });
}

function setBidSubview(viewName) {
  bidSubviews.forEach((view) => {
    view.classList.toggle("is-hidden", view.dataset.bidSubview !== viewName);
  });
}

function completeSaveFlow(flowName) {
  switch (flowName) {
    case "hospital":
      setHospitalSubview("listing");
      break;
    case "partner":
      setPartnerSubview("listing");
      break;
    case "area":
      setAreaSubview("listing");
      break;
    case "report-plan":
    case "report-weekly":
      setReportSubview("listing");
      break;
    case "quote":
      setQuoteSubview("listing");
      break;
    case "appraisal":
      setAppraisalSubview("listing");
      break;
    case "consult":
      setConsultSubview("listing");
      break;
    case "tender-plan":
      setTenderPlanSubview("listing");
      break;
    case "bid":
      setBidSubview("listing");
      break;
    default:
      break;
  }
}

function hideSaveSuccess(flowName) {
  clearTimeout(saveSuccessTimeout);
  saveSuccessOverlay.classList.add("is-hidden");
  completeSaveFlow(flowName);
}

function showSaveSuccess(flowName) {
  clearTimeout(saveSuccessTimeout);
  saveSuccessOverlay.classList.remove("is-hidden");
  saveSuccessClose.onclick = () => hideSaveSuccess(flowName);
  saveSuccessTimeout = setTimeout(() => {
    hideSaveSuccess(flowName);
  }, 3000);
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    if (!email) {
      emailInput.focus();
      return;
    }

    passwordInput.focus();
    return;
  }

  showScreen("home");
  setActiveView("home");
});

logoutButton.addEventListener("click", () => {
  showScreen("login");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    setActiveView(item.dataset.view);
    if (item.dataset.view === "partner") {
      setPartnerSubview("listing");
    }
    if (item.dataset.view === "area") {
      setAreaSubview("listing");
    }
    if (item.dataset.view === "report") {
      setReportSubview("listing");
      setReportMode("plan");
    }
    if (item.dataset.view === "price") {
      setQuoteSubview("listing");
    }
    if (item.dataset.view === "review") {
      setAppraisalSubview("listing");
    }
    if (item.dataset.view === "consult") {
      setConsultSubview("listing");
    }
    if (item.dataset.view === "plan") {
      setTenderPlanSubview("listing");
    }
    if (item.dataset.view === "bid") {
      setBidSubview("listing");
    }
  });
});

hospitalTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setHospitalSubview("listing");
    setHospitalTab(tab.dataset.hospitalTab);
  });
});

addHospitalButton.addEventListener("click", () => {
  setHospitalSubview("create");
});

cancelCreateHospital.addEventListener("click", () => {
  setHospitalSubview("listing");
});

addPartnerButton.addEventListener("click", () => {
  setPartnerSubview("create");
  partnerImageLogo.classList.remove("is-hidden");
  partnerImageLogoDhc.classList.add("is-hidden");
});

cancelPartnerCreate.addEventListener("click", () => {
  setPartnerSubview("listing");
});

partnerListButton.addEventListener("click", () => {
  setPartnerSubview("listing");
});

partnerCards.forEach((card) => {
  card.addEventListener("click", () => {
    fillPartnerForm(card);
    setPartnerSubview("create");
  });
});

addAreaButton.addEventListener("click", () => {
  setAreaSubview("create");
});

cancelAreaCreate.addEventListener("click", () => {
  setAreaSubview("listing");
});

addReportButton.addEventListener("click", () => {
  setReportSubview(currentReportMode === "weekly" ? "create-weekly" : "create-plan");
});

cancelReportPlanCreate.addEventListener("click", () => {
  setReportSubview("listing");
});

cancelReportWeeklyCreate.addEventListener("click", () => {
  setReportSubview("listing");
});

reportPlanTab.addEventListener("click", () => {
  setReportSubview("listing");
  setReportMode("plan");
});

reportWeeklyTab.addEventListener("click", () => {
  setReportSubview("listing");
  setReportMode("weekly");
});

areaListButton.addEventListener("click", () => {
  setAreaSubview("listing");
});

addQuoteButton.addEventListener("click", () => {
  setQuoteSubview("create");
});

quoteListButton.addEventListener("click", () => {
  setQuoteSubview("listing");
});

cancelQuoteCreate.addEventListener("click", () => {
  setQuoteSubview("listing");
});

addAppraisalButton.addEventListener("click", () => {
  setAppraisalSubview("create");
});

appraisalListButton.addEventListener("click", () => {
  setAppraisalSubview("listing");
});

cancelAppraisalCreate.addEventListener("click", () => {
  setAppraisalSubview("listing");
});

addConsultButton.addEventListener("click", () => {
  setConsultSubview("create");
});

consultListButton.addEventListener("click", () => {
  setConsultSubview("listing");
});

cancelConsultCreate.addEventListener("click", () => {
  setConsultSubview("listing");
});

addTenderPlanButton.addEventListener("click", () => {
  setTenderPlanSubview("create");
});

tenderPlanListButton.addEventListener("click", () => {
  setTenderPlanSubview("listing");
});

cancelTenderPlanCreate.addEventListener("click", () => {
  setTenderPlanSubview("listing");
});

addBidButton.addEventListener("click", () => {
  setBidSubview("create");
});

bidListButton.addEventListener("click", () => {
  setBidSubview("listing");
});

cancelBidCreate.addEventListener("click", () => {
  setBidSubview("listing");
});

saveFlowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSaveSuccess(button.dataset.saveFlow);
  });
});
