const menuLinks = document.querySelectorAll(".sidebar nav a");
const pageTitle = document.querySelector(".main-content h1");
const welcomeText = document.querySelector(".main-content > p");
const tableBody = document.querySelector(".activity tbody");

// প্রতিটি menu-র জন্য table-এ দেখানোর sample তথ্য
const pageRows = {
  Dashboard: [
    ["Computer Science class", "Room 204", "Scheduled"],
    ["Database assignment", "Due this week", "Pending"],
    ["Library notice", "New opening hours", "Published"]
  ],

  Attendance: [
    ["Computer Science", "42 students", "Present: 38"],
    ["Physics Lab", "28 students", "Present: 26"],
    ["Mathematics", "36 students", "Present: 33"]
  ],

  Assignments: [
    ["Database design", "Due this week", "Pending"],
    ["Programming task", "Due tomorrow", "Open"],
    ["Physics lab report", "Submitted by 24 students", "Review"]
  ],

  Results: [
    ["Computer Science", "Midterm exam", "Published"],
    ["Mathematics", "Class test", "Ready"],
    ["Physics Lab", "Lab assessment", "Pending"]
  ],

  Courses: [
    ["Computer Science", "Room 204", "Active"],
    ["Mathematics", "Room 108", "Active"],
    ["Physics Lab", "Lab 2", "Active"]
  ],

      Notices: [
    ["Library hours", "Open until 8 PM", "Published"],
    ["Exam schedule", "Check student office", "New"],
    ["Campus holiday", "Friday", "Published"]
  ],

  Events: [
    ["Science fair", "Main auditorium", "Upcoming"],
    ["Teacher meeting", "Room 204", "Scheduled"],
    ["Sports day", "Campus field", "Planning"]
  ],

  People: [
    ["Ayesha Rahman", "Student", "Active"],
    ["Mahmud Hasan", "Teacher", "Active"],
    ["Sara Ahmed", "Campus admin", "Active"]
  ],

Departments: [
  ["Civil Engineering", "Civil department", "Active"],
  ["Electrical Engineering", "Electrical department", "Active"],
  ["Electronics Engineering", "Electronics department", "Active"],
  ["Mechanical Engineering", "Mechanical department", "Active"],
  ["Computer Science & Engineering", "Computer department", "Active"],
  ["Architecture", "Architecture department", "Active"],
  ["Environmental Engineering", "Environmental department", "Active"],
  ["Food Engineering", "Food department", "Active"],
  ["Power Engineering", "Power department", "Active"],
  ["Refrigeration & Air Conditioning Engineering", "Refrigeration department", "Active"],
  ["Automobile Engineering", "Automobile department", "Active"],
  ["Textile Engineering", "Textile department", "Active"],
  ["Industrial & Production Engineering", "Industrial department", "Active"],
  ["Chemical Engineering", "Chemical department", "Active"]
],

  Analytics: [
    ["Attendance rate", "This week", "92%"],
    ["Active courses", "This semester", "64"],
    ["New students", "This month", "28"]
  ],

  "Campus Assistant": [
    ["Ask about attendance", "Open Attendance menu", "Example"],
    ["Find course results", "Open Results menu", "Example"],
    ["Check campus events", "Open Events menu", "Example"]
  ]
};

const roleSummaries = {
  Student: [
    ["My Courses", "6"],
    ["Attendance", "94%"],
    ["Assignments Due", "3"],
    ["New Notices", "2"]
  ],

  Teacher: [
    ["My Students", "142"],
    ["Classes Today", "3"],
    ["To Grade", "28"],
    ["Attendance Today", "92%"]
  ],

  "Campus Admin": [
    ["Total Students", "500"],
    ["Teachers", "35"],
    ["Present Today", "420"],
    ["New Notices", "6"]
  ],

  "Super Admin": [
    ["Campuses", "28"],
    ["Active Users", "34820"],
    ["Platform Uptime", "99.98%"],
    ["Open Incidents", "2"]
  ]
};

function updateSummary(role) {
  const cards = document.querySelectorAll(".summary-boxes .summary-box");
  const details = roleSummaries[role] || roleSummaries["Campus Admin"];

  cards.forEach(function (card, index) {
    card.querySelector("h3").textContent = details[index][0];
    card.querySelector("p").textContent = details[index][1];
  });
}

const roleDashboardRows = {
  Student: [
    ["Data Structures class", "Today, Room B204", "Upcoming"],
    ["Database assignment", "Due tomorrow", "Pending"],
    ["Midterm result", "Mathematics", "Published"]
  ],

  Teacher: [
    ["Data Structures class", "Today, Room B204", "Scheduled"],
    ["Project submissions", "12 to review", "Pending"],
    ["Physics Lab", "Attendance recorded", "Complete"]
  ],

  "Campus Admin": [
    ["Attendance report", "420 students present", "Updated"],
    ["New campus notice", "Library hours", "Published"],
    ["Course request", "Computer Science", "Review"]
  ],

  "Super Admin": [
    ["Northbridge University", "12,480 members", "Healthy"],
    ["Lakeside College", "6,210 members", "Healthy"],
    ["Eastern Institute", "Campus review", "Check"]
  ]
};

const allowedMenus = {
  Student: [
    "Dashboard", "Attendance", "Assignments",
    "Results", "Courses", "Notices", "Events",
    "Campus Assistant"
  ],

  Teacher: [
    "Dashboard", "Attendance", "Assignments",
    "Results", "Courses", "Notices", "Events",
    "Campus Assistant"
  ],

  "Campus Admin": [
    "Dashboard", "Attendance", "Assignments",
    "Results", "Courses", "Notices", "Events",
    "People", "Departments", "Analytics", "Campus Assistant"
  ],

  "Super Admin": [
    "Dashboard", "Attendance", "Assignments",
    "Results", "Courses", "Notices", "Events",
    "People", "Departments", "Analytics", "Campus Assistant"
  ]
};

function updateMenu(role) {
  menuLinks.forEach(function (link) {
    const menuName = link.textContent.trim();
const menusForRole = allowedMenus[role] || allowedMenus["Campus Admin"];

    if (menusForRole && menusForRole.includes(menuName)) {
      link.style.display = "block";
    } else {
      link.style.display = "none";
    }
  });
}
function showPage(link) {
  const pageName = link.textContent.trim();
updateSummary(new URLSearchParams(window.location.search).get("role"));

  pageTitle.textContent = pageName;

  const role = new URLSearchParams(window.location.search).get("role");
  updateMenu(role);

if (role) {
  welcomeText.textContent =
    "Welcome, " + role + "! This is a demo preview of " + pageName + ".";
} else {
  welcomeText.textContent =
    "Welcome to the " + pageName + " page.";
}

  // Table-এ এই menu-র sample তথ্য দেখাও
let rows;

if (pageName === "Dashboard" && roleDashboardRows[role]) {
  rows = roleDashboardRows[role];
} else {
  rows = pageRows[pageName] || pageRows.Dashboard;
}

  tableBody.innerHTML = rows.map(function (row) {
    return `
      <tr>
        <td>${row[0]}</td>
        <td>${row[1]}</td>
        <td>${row[2]}</td>
      </tr>
    `;
  }).join("");

  if (pageName === "Notices") {
  const savedNotices = JSON.parse(
    localStorage.getItem("smartCampusDemoNotices") || "[]"
  );

  savedNotices.forEach(function (title) {
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = title;

    const detailsCell = document.createElement("td");
    detailsCell.textContent = "Saved in this browser";

    const statusCell = document.createElement("td");
    statusCell.textContent = "Demo";

    row.appendChild(titleCell);
    row.appendChild(detailsCell);
    row.appendChild(statusCell);

    tableBody.appendChild(row);
  });
}

  // কোন menu খোলা আছে, সেটি রঙ দিয়ে দেখাও
  menuLinks.forEach(function (item) {
    item.classList.remove("active");
  });

  link.classList.add("active");
}

menuLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    showPage(link);
  });
});

// শুরুতে Dashboard দেখাও

const activitySearch = document.querySelector("#activitySearch");

activitySearch.addEventListener("input", function () {
  const searchText = activitySearch.value.toLowerCase();
  const tableRows = document.querySelectorAll(".activity tbody tr");

  tableRows.forEach(function (row) {
    const rowText = row.textContent.toLowerCase();

    if (rowText.includes(searchText)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

const exportButton = document.querySelector("#exportActivities");

exportButton.addEventListener("click", function () {
  const tableRows = document.querySelectorAll(".activity table tr");

  const csvText = Array.from(tableRows)
    .filter(function (row) {
      return row.style.display !== "none";
    })
    .map(function (row) {
      const cells = Array.from(row.querySelectorAll("th, td"));

      return cells.map(function (cell) {
        return '"' + cell.innerText.replace(/"/g, '""') + '"';
      }).join(",");
    })
    .join("\n");

  const file = new Blob([csvText], {
    type: "text/csv;charset=utf-8"
  });

  const fileUrl = URL.createObjectURL(file);
  const downloadLink = document.createElement("a");

  downloadLink.href = fileUrl;
  downloadLink.download = "smart-campus-activity.csv";
  downloadLink.click();

  URL.revokeObjectURL(fileUrl);
});

const attendanceButton =
  document.querySelector("#markDemoAttendance");

attendanceButton.addEventListener("click", function () {
  const newRow = document.createElement("tr");

  const activityCell = document.createElement("td");
  activityCell.textContent = "Demo Student";

  const detailsCell = document.createElement("td");
  detailsCell.textContent = "Attendance marked for today";

  const statusCell = document.createElement("td");
  statusCell.textContent = "Present (demo)";

  newRow.appendChild(activityCell);
  newRow.appendChild(detailsCell);
  newRow.appendChild(statusCell);

  document.querySelector(".activity tbody").appendChild(newRow);
});

const noticeButton = document.querySelector("#addDemoNotice");

noticeButton.addEventListener("click", function () {
  const newRow = document.createElement("tr");

  const activityCell = document.createElement("td");
const noticeTitle = prompt("Type a demo notice title:");

if (!noticeTitle) {
  return;
}

activityCell.textContent = noticeTitle;

const demoNotices = JSON.parse(
  localStorage.getItem("smartCampusDemoNotices") || "[]"
);

demoNotices.push(noticeTitle.trim());

localStorage.setItem(
  "smartCampusDemoNotices",
  JSON.stringify(demoNotices)
);

  const detailsCell = document.createElement("td");
  detailsCell.textContent = "Library hours updated";

  const statusCell = document.createElement("td");
  statusCell.textContent = "Published (demo)";

  newRow.appendChild(activityCell);
  newRow.appendChild(detailsCell);
  newRow.appendChild(statusCell);

  document.querySelector(".activity tbody").appendChild(newRow);
});

const clearNoticesButton =
  document.querySelector("#clearDemoNotices");

clearNoticesButton.addEventListener("click", function () {
  const confirmed = confirm("Clear the demo notices you added?");

  if (confirmed) {
    localStorage.removeItem("smartCampusDemoNotices");

    const activeLink =
      document.querySelector(".sidebar nav a.active");

    if (activeLink) {
      showPage(activeLink);
    }
  }
});


const editNoticeButton =
  document.querySelector("#editDemoNotice");

editNoticeButton.addEventListener("click", function () {
  const savedNotices = JSON.parse(
    localStorage.getItem("smartCampusDemoNotices") || "[]"
  );

  if (savedNotices.length === 0) {
    alert("There is no saved demo notice to edit.");
    return;
  }

  const lastIndex = savedNotices.length - 1;
  const newTitle = prompt(
    "Enter the new title:",
    savedNotices[lastIndex]
  );

  if (!newTitle || newTitle.trim() === "") {
    return;
  }

  savedNotices[lastIndex] = newTitle.trim();

  localStorage.setItem(
    "smartCampusDemoNotices",
    JSON.stringify(savedNotices)
  );

  const activeLink =
    document.querySelector(".sidebar nav a.active");

  if (activeLink) {
    showPage(activeLink);
  }
});


showPage(menuLinks[0]);