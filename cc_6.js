// Create Employee class
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    describe() {
        return `${this.name} works in ${this.department}.`;
    }
}

// Create Manager subclass
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe() {
        return `${this.name} manages the ${this.department} department with a team of ${this.teamSize} employees.`;
    }
}

// Company class
class Company {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    listEmployees() {
        this.employees.forEach(emp => {
            console.log(emp.describe());
        });
    }
}

// Create instances
let emp1 = new Employee("Ashley", "Analytics");
let emp2 = new Employee("Michael", "Marketing");

let mgr1 = new Manager("Jordan", "IT", 5);
let mgr2 = new Manager("Taylor", "HR", 3);

// Use company
let company = new Company();
company.addEmployee(emp1);
company.addEmployee(emp2);
company.addEmployee(mgr1);

company.listEmployees();