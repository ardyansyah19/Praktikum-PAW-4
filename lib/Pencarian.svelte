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
