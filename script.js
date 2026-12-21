const addApplicationBtn = document.getElementById("addApplicationBtn");
const applicationForm = document.getElementById("applicationForm");
const jobForm = document.getElementById("jobForm");
const applicationsTableBody = document.getElementById("applicationsTableBody");

const totalApplications = document.getElementById("totalApplications");
const interviews = document.getElementById("interviews");
const offers = document.getElementById("offers");
const rejected = document.getElementById("rejected");
const applicationSearch = document.getElementById("applicationSearch");

const cancelApplicationBtn = document.getElementById("cancelApplicationBtn");

cancelApplicationBtn.addEventListener("click", function () {
    alert("Cancel button click");

    applicationForm.style.display = "none";
    jobForm.reset();
    editingRow = null;
});


function updateStats() {
    const rows = applicationsTableBody.querySelectorAll("tr");

    let interviewCount = 0;
    let offerCount = 0;
    let rejectedCount = 0;

    rows.forEach(function (row) {
        const status = row.children[2].textContent.trim();

        if (status === "Interview") {
            interviewCount++;
        }

        if (status === "Offer") {
            offerCount++;
        }

        if (status === "Rejected") {
            rejectedCount++;
        }
    });

    totalApplications.textContent = rows.length;
    interviews.textContent = interviewCount;
    offers.textContent = offerCount;
    rejected.textContent = rejectedCount;
}


function saveApplications() {
    const rows = applicationsTableBody.querySelectorAll("tr");
    const applications = [];

    rows.forEach(function (row) {
        applications.push({
            company: row.children[0].textContent.trim(),
            jobTitle: row.children[1].textContent.trim(),
            status: row.children[2].textContent.trim(),
            appliedDate: row.children[3].textContent.trim()
        });
    });

    localStorage.setItem("applications", JSON.stringify(applications));
}


function createApplicationRow(application) {
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${application.company}</td>
        <td>${application.jobTitle}</td>
        <td>
            <span class="status-badge status-${application.status.toLowerCase()}">
                ${application.status}
            </span>
        </td>
        <td>${application.appliedDate}</td>
<td>
    <button type="button" class="edit-btn">Edit</button>
    <button type="button" class="delete-btn">Delete</button>
</td>
    `;
    applicationsTableBody.appendChild(newRow);

newRow.querySelector(".delete-btn").addEventListener("click", function () {

    const confirmDelete = confirm("Are you sure you want to delete this application?");

    if (!confirmDelete) {
        return;
    }

    newRow.remove();
    updateStats();
    saveApplications();
    //console.log("Saved data:", localStorage.getItem("applications"));
    applicationForm.style.display ="none";
});

newRow.querySelector(".edit-btn").addEventListener("click", function () {
    editingRow = newRow;

    document.getElementById("company").value =
        newRow.children[0].textContent.trim();

    document.getElementById("jobTitle").value =
        newRow.children[1].textContent.trim();

    document.getElementById("status").value =
        newRow.children[2].textContent.trim();

    document.getElementById("appliedDate").value =
        newRow.children[3].textContent.trim();

    applicationForm.style.display = "block";
    applicationForm.scrollIntoView({ behavior: "smooth" });
});

}


function loadApplications() {
    const savedApplications =
        JSON.parse(localStorage.getItem("applications")) || [];

    applicationsTableBody.innerHTML = "";

    savedApplications.forEach(function (application) {
        createApplicationRow(application);
    });

    updateStats();
}


addApplicationBtn.addEventListener("click", function () {

    editingRow = null;
    jobForm.reset();

    applicationForm.style.display = "block";
    applicationForm.scrollIntoView({ behavior: "smooth" });

});

let editingRow = null;

jobForm.addEventListener("submit", function (event) {
    //alert("Save event is working!");

    event.preventDefault();

    const company = document.getElementById("company").value;
    const jobTitle = document.getElementById("jobTitle").value;
    const status = document.getElementById("status").value;
    const appliedDate = document.getElementById("appliedDate").value;

    const application = {
        company: company,
        jobTitle: jobTitle,
        status: status,
        appliedDate: appliedDate
    };

    if (editingRow) {
        editingRow.children[0].textContent = application.company;
        editingRow.children[1].textContent = application.jobTitle;

        editingRow.children[2].innerHTML = `
            <span class="status-badge status-${application.status.toLowerCase()}">
                ${application.status}
            </span>
        `;

        editingRow.children[3].textContent = application.appliedDate;

        editingRow = null;
} else {
    //alert("Creating new application!");
    createApplicationRow(application);
   // alert("Application row created!");
}

    updateStats();
    saveApplications();

    applicationForm.style.display = "none";
    jobForm.reset();
});

const statusFilter = document.getElementById("statusFilter");

function filterApplications() {
    const searchText = applicationSearch.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const rows = applicationsTableBody.querySelectorAll("tr");

    rows.forEach(function (row) {
        const company = row.children[0].textContent.toLowerCase();
        const jobTitle = row.children[1].textContent.toLowerCase();
        const status = row.children[2].textContent.trim().toLowerCase();

        const matchesSearch =
            company.includes(searchText) ||
            jobTitle.includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            status === selectedStatus.toLowerCase();

        row.style.display =
            matchesSearch && matchesStatus ? "" : "none";
    });
}

applicationSearch.addEventListener("input", filterApplications);
statusFilter.addEventListener("change", filterApplications);

loadApplications();

