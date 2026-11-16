export default function Login() {
  return (
    <div className="auth-page">
      <h1>Login</h1>
      <form className="auth-form">
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}