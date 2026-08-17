import { useState } from "react";
import { Link } from "react-router";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const daftar = (e) => {
    try {
      e.preventDefault();

      console.log(username, password);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse w-full">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Buat Akun</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body" onSubmit={daftar}>
            <fieldset className="fieldset">
              <label className="label">Username</label>
              <input
                type="text"
                className="input"
                placeholder="Username"
                required
                onChange={(e) => setUsername(e.target.value)}
              />
              <label className="label">Password</label>
              <input
                type="text"
                className="input"
                placeholder="Password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="flex justify-between">
                <Link to={"/"} className="link link-hover">
                  Kembali
                </Link>
              </div>
              <button className="btn btn-neutral mt-4">Daftar</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
