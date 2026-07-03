import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import axios from "axios";


type FormData = {
  email: string,
  password: string,
}

export default function Login() {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: ""
  })
  // @ts-ignore
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    // Todo: do the login logic
    try {
      const response = await axios.post(
          'https://your-api.com/login',
          formData,
          {
            headers: {
              'Content-Type': 'application/json',
            }
          }
      );

      // Save token
      localStorage.setItem('token', response.data.token);

      // Optional: Save user data
      localStorage.setItem('user', JSON.stringify(response.data.user));

      console.log('Login successful:', response.data);

  } catch (err) {
    // Handle different error scenarios
    // @ts-ignore
      if (err.response) {
      // Server responded with error
      // setError(err.response.data.message || 'Login failed');
    } else { // @ts-ignore
        if (err.request) {
              // No response from server
              // setError('Server not responding');
            } else {
              // setError('An error occurred');
            }
      }
  } finally {
    setIsLoading(false);
  }

    console.log({ ...formData, rememberMe });
  };

  return (
    <div
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: "url('/images/zebra-background.jpg')" }}
    >
      {/* Brand */}
      <div className="absolute top-10 left-6 sm:left-12">
        <h1 className="font-serif text-4xl sm:text-5xl leading-tight text-neutral-900">
          Madibaz
          <br />
          Wild
        </h1>
        <p className="mt-2 text-sm text-neutral-800">
          Log in to start exploring
        </p>
      </div>

      {/* Login card */}
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md rounded-3xl bg-white/40 backdrop-blur-xl px-8 py-10 sm:px-10 sm:py-12 shadow-xl"
      >
        <h2 className="text-center font-serif text-4xl text-neutral-900">
          Welcome!
        </h2>
        <p className="mt-2 text-center text-sm text-neutral-700">
          Please enter your e-mail and password
        </p>

        {/* Email */}
        <div className="mt-8">
          <div className="flex items-center gap-3 rounded-full border-2 border-green-700/80 bg-white/70 px-5 py-3 focus-within:border-green-800">
            <Mail className="h-5 w-5 shrink-0 text-neutral-500" />
            <input
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="E-mail"
              required
              className="w-full bg-transparent text-neutral-800 placeholder:text-neutral-500 outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mt-4">
          <div className="flex items-center gap-3 rounded-full border-2 border-green-700/80 bg-white/70 px-5 py-3 focus-within:border-green-800">
            <Lock className="h-5 w-5 shrink-0 text-neutral-500" />
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full bg-transparent text-neutral-800 placeholder:text-neutral-500 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="shrink-0 text-neutral-500 hover:text-neutral-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me / Forgot password */}
        <div className="mt-4 flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer select-none text-neutral-800">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded-full border-neutral-400 text-green-700 focus:ring-green-700"
            />
            Remember me
          </label>
          <a
            href="/forgot-password"
            className="text-neutral-800 underline underline-offset-2 hover:text-neutral-900"
          >
            Forgot password?
          </a>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-8 w-full rounded-full bg-green-700/90 py-3 text-lg font-serif text-white shadow-md transition hover:bg-green-800 active:scale-[0.99]"
        >
          Log In
        </button>

        {/* Sign up */}
        <p className="mt-4 text-center text-sm text-neutral-800">
          Don&apos;t have an account?{" "}
          <a
            href="/signup"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            Sign up here
          </a>
        </p>
      </form>
    </div>
  );
}
