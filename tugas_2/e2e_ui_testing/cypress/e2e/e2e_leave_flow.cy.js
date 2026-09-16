const testData = require("../fixtures/e2e_test_data.json");

//Fungsi Login
const loginAs = (username, password) => {
  cy.visit(testData.urlWeb);
  cy.get("input[name='username']")
    .type(username)
    .should("have.value", username);
  cy.get("input[name='password']")
    .type(password)
    .should("have.value", password);
  cy.get("button[type='submit']").click();
  cy.url({ timeout: 10000 }).should("include", "/dashboard");
};

//Fungsi Logout
const logout = () => {
  cy.get(".oxd-userdropdown-tab").click();
  cy.contains("a", "Logout").click();
  cy.url({ timeout: 10000 }).should("include", "/auth/login");
};

describe("OrangeHRM E2E Leave & Employee Flow", () => {
  //1. Menambahkan Karyawan Baru
  it("1. Positive: Admin berhasil menambahkan karyawan baru", () => {
    loginAs(testData.usernameAdmin, testData.passwordAdmin);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/admin/viewAdminModule"]',
    ).should("be.visible");

    //Add Employee with valid data
    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/pim/viewPimModule"]',
    ).click();
    cy.get(".orangehrm-paper-container").should("be.visible");
    cy.get(".orangehrm-header-container > .oxd-button").click();
    cy.contains("h6", "Add Employee").should("be.visible");
    cy.get('[name="firstName"]').type(
      testData.validDataKaryawan.validFirstName,
    );
    cy.get('[name="middleName"]').type(
      testData.validDataKaryawan.validMiddleName,
    );
    cy.get('[name="lastName"]').type(testData.validDataKaryawan.validLastName);
    cy.get("button[type='submit']").click();
    cy.get("#oxd-toaster_1")
      .should("be.visible")
      .and("contain", "Successfully Saved");
    cy.url().should("include", "/viewPersonalDetails");
    cy.get('[name="firstName"]').should(
      "have.value",
      testData.validDataKaryawan.validFirstName,
    );
    cy.get('[name="middleName"]').should(
      "have.value",
      testData.validDataKaryawan.validMiddleName,
    );
    cy.get('[name="lastName"]').should(
      "have.value",
      testData.validDataKaryawan.validLastName,
    );

    //Logout
    logout();
  });

  it("2. Negative: Admin gagal menambahkan karyawan baru dengan Last Name yang Kosong", () => {
    loginAs(testData.usernameAdmin, testData.passwordAdmin);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/admin/viewAdminModule"]',
    ).should("be.visible");

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/pim/viewPimModule"]',
    ).click();
    cy.get(".orangehrm-header-container > .oxd-button").click();
    cy.get('[name="firstName"]').type(
      testData.invalidDataKaryawan.invalidFirstName,
    );
    cy.get("button[type='submit']").click();
    cy.get("input[name='lastName']")
      .parents(".oxd-input-group")
      .find(".oxd-text")
      .should("be.visible")
      .and("contain", "Required");

    logout();
  });

  //2. Membuat Akun Karyawan
  it("3. Positive: Admin berhasil membuat akun karyawan baru", () => {
    loginAs(testData.usernameAdmin, testData.passwordAdmin);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/admin/viewAdminModule"]',
    ).click();

    cy.get(".orangehrm-header-container > button.oxd-button").click();
    cy.get(".orangehrm-card-container").should("be.visible");

    //Pilih User Role
    cy.xpath(
      "(//div[contains(@class, 'orangehrm-card-container')]//div[contains(@class, 'oxd-input-group')][.//label[text()='User Role']]//div[contains(@class, 'oxd-select-text')])[1]",
    ).click();
    cy.xpath(
      "(//div[@role='listbox']//div[@role='option']//span[text()='ESS'])[1]",
    ).click();

    //Pilih Employee Name
    cy.get(".oxd-autocomplete-text-input > input").type(
      testData.validDataKaryawan.validFirstName,
    );
    cy.get(".oxd-autocomplete-dropdown").should("be.visible");
    cy.get(".oxd-autocomplete-option")
      .contains(testData.validDataKaryawan.validFullName)
      .click();

    //Pilih Status
    cy.xpath(
      "(//div[contains(@class, 'orangehrm-card-container')]//div[contains(@class, 'oxd-input-group')][.//label[text()='Status']]//div[contains(@class, 'oxd-select-text')])[1]",
    ).click();
    cy.xpath(
      "(//div[@role='listbox']//div[@role='option']//span[text()='Enabled'])[1]",
    ).click();

    //Input Username
    cy.get(
      ":nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input",
    ).type(testData.usernameNewEmployee);

    //Input Password
    cy.get(
      ".user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input",
    ).type(testData.passwordNewEmployee);
    //Input Confirm Password
    cy.get(
      ":nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input",
    ).type(testData.confirmPasswordNewEmployee);

    cy.get("button[type='submit']").click();
    cy.get("#oxd-toaster_1")
      .should("be.visible")
      .and("contain", "Successfully Saved");
    cy.url().should("include", "/viewSystemUsers");

    cy.get(
      ".oxd-table-filter-area > .oxd-form > .oxd-form-row > .oxd-grid-4.orangehrm-full-width-grid",
    ).should("be.visible");

    cy.get(".oxd-table-filter")
      .contains(".oxd-input-group", "Username")
      .find("input")
      .type(testData.usernameNewEmployee);
    cy.get('.oxd-table-filter-area button[type="submit"]').click();
    cy.get(".oxd-table-body")
      .contains(".oxd-table-cell", testData.usernameNewEmployee)
      .should("be.visible");

    logout();
  });

  it("4. Negative: Admin gagal membuat akun karyawan baru dengan username yang sudah terdaftar", () => {
    loginAs(testData.usernameAdmin, testData.passwordAdmin);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/admin/viewAdminModule"]',
    ).click();

    cy.get(".orangehrm-header-container > button.oxd-button").click();
    cy.get(".orangehrm-card-container").should("be.visible");

    //Pilih User Role
    cy.xpath(
      "(//div[contains(@class, 'orangehrm-card-container')]//div[contains(@class, 'oxd-input-group')][.//label[text()='User Role']]//div[contains(@class, 'oxd-select-text')])[1]",
    ).click();
    cy.xpath(
      "(//div[@role='listbox']//div[@role='option']//span[text()='ESS'])[1]",
    ).click();

    //Pilih Employee Name
    cy.get(".oxd-autocomplete-text-input > input").type(
      testData.validDataKaryawan.validFirstName,
    );
    cy.get(".oxd-autocomplete-dropdown").should("be.visible");
    cy.get(".oxd-autocomplete-option")
      .contains(testData.validDataKaryawan.validFullName)
      .click();

    //Pilih Status
    cy.xpath(
      "(//div[contains(@class, 'orangehrm-card-container')]//div[contains(@class, 'oxd-input-group')][.//label[text()='Status']]//div[contains(@class, 'oxd-select-text')])[1]",
    ).click();
    cy.xpath(
      "(//div[@role='listbox']//div[@role='option']//span[text()='Enabled'])[1]",
    ).click();

    //Input Username
    cy.get(
      ":nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input",
    ).type(testData.usernameNewEmployee);

    cy.contains(".oxd-input-group", "Username")
      .find(".oxd-input-field-error-message")
      .should("be.visible")
      .and("contain", "Already exists");

    logout();
  });

  //3. Menambahkan jatah cuti untuk karyawan baru
  it("5. Postive: Admin berhasil menambahkan jatah cuti karyawan baru", () => {
    loginAs(testData.usernameAdmin, testData.passwordAdmin);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/leave/viewLeaveModule"]',
    ).click();
    cy.get(".oxd-topbar-body-nav > ul > :nth-child(3)").click();

    cy.contains(".oxd-topbar-body-nav-tab-link", "Add Entitlements")
      .should("be.visible")
      .click();
    cy.url().should("include", "/leave/addLeaveEntitlement");

    cy.get(".orangehrm-card-container")
      .should("be.visible")
      .contains("Add Leave Entitlement")
      .should("be.visible");
    //Assert radio button Add to yang terpilih
    cy.contains(".oxd-radio-wrapper", "Individual Employee")
      .find('input[type="radio"]')
      .should("be.checked");
    //Input Employee Name
    cy.get(".oxd-autocomplete-text-input > input").type(
      testData.validDataKaryawan.validFirstName,
    );
    cy.get(".oxd-autocomplete-option")
      .contains(testData.validDataKaryawan.validFullName)
      .click();

    //Input Leave Type
    cy.get(
      ":nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text",
    ).click();
    cy.get(".oxd-select-dropdown").should("be.visible");
    cy.get(".oxd-select-option").contains(testData.leaveType).click();

    //Assert Leave Periode yang terpilih

    cy.contains(".oxd-input-group", "Leave Period")
      .find(".oxd-select-text-input")
      .should("not.be.empty");

    //Input Entitlement
    cy.get(":nth-child(2) > .oxd-input").type(testData.entitlement);

    cy.get("button[type='submit']").click();
    cy.get(".oxd-sheet").should("be.visible");

    cy.get(".orangehrm-text-center-align > .oxd-text")
      .contains(
        `Existing Entitlement value 0.00 will be updated to ${testData.entitlement}`,
      )
      .should("be.visible");

    cy.get(".orangehrm-modal-footer").contains("button", "Confirm").click();
    cy.get("#oxd-toaster_1")
      .should("be.visible")
      .and("contain", "Successfully Saved");
    cy.get(".oxd-table-header").should("be.visible");
    cy.get(".oxd-table-card").should("be.visible");
    cy.get(".oxd-table-row > :nth-child(2) > div").contains(testData.leaveType);
    cy.get(".oxd-table-card > .oxd-table-row > :nth-child(6)").contains(
      testData.entitlement,
    );

    logout();
  });

  it("6. Negative: Admin gagal menambahkan jatah cuti karyawan baru tanpa Entitlement", () => {
    loginAs(testData.usernameAdmin, testData.passwordAdmin);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/leave/viewLeaveModule"]',
    ).click();
    cy.get(".oxd-topbar-body-nav > ul > :nth-child(3)").click();

    cy.contains(".oxd-topbar-body-nav-tab-link", "Add Entitlements")
      .should("be.visible")
      .click();
    cy.url().should("include", "/leave/addLeaveEntitlement");

    cy.get(".orangehrm-card-container")
      .should("be.visible")
      .contains("Add Leave Entitlement")
      .should("be.visible");
    //Assert radio button Add to yang terpilih
    cy.contains(".oxd-radio-wrapper", "Individual Employee")
      .find('input[type="radio"]')
      .should("be.checked");
    //Input Employee Name
    cy.get(".oxd-autocomplete-text-input > input").type(
      testData.validDataKaryawan.validFirstName,
    );
    cy.get(".oxd-autocomplete-option")
      .contains(testData.validDataKaryawan.validFullName)
      .click();

    //Input Leave Type
    cy.get(
      ":nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text",
    ).click();
    cy.get(".oxd-select-dropdown").should("be.visible");
    cy.get(".oxd-select-option").contains("CAN - Personal").click();

    //Assert Leave Periode yang terpilih

    cy.contains(".oxd-input-group", "Leave Period")
      .find(".oxd-select-text-input")
      .should("not.be.empty");

    cy.get("button[type='submit']").click();

    cy.contains(".oxd-input-group", "Entitlement")
      .find(".oxd-input-field-error-message")
      .should("be.visible")
      .and("contain", "Required");
  });

  //4. Karyawan Baru request cuti
  it("7. Positive: Karyawan Baru berhasil request cuti dan di approve oleh Admin", () => {
    //Login karyawan baru
    loginAs(testData.usernameNewEmployee, testData.passwordNewEmployee);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/leave/viewLeaveModule"]',
    ).click();
    cy.get(".oxd-topbar-body-nav > ul > :nth-child(1)")
      .should("be.visible")
      .click();

    cy.get(".orangehrm-card-container").should("be.visible");
    // .and("contain", "Apply Leave");

    //Pilih Leave Type
    cy.get(".oxd-select-text").click();
    cy.get(".oxd-select-dropdown").should("be.visible");
    cy.get(".oxd-select-option").contains(testData.leaveType).click();

    //Pilih Tanggal Cuti
    cy.contains("label", "From Date")
      .parents(".oxd-input-group")
      .find("input")
      .type(testData.leaveDuration.from);

    cy.contains("label", "To Date")
      .parents(".oxd-input-group")
      .find("input")
      .clear()
      .type(testData.leaveDuration.to);

    cy.contains("label", "To Date")
      .parents(".oxd-input-group")
      .find(".oxd-date-input-link.--close")
      .click();

    //Assert Balance tidak noll
    cy.get(".orangehrm-leave-balance-text")
      .should("be.visible")
      .and("not.have.text", "Balance not sufficient");

    //Submit Cuti
    cy.get("button[type='submit']").click();
    cy.get("#oxd-toaster_1", { timeout: 10000 })
      .should("be.visible")
      .and("contain", "Successfully Saved");

    //Assert cuti berhasil dibuat
    cy.get(".oxd-topbar-body-nav > ul > :nth-child(2)").click();
    cy.get(".oxd-table-body")
      .find(".oxd-table-row")
      .should("have.length.greaterThan", 0);

    cy.get(".oxd-table-body .oxd-table-row", { timeout: 10000 }).each(
      ($row) => {
        const rowText = $row.text();

        // Pastikan baris tersebut memuat data cuti dan status 'Pending Approval'
        if (
          rowText.includes(testData.leaveDuration.from) &&
          rowText.includes("Pending Approval")
        ) {
          // Bungkus kembali elemen jQuery row dengan cy.wrap() agar bisa di-assert
          cy.wrap($row).should("be.visible");

          // Berhenti looping jika data sudah ketemu
          return false;
        }
      },
    );

    //Logout Karyawan
    logout();

    //Login Admin
    loginAs(testData.usernameAdmin, testData.passwordAdmin);
    //---Approve Pengajuan Cuti---
    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/leave/viewLeaveModule"]',
    ).click();
    //Pencarian data cuti
    cy.get(".oxd-table-filter-area > .oxd-form").should("be.visible");
    //Pilih Tanggal Cuti
    cy.xpath('(//input[contains(@placeholder, "yyyy-dd-mm")])[1]').type(
      testData.leaveDuration.from,
    );
    cy.xpath('(//input[contains(@placeholder, "yyyy-dd-mm")])[2]')
      .clear()
      .type(testData.leaveDuration.to);
    cy.xpath(
      '(//div[contains(@class, "oxd-date-input-link") and text()="Close"])[last()]',
    ).click();

    //Pilih Leave Type
    cy.get(".oxd-table-filter-area")
      .find(".oxd-grid-item")
      .eq(3)
      .find(".oxd-select-text")
      .click();
    cy.get(".oxd-select-dropdown").should("be.visible");
    cy.get(".oxd-select-option").contains(testData.leaveType).click();

    //Input Employee Name
    cy.get(".oxd-autocomplete-text-input > input").type(
      testData.validDataKaryawan.validFirstName,
    );
    cy.get(".oxd-autocomplete-option")
      .contains(testData.validDataKaryawan.validFullName)
      .click();

    //Submit Pencarian
    cy.get("button[type='submit']").click();
    //Memastikan data yang dicari tampil
    cy.get(".oxd-table-body")
      .find(".oxd-table-row")
      .should("have.length.greaterThan", 0);

    //Approve Cuti
    cy.get(".oxd-table-body .oxd-table-row", { timeout: 10000 }).each(
      ($row, index) => {
        const rowText = $row.text();

        if (
          rowText.includes(testData.validDataKaryawan.validFullName) &&
          rowText.includes("Pending Approval")
        ) {
          // Kita pastikan hanya mengambil baris pertama yang cocok (indeks ke-0 dari hasil filter)
          if (index === 0) {
            cy.wrap($row).find(".oxd-button--label-success").click();
          }

          // Berhenti looping setelah data pertama diproses
          return false;
        }
      },
    );
    cy.get("#oxd-toaster_1", { timeout: 10000 })
      .should("be.visible")
      .and("contain", "Successfully Updated");

    //Logout Admin
    logout();

    //Login Karyawan untuk cek status cuti
    loginAs(testData.usernameNewEmployee, testData.passwordNewEmployee);
    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/leave/viewLeaveModule"]',
    ).click();

    cy.get(".oxd-table-body")
      .find(".oxd-table-row")
      .should("have.length.greaterThan", 0);

    cy.get(".oxd-table-body .oxd-table-row", { timeout: 10000 }).each(
      ($row) => {
        const rowText = $row.text();

        // Pastikan baris tersebut memuat data cuti dan status 'Pending Approval'
        if (
          rowText.includes(testData.leaveDuration.from) &&
          rowText.includes(testData.validDataKaryawan.validFullName) &&
          rowText.includes(testData.leaveType) &&
          rowText.includes("Scheduled")
        ) {
          // Bungkus kembali elemen jQuery row dengan cy.wrap() agar bisa di-assert
          cy.wrap($row).should("be.visible");

          // Berhenti looping jika data sudah ketemu
          return false;
        }
      },
    );

    logout();
  });

  it("8. Negative: Karyawan Gagal request cuti karena memilih tanggal akhir cuti lebih kecil dari tanggal awal cuti", () => {
    //Login karyawan baru
    loginAs(testData.usernameNewEmployee, testData.passwordNewEmployee);

    cy.get(
      'a.oxd-main-menu-item[href="/web/index.php/leave/viewLeaveModule"]',
    ).click();
    cy.get(".oxd-topbar-body-nav > ul > :nth-child(1)")
      .should("be.visible")
      .click();

    cy.get(".orangehrm-card-container").should("be.visible");
    // .and("contain", "Apply Leave");

    //Pilih Leave Type
    cy.get(".oxd-select-text").click();
    cy.get(".oxd-select-dropdown").should("be.visible");
    cy.get(".oxd-select-option").contains(testData.leaveType).click();

    //Pilih Tanggal Cuti
    cy.contains("label", "From Date")
      .parents(".oxd-input-group")
      .find("input")
      .type(testData.invalidLeaveDuration.from);

    cy.contains("label", "To Date")
      .parents(".oxd-input-group")
      .find("input")
      .clear()
      .type(testData.invalidLeaveDuration.to);

    cy.contains("label", "To Date")
      .parents(".oxd-input-group")
      .find(".oxd-date-input-link.--close")
      .click();

    cy.get("button[type='submit']").click();

    cy.contains("label", "To Date")
      .parents(".oxd-input-group")
      .find(".oxd-input-field-error-message")
      .should("be.visible")
      .and("contain", "To date should be after from date");
  });
});
