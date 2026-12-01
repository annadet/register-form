import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    username: "",
    dob: "",
    password: "",
    pob: "",
  });
  const [isSubmit, setIsSubmit] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
  };

  const clearForm = () => {
    setIsSubmit(false);
    setForm({
      username: "",
      dob: "",
      password: "",
      pob: "",
    });
  };

  return (
    <div className="w-full min-h-screen bg-purple-800 flex justify-center items-center">
      <div className="w-md p-4 space-y-3">
        {/* form */}
        <div className="bg-white p-5 rounded-md shadow-md">
          <form className="space-y-3 w-full" onSubmit={handleSubmit}>
            <h2 className="text-xl text-center font-bold">Register Form</h2>
            {/* username */}
            <div>
              <label htmlFor="username" className="text-sm text-gray-600">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter username...."
                name="username"
                onChange={handleChange}
                value={form.username}
                className="py-1.5 px-2 rounded-sm w-full border border-gray-400 focus:outline-none focus:ring-1 ring-purple-800"
              />
            </div>
            {/* date of birth */}
            <div>
              <label htmlFor="dob" className="text-sm text-gray-600">
                Date of Birth
              </label>
              <input
                type="date"
                name="dob"
                onChange={handleChange}
                value={form.dob}
                className="py-1.5 px-2 rounded-sm w-full border border-gray-400 focus:outline-none focus:ring-1 ring-purple-800"
              />
            </div>
            {/* password */}

            <div>
              <label htmlFor="password" className="text-sm text-gray-600">
                Password
              </label>
              <input
                type="password"
                placeholder="enter password..."
                name="password"
                onChange={handleChange}
                value={form.password}
                className="py-1.5 px-2 rounded-sm w-full border border-gray-400 focus:outline-none focus:ring-1 ring-purple-800"
              />
            </div>
            {/* place of birth */}
            <div>
              <label htmlFor="pob" className="text-sm text-gray-600">
                Place of Birth
              </label>
              <select
                value={form.pob}
                name="pob"
                onChange={handleChange}
                className="py-1.5 px-2 rounded-sm w-full border border-gray-400 focus:outline-none focus:ring-1 ring-purple-800"
              >
                <option value="">Choose</option>
                <option value="PhnomPenh">PhnomPenh</option>
                <option value="KompongThom">KompongThom</option>
                <option value="Siemreab">Siemreab</option>
              </select>
            </div>

            {/* buttons */}
            <div className="flex gap-2">
              <button
                onClick={clearForm}
                type="button"
                className="w-1/2 px-6 py-2 text-white bg-red-700
               hover:bg-red-800 transition-colors duration-300 cursor-pointer"
              >
                Clear
              </button>

              <button
                type="submit"
                className="w-1/2 px-6 py-2 text-white bg-purple-700
               hover:bg-purple-800 transition-colors duration-300  cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {/* result */}
        {isSubmit && (
          <div className="overflow-hidden rounded-xl border border-purple-100 bg-white shadow-lg shadow-purple-950/10">
            <div className="bg-purple-50 px-5 py-4">
              <h3 className="text-lg font-bold text-purple-900">
                Registration details
              </h3>
              <p className="mt-1 text-sm text-purple-700">
                Your submitted information
              </p>
            </div>
            <dl className="divide-y divide-gray-100 px-5">
              <div className="grid grid-cols-2 gap-4 py-3">
                <dt className="text-sm font-medium text-gray-500">Username</dt>
                <dd className="wrap-break-word text-right text-sm font-semibold text-gray-900">
                  {form.username || "—"}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 py-3">
                <dt className="text-sm font-medium text-gray-500">
                  Date of birth
                </dt>
                <dd className="wrap-break-word text-right text-sm font-semibold text-gray-900">
                  {form.dob || "—"}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 py-3">
                <dt className="text-sm font-medium text-gray-500">Password</dt>
                <dd className="wrap-break-word text-right text-sm font-semibold text-gray-900">
                  {form.password || "—"}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 py-3">
                <dt className="text-sm font-medium text-gray-500">
                  Place of birth
                </dt>
                <dd className="wrap-break-word text-right text-sm font-semibold text-gray-900">
                  {form.pob || "—"}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
