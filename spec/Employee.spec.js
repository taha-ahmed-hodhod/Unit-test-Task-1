const Employee = require("../src/Employee");

describe("Employee Class", () => {
  let emp;

  beforeAll(() => {
    emp = new Employee("Taha", 22, 3);
  });
// ///////////////////////////////////////
  describe("calculateSalary function", () => {
    it("should return 5000 if yearsOfExp <= 5", () => {
      emp.yearsOfExp = 3;

      const result = emp.calculateSalary();

      expect(result).toBe(5000);
      expect(emp.salary).toBe(5000);
    });

    it("should return 9000 if yearsOfExp > 5", () => {
      emp.yearsOfExp = 6;

      const result = emp.calculateSalary();

      expect(result).toBe(9000);
      expect(emp.salary).toBe(9000);
    });
  });

// ////////////////////////////////
  describe("setSkills function", () => {
    it("should set skills correctly", () => {
      const result = emp.setSkills("JS", "React", "Node");

      expect(result).toEqual(["JS", "React", "Node"]);
      expect(emp.skills).toHaveSize(3);
    });
  });

// ////////////////////////////////
  describe("requestTimeOff function", () => {
    let hrSystem;

    beforeEach(() => {
      hrSystem = {
        validateDays: () => {},
        submitRequest: () => {},
      };
    });

    it("should deny request if validateDays returns false", () => {
      let hrSystem = jasmine.createSpyObj(["validateDays","submitRequest"], [{value: false}])
      
      const result = emp.requestTimeOff(10, hrSystem);

      expect(result).toBe("Time off request denied: invalid number of days.");
      expect(hrSystem.submitRequest).not.toHaveBeenCalled();
    });

    it("should submit request if validateDays returns true", () => {
    //   let hrSystem = jasmine.createSpyObj(["validateDays","submitRequest"], [{value: true}])

      spyOn(hrSystem, "validateDays").and.returnValue(true);
      spyOn(hrSystem, "submitRequest");

      const result = emp.requestTimeOff(5, hrSystem);

      expect(hrSystem.validateDays).toHaveBeenCalledWith(5);
      expect(hrSystem.submitRequest).toHaveBeenCalledWith("Taha", 5);
      expect(result).toBe("Time off request submitted successfully");
    });
  });
});