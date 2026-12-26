<script>
  import FormPendaftaran from "./lib/FormPendaftaran.svelte";
  import KatalogBuku from "./lib/KatalogBuku.svelte";
  import KeranjangBadge from "./lib/KeranjangBadge.svelte";
  import Panel from "./lib/Panel.svelte";
  import Pencarian from "./lib/Pencarian.svelte";
  import StatusStok from "./lib/StatusStok.svelte";
  import { tambahPinjaman } from "./lib/peminjaman.svelte.js";

  const params = new URLSearchParams(window.location.search);
  let soal = $state(params.get("soal") || "1");
  const sumber = params.get("sumber") || "/data/buku.json";
</script>

<main class="container">
  <header class="topbar">
    <h1>Perpustakaan Kampus <span class="sub">— Soal {soal}</span></h1>
    <nav class="tabs">
      <a href="?soal=1" class:aktif={soal === "1"}>Soal 1</a>
      <a href="?soal=2" class:aktif={soal === "2"}>Soal 2</a>
      <a href="?soal=2&sumber=/data/kosong.json">Soal 2 (Kosong)</a>
      <a href="?soal=3" class:aktif={soal === "3"}>Soal 3</a>
    </nav>
  </header>

  {#if soal === "1"}
    <section class="blok">
      <h2>a. Pencarian</h2>
      <Pencarian />
    </section>

    <section class="blok">
      <h2>b. Keranjang (state modul)</h2>
      <div class="keranjang-row">
        <KeranjangBadge />
      </div>
      <div class="btn-group">
        <button onclick={() => tambahPinjaman("Dasar Svelte")}>
          + Pinjam "Dasar Svelte"
        </button>
        <button onclick={() => tambahPinjaman("Jaringan Komputer")}>
          + Pinjam "Jaringan Komputer"
        </button>
      </div>
    </section>

    <section class="blok">
      <h2>c. Status stok</h2>
      <p>Arsitektur Web Modern <StatusStok stok={2} /></p>
      <p>Dasar Svelte <StatusStok stok={0} /></p>
    </section>
  {:else if soal === "2"}
    <section class="blok">
      <h2>Katalog buku</h2>
      <KatalogBuku {sumber} />
    </section>
  {:else if soal === "3"}
    <section class="blok">
      <h2>a. Pendaftaran anggota</h2>
      <FormPendaftaran />
    </section>

    <section class="blok">
      <h2>b. Panel dengan snippet</h2>
      <Panel>
        {#snippet header()}
          Info Perpustakaan
        {/snippet}
        {#snippet children()}
          <p style="margin: 0">Jam buka: Senin–Jumat, 08.00–16.00.</p>
        {/snippet}
        {#snippet footer()}
          Diperbarui 15 Desember 2026
        {/snippet}
      </Panel>
    </section>
  {/if}
</main>

<style>
  :global(body) {
    font-family: system-ui, -apple-system, sans-serif;
    margin: 0;
    background: #f8fafc;
    color: #0f172a;
  }
  .container {
    max-width: 780px;
    margin: 2rem auto;
    padding: 1.5rem 2rem;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
  }
  .topbar {
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 1rem;
    margin-bottom: 1.5rem;
  }
  h1 {
    margin: 0 0 0.65rem 0;
    font-size: 1.65rem;
  }
  .sub {
    color: #64748b;
    font-weight: 400;
    font-size: 1.15rem;
  }
  .tabs {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
  .tabs a {
    text-decoration: none;
    color: #2563eb;
    font-size: 0.9rem;
    padding: 0.2rem 0.55rem;
    border-radius: 4px;
  }
  .tabs a.aktif {
    background: #dbeafe;
    font-weight: 600;
  }
  .blok {
    margin-bottom: 1.75rem;
  }
  h2 {
    font-size: 1.1rem;
    margin: 0 0 0.65rem 0;
    color: #1e293b;
  }
  .keranjang-row {
    margin-bottom: 0.75rem;
  }
  .btn-group {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  button {
    padding: 0.45rem 0.85rem;
    background: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
  }
  button:hover {
    background: #1d4ed8;
  }
</style>
