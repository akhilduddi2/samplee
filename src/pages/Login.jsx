import React from 'react';

export default function Login() {
  return (
    <section className="py-4">
      <div className="container-fluid">
        <h1 className="display-5 fw-semibold mb-4">Login</h1>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            <form className="border rounded-3 p-4 bg-body-tertiary">
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="name@example.com" />
              </div>
              <div className="mb-4">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" placeholder="••••••••" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Sign in</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
