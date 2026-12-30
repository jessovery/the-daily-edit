function Register() {
  // Prevent the page from refreshing when the form is submitted.
  function handleSubmit(event) {
    event.preventDefault();
  }
  return (
    <section className="registration">
      <h2>Create your account</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full name</label>
        <input type="text" id="name" name="name" required />
        <label htmlFor="email">Email address</label>
        <input type="email" id="email" name="email" required />
        <label htmlFor="username">Username</label>
        <input type="text" id="username" name="username" required />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" required />

        <button type="submit">Create account</button>
      </form>
    </section>
  )
}

export default Register
