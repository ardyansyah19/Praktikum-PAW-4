<script>
  let { header, children, footer } = $props();
</script>

<section class="panel">
  <header class="panel-header">
    {@render header()}
  </header>
  <div class="panel-body">
    {@render children()}
  </div>
  <footer class="panel-footer">
    {@render footer()}
  </footer>
</section>

<style>
  .panel {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    overflow: hidden;
    background: #ffffff;
  }
  .panel-header {
    background: #2563eb;
    color: #ffffff;
    padding: 0.65rem 1rem;
    font-weight: 600;
  }
  .panel-body {
    padding: 1rem;
    color: #1e293b;
  }
  .panel-footer {
    background: #f1f5f9;
    color: #475569;
    padding: 0.55rem 1rem;
    font-size: 0.85rem;
    border-top: 1px solid #e2e8f0;
  }
</style>

<script>
  let { header, children, footer } = $props();
</script>

<section class="panel">
  <header class="panel-header">
    {@render header()}
  </header>
  <div class="panel-body">
    {@render children()}
  </div>
  <footer class="panel-footer">
    {@render footer()}
  </footer>
</section>

<style>
  .panel {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    overflow: hidden;
    background: #ffffff;
  }
  .panel-header {
    background: #2563eb;
    color: #ffffff;
    padding: 0.65rem 1rem;
    font-weight: 600;
  }
  .panel-body {
    padding: 1rem;
    color: #1e293b;
  }
  .panel-footer {
    background: #f1f5f9;
    color: #475569;
    padding: 0.55rem 1rem;
    font-size: 0.85rem;
    border-top: 1px solid #e2e8f0;
  }
</style>

<script>
  let kataKunci = $state("");
  let jumlahKarakter = $derived(kataKunci.length);
</script>

<div class="pencarian">
  <label for="input-cari">Cari judul buku</label>
  <input
    id="input-cari"
    type="text"
    bind:value={kataKunci}
    placeholder="Ketik judul buku..."
  />
  <p>
    Kata kunci: <strong>{kataKunci || "(kosong)"}</strong> ({jumlahKarakter} karakter)
  </p>
</div>

<style>
  .pencarian {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    max-width: 420px;
  }
  input {
    padding: 0.45rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.95rem;
  }
  p {
    margin: 0;
    color: #334155;
    font-size: 0.92rem;
  }
</style>

<script>
  let kataKunci = $state("");
  let jumlahKarakter = $derived(kataKunci.length);
</script>

<div class="pencarian">
  <label for="input-cari">Cari judul buku</label>
  <input
    id="input-cari"
    type="text"
    bind:value={kataKunci}
    placeholder="Ketik judul buku..."
  />
  <p>
    Kata kunci: <strong>{kataKunci || "(kosong)"}</strong> ({jumlahKarakter} karakter)
  </p>
</div>

<style>
  .pencarian {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    max-width: 420px;
  }
  input {
    padding: 0.45rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.95rem;
  }
  p {
    margin: 0;
    color: #334155;
    font-size: 0.92rem;
  }
</style>
