export const metadata = {
  title: "Login | Locust Store",
  description: "Locust Store customer and staff login.",
};

export default function LoginPage() {
  return (
    <div className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div>
          <p className="eyebrow">Laravel Auth Ready</p>
          <h1 id="login-title">Login to Locust Store</h1>
          <p>
            This frontend shell is ready to connect to the Laravel authentication
            endpoint when the backend contract is available.
          </p>
        </div>

        <form className="login-form">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@company.com" />

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Password" />

          <button type="button">Sign in</button>
        </form>
      </section>
    </div>
  );
}
