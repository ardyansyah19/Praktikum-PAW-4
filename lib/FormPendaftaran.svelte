<script>
  let nama = $state("");
  let email = $state("");
  let password = $state("");

  let errors = $state({
    nama: "",
    email: "",
    password: "",
  });

  let sukses = $state("");

  function validasi(event) {
    event.preventDefault();
    sukses = "";

    const galatBaru = { nama: "", email: "", password: "" };

    if (nama.trim().length < 2) {
      galatBaru.nama = "Nama minimal 2 karakter.";
    }

    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(email.trim())) {
      galatBaru.email = "Format email tidak valid.";
    }

    if (password.length < 6) {
      galatBaru.password = "Password minimal 6 karakter.";
    }

    errors = galatBaru;

    if (!galatBaru.nama && !galatBaru.email && !galatBaru.password) {
      sukses = `Pendaftaran ${nama.trim()} (${email.trim()}) berhasil.`;
    }
  }
</script>

<form class="form" onsubmit={validasi} novalidate>
  <div class="field">
    <label for="nama">Nama</label>
    <input
      id="nama"
      type="text"
      bind:value={nama}
      class:invalid={Boolean(errors.nama)}
    />
    {#if errors.nama}
      <small class="error">{errors.nama}</small>
    {/if}
  </div>

  <div class="field">
    <label for="email">Email</label>
    <input
      id="email"
      type="email"
      bind:value={email}
      class:invalid={Boolean(errors.email)}
    />
    {#if errors.email}
      <small class="error">{errors.email}</small>
    {/if}
  </div>

  <div class="field">
    <label for="password">Password</label>
    <input
      id="password"
      type="password"
      bind:value={password}
      class:invalid={Boolean(errors.password)}
    />
    {#if errors.password}
      <small class="error">{errors.password}</small>
    {/if}
  </div>

  <button type="submit">Daftar</button>

  {#if sukses}
    <p class="sukses">{sukses}</p>
  {/if}
</form>

<style>
  .form {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    max-width: 360px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  input {
    padding: 0.45rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.95rem;
  }
  input.invalid {
    border-color: #dc2626;
    background: #fef2f2;
  }
  .error {
    color: #dc2626;
    font-size: 0.84rem;
  }
  button {
    align-self: flex-start;
    padding: 0.45rem 1rem;
    background: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }
  .sukses {
    color: #166534;
    background: #dcfce7;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin: 0;
  }
</style>

<script>
  let nama = $state("");
  let email = $state("");
  let password = $state("");

  let errors = $state({
    nama: "",
    email: "",
    password: "",
  });

  let sukses = $state("");

  function validasi(event) {
    event.preventDefault();
    sukses = "";

    const galatBaru = { nama: "", email: "", password: "" };

    if (nama.trim().length < 2) {
      galatBaru.nama = "Nama minimal 2 karakter.";
    }

    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(email.trim())) {
      galatBaru.email = "Format email tidak valid.";
    }

    if (password.length < 6) {
      galatBaru.password = "Password minimal 6 karakter.";
    }

    errors = galatBaru;

    if (!galatBaru.nama && !galatBaru.email && !galatBaru.password) {
      sukses = `Pendaftaran ${nama.trim()} (${email.trim()}) berhasil.`;
    }
  }
</script>

<form class="form" onsubmit={validasi} novalidate>
  <div class="field">
    <label for="nama">Nama</label>
    <input
      id="nama"
      type="text"
      bind:value={nama}
      class:invalid={Boolean(errors.nama)}
    />
    {#if errors.nama}
      <small class="error">{errors.nama}</small>
    {/if}
  </div>

  <div class="field">
    <label for="email">Email</label>
    <input
      id="email"
      type="email"
      bind:value={email}
      class:invalid={Boolean(errors.email)}
    />
    {#if errors.email}
      <small class="error">{errors.email}</small>
    {/if}
  </div>

  <div class="field">
    <label for="password">Password</label>
    <input
      id="password"
      type="password"
      bind:value={password}
      class:invalid={Boolean(errors.password)}
    />
    {#if errors.password}
      <small class="error">{errors.password}</small>
    {/if}
  </div>

  <button type="submit">Daftar</button>

  {#if sukses}
    <p class="sukses">{sukses}</p>
  {/if}
</form>

<style>
  .form {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    max-width: 360px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  input {
    padding: 0.45rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.95rem;
  }
  input.invalid {
    border-color: #dc2626;
    background: #fef2f2;
  }
  .error {
    color: #dc2626;
    font-size: 0.84rem;
  }
  button {
    align-self: flex-start;
    padding: 0.45rem 1rem;
    background: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }
  .sukses {
    color: #166534;
    background: #dcfce7;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin: 0;
  }
</style>

<script>
  let nama = $state("");
  let email = $state("");
  let password = $state("");

  let errors = $state({
    nama: "",
    email: "",
    password: "",
  });

  let sukses = $state("");

  function validasi(event) {
    event.preventDefault();
    sukses = "";

    const galatBaru = { nama: "", email: "", password: "" };

    if (nama.trim().length < 2) {
      galatBaru.nama = "Nama minimal 2 karakter.";
    }

    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(email.trim())) {
      galatBaru.email = "Format email tidak valid.";
    }

    if (password.length < 6) {
      galatBaru.password = "Password minimal 6 karakter.";
    }

    errors = galatBaru;

    if (!galatBaru.nama && !galatBaru.email && !galatBaru.password) {
      sukses = `Pendaftaran ${nama.trim()} (${email.trim()}) berhasil.`;
    }
  }
</script>

<form class="form" onsubmit={validasi} novalidate>
  <div class="field">
    <label for="nama">Nama</label>
    <input
      id="nama"
      type="text"
      bind:value={nama}
      class:invalid={Boolean(errors.nama)}
    />
    {#if errors.nama}
      <small class="error">{errors.nama}</small>
    {/if}
  </div>

  <div class="field">
    <label for="email">Email</label>
    <input
      id="email"
      type="email"
      bind:value={email}
      class:invalid={Boolean(errors.email)}
    />
    {#if errors.email}
      <small class="error">{errors.email}</small>
    {/if}
  </div>

  <div class="field">
    <label for="password">Password</label>
    <input
      id="password"
      type="password"
      bind:value={password}
      class:invalid={Boolean(errors.password)}
    />
    {#if errors.password}
      <small class="error">{errors.password}</small>
    {/if}
  </div>

  <button type="submit">Daftar</button>

  {#if sukses}
    <p class="sukses">{sukses}</p>
  {/if}
</form>

<style>
  .form {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    max-width: 360px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  input {
    padding: 0.45rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.95rem;
  }
  input.invalid {
    border-color: #dc2626;
    background: #fef2f2;
  }
  .error {
    color: #dc2626;
    font-size: 0.84rem;
  }
  button {
    align-self: flex-start;
    padding: 0.45rem 1rem;
    background: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }
  .sukses {
    color: #166534;
    background: #dcfce7;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin: 0;
  }
</style>

<script>
  let nama = $state("");
  let email = $state("");
  let password = $state("");

  let errors = $state({
    nama: "",
    email: "",
    password: "",
  });

  let sukses = $state("");

  function validasi(event) {
    event.preventDefault();
    sukses = "";

    const galatBaru = { nama: "", email: "", password: "" };

    if (nama.trim().length < 2) {
      galatBaru.nama = "Nama minimal 2 karakter.";
    }

    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(email.trim())) {
      galatBaru.email = "Format email tidak valid.";
    }

    if (password.length < 6) {
      galatBaru.password = "Password minimal 6 karakter.";
    }

    errors = galatBaru;

    if (!galatBaru.nama && !galatBaru.email && !galatBaru.password) {
      sukses = `Pendaftaran ${nama.trim()} (${email.trim()}) berhasil.`;
    }
  }
</script>

<form class="form" onsubmit={validasi} novalidate>
  <div class="field">
    <label for="nama">Nama</label>
    <input
      id="nama"
      type="text"
      bind:value={nama}
      class:invalid={Boolean(errors.nama)}
    />
    {#if errors.nama}
      <small class="error">{errors.nama}</small>
    {/if}
  </div>

  <div class="field">
    <label for="email">Email</label>
    <input
      id="email"
      type="email"
      bind:value={email}
      class:invalid={Boolean(errors.email)}
    />
    {#if errors.email}
      <small class="error">{errors.email}</small>
    {/if}
  </div>

  <div class="field">
    <label for="password">Password</label>
    <input
      id="password"
      type="password"
      bind:value={password}
      class:invalid={Boolean(errors.password)}
    />
    {#if errors.password}
      <small class="error">{errors.password}</small>
    {/if}
  </div>

  <button type="submit">Daftar</button>

  {#if sukses}
    <p class="sukses">{sukses}</p>
  {/if}
</form>

<style>
  .form {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    max-width: 360px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  input {
    padding: 0.45rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.95rem;
  }
  input.invalid {
    border-color: #dc2626;
    background: #fef2f2;
  }
  .error {
    color: #dc2626;
    font-size: 0.84rem;
  }
  button {
    align-self: flex-start;
    padding: 0.45rem 1rem;
    background: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }
  .sukses {
    color: #166534;
    background: #dcfce7;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin: 0;
  }
</style>
