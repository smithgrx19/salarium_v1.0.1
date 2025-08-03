
function login() {
    const username = document.getElementById('username').value;
    const role = document.getElementById('role').value;
    if (!username) return alert("Enter username.");
    document.getElementById('login-screen').style.display = "none";
    document.getElementById('dashboard').style.display = "block";
    document.getElementById('welcome-msg').innerText = `Hello, ${username} (${role})`;
    updateSummary();
}

let employees = [];

function updateSummary() {
    document.getElementById('total-employees').innerText = employees.length;
    document.getElementById('total-payroll').innerText = calculateTotalPayroll().toFixed(2);
}

function calculateTotalPayroll() {
    let total = 0;
    employees.forEach(e => {
        if (e.salary) total += parseFloat(e.salary);
    });
    return total;
}

function showEmployeeManagement() {
    document.getElementById('dashboard').classList.add("hidden");
    document.getElementById('employee-screen').classList.remove("hidden");
    renderEmployees();
}

function showPayroll() {
    document.getElementById('dashboard').classList.add("hidden");
    document.getElementById('payroll-screen').classList.remove("hidden");
    populatePayrollDropdown();
}

function showReports() {
    document.getElementById('dashboard').classList.add("hidden");
    document.getElementById('report-screen').classList.remove("hidden");
}

function goBackToDashboard() {
    document.getElementById('employee-screen').classList.add("hidden");
    document.getElementById('payroll-screen').classList.add("hidden");
    document.getElementById('report-screen').classList.add("hidden");
    document.getElementById('dashboard').classList.remove("hidden");
    updateSummary();
}

// Employee management
function addEmployee() {
    const name = document.getElementById('emp-name').value;
    const id = document.getElementById('emp-id').value;
    const dept = document.getElementById('emp-dept').value;
    const salary = document.getElementById('emp-salary').value;
    if (!name || !id || !dept || !salary) return alert("All fields required.");
    employees.push({ name, id, dept, salary });
    document.getElementById('emp-form').reset();
    renderEmployees();
    updateSummary();
}

function renderEmployees() {
    const tbody = document.getElementById('emp-table-body');
    tbody.innerHTML = '';
    employees.forEach((emp, i) => {
        let row = `<tr>
            <td>${emp.name}</td>
            <td>${emp.id}</td>
            <td>${emp.dept}</td>
            <td>R ${parseFloat(emp.salary).toFixed(2)}</td>
            <td><button onclick="removeEmployee(${i})">Delete</button></td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function removeEmployee(index) {
    employees.splice(index, 1);
    renderEmployees();
    updateSummary();
}

// Payroll
function populatePayrollDropdown() {
    const select = document.getElementById('payroll-employee');
    select.innerHTML = '<option value="">Select</option>';
    employees.forEach((e, idx) => {
        select.innerHTML += `<option value="${idx}">${e.name}</option>`;
    });
}

function calculatePayroll() {
    const idx = document.getElementById('payroll-employee').value;
    const bonus = parseFloat(document.getElementById('payroll-bonus').value) || 0;
    const deduction = parseFloat(document.getElementById('payroll-deduct').value) || 0;
    if (idx === "") return alert("Select employee");
    const base = parseFloat(employees[idx].salary);
    const net = base + bonus - deduction;
    document.getElementById('payroll-result').innerText =
        `Gross: R ${base.toFixed(2)} | Bonus: R ${bonus.toFixed(2)} | Deduction: R ${deduction.toFixed(2)} | Net Pay: R ${net.toFixed(2)}`;
}

function generatePayslipPDF() {
    const idx = document.getElementById('payroll-employee').value;
    if (idx === "") return alert("Select employee first");

    const emp = employees[idx];
    const bonus = parseFloat(document.getElementById('payroll-bonus').value) || 0;
    const deduction = parseFloat(document.getElementById('payroll-deduct').value) || 0;
    const net = parseFloat(emp.salary) + bonus - deduction;

    const payslipHTML = `
        <div style='padding:20px; font-family:Arial;'>
            <h2>Payslip</h2>
            <p><strong>Name:</strong> ${emp.name}</p>
            <p><strong>Employee ID:</strong> ${emp.id}</p>
            <p><strong>Department:</strong> ${emp.dept}</p>
            <hr>
            <p><strong>Base Salary:</strong> R ${parseFloat(emp.salary).toFixed(2)}</p>
            <p><strong>Bonus:</strong> R ${bonus.toFixed(2)}</p>
            <p><strong>Deduction:</strong> R ${deduction.toFixed(2)}</p>
            <p><strong>Net Pay:</strong> R ${net.toFixed(2)}</p>
        </div>`;

    const element = document.createElement("div");
    element.innerHTML = payslipHTML;
    html2pdf().from(element).save(`${emp.name}_Payslip.pdf`);
}

function renderChart() {
    const canvas = document.getElementById('salaryChart');
    const names = employees.map(e => e.name);
    const values = employees.map(e => parseFloat(e.salary));

    new Chart(canvas, {
        type: 'bar',
        data: {
            labels: names,
            datasets: [{
                label: 'Monthly Salary',
                data: values,
                backgroundColor: '#ffa500'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById('salaryChart')) {
        renderChart();
    }
});
