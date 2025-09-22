import React from 'react';

export default function Register() {
  return (
    <section className="py-4">
      <div className="container">
        <h1 className="display-6 fw-semibold mb-4">Register</h1>

        <form className="needs-validation" noValidate>
          {/* Personal Details */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">Personal Details</div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" name="fullName" placeholder="Full name" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" name="age" min="1" placeholder="Age" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Sex</label>
                  <select className="form-select" name="sex" required>
                    <option value="" hidden>Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Qualification</label>
                  <select className="form-select" name="qualification" required>
                    <option value="" hidden>Select qualification</option>
                    <option>Doctor</option>
                    <option>Dentist</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email ID</label>
                  <input type="email" className="form-control" name="email" placeholder="name@example.com" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Mobile number</label>
                  <input type="tel" className="form-control" name="mobile" placeholder="Primary mobile" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Alternate mobile number</label>
                  <input type="tel" className="form-control" name="altMobile" placeholder="Alternate mobile" />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Passport photo upload (mandate)</label>
                  <input type="file" className="form-control" name="passportPhoto" accept="image/*" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Certificates upload (mandate)</label>
                  <input type="file" className="form-control" name="certificates" multiple required />
                </div>
              </div>
            </div>
          </div>

          {/* Addresses */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">Addresses</div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label">House address</label>
                  <textarea className="form-control" name="houseAddress" rows="2" placeholder="House address" required></textarea>
                </div>
                <div className="col-12">
                  <label className="form-label">Clinic address</label>
                  <textarea className="form-control" name="clinicAddress" rows="2" placeholder="Clinic address"></textarea>
                </div>
              </div>
            </div>
          </div>

          {/* Nominee Details */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">Nominee Details</div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" name="nomineeName" placeholder="Nominee name" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" name="nomineeAge" min="1" placeholder="Age" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Sex</label>
                  <select className="form-select" name="nomineeSex" required>
                    <option value="" hidden>Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email ID</label>
                  <input type="email" className="form-control" name="nomineeEmail" placeholder="name@example.com" />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone number</label>
                  <input type="tel" className="form-control" name="nomineePhone" placeholder="Phone number" />
                </div>
              </div>
            </div>
          </div>

          {/* Bank Details */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">Bank Details</div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label">Bank Details</label>
                  <textarea className="form-control" name="bankDetails" rows="2" placeholder="Enter bank details (e.g., Account holder, Bank name, Account number, IFSC)"></textarea>
                </div>
              </div>
            </div>
          </div>

          {/* Family Members */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">Other family members - Son / Daughter</div>
            <div className="card-body">
              {/* Family member 1 */}
              <div className="border rounded-3 p-3 mb-3">
                <h6 className="mb-3">Family member - 1</h6>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="family1Name" placeholder="Name" />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" name="family1Age" min="0" placeholder="Age" />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Sex</label>
                    <select className="form-select" name="family1Sex">
                      <option value="" hidden>Select</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email ID</label>
                    <input type="email" className="form-control" name="family1Email" placeholder="name@example.com" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Mobile number</label>
                    <input type="tel" className="form-control" name="family1Mobile" placeholder="Mobile number" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Address</label>
                    <textarea className="form-control" name="family1Address" rows="2" placeholder="Address"></textarea>
                  </div>
                </div>
              </div>

              {/* Family member 2 */}
              <div className="border rounded-3 p-3">
                <h6 className="mb-3">Family member - 2</h6>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="family2Name" placeholder="Name" />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" name="family2Age" min="0" placeholder="Age" />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Sex</label>
                    <select className="form-select" name="family2Sex">
                      <option value="" hidden>Select</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email ID</label>
                    <input type="email" className="form-control" name="family2Email" placeholder="name@example.com" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Mobile number</label>
                    <input type="tel" className="form-control" name="family2Mobile" placeholder="Mobile number" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Address</label>
                    <textarea className="form-control" name="family2Address" rows="2" placeholder="Address"></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Terms, Subscribe, Captcha, Payment */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">Verification & Payment</div>
            <div className="card-body">
              <div className="row g-3 align-items-center">
                <div className="col-12">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="terms" name="terms" required />
                    <label className="form-check-label" htmlFor="terms">
                      Terms and conditions - Accept (Mandate)
                    </label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="subscribe" name="subscribe" required />
                    <label className="form-check-label" htmlFor="subscribe">
                      Subscribe (Mandate)
                    </label>
                  </div>
                </div>

                {/* Simple Captcha placeholder */}
                <div className="col-md-6">
                  <label className="form-label d-block">Security captcha</label>
                  <div className="d-flex gap-3 align-items-center">
                    <div className="border rounded px-3 py-2 bg-body-tertiary user-select-none fw-semibold">AB12C</div>
                    <input type="text" className="form-control" name="captcha" placeholder="Enter captcha" required />
                  </div>
                </div>

                {/* QR Code */}
                <div className="col-md-6">
                  <label className="form-label d-block">Membership fee - Payment QR Code</label>
                  <div className="border rounded p-3 text-center bg-body-tertiary">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=Membership%20Fee"
                      alt="Payment QR Code"
                      width="160"
                      height="160"
                    />
                    <div className="small text-body-secondary mt-2">Scan to pay membership fee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary btn-lg">Submit</button>
          </div>
        </form>
      </div>
    </section>
  )
}
