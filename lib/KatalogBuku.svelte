<script>
  import { onMount } from "svelte";
  import StatusStok from "./StatusStok.svelte";

  let { sumber = "/data/buku.json" } = $props();

  let memuat = $state(true);
  let daftarBuku = $state([]);
  let galat = $state("");

  onMount(async () => {
    memuat = true;
    galat = "";
    try {
      // Jeda singkat agar status memuat dapat diamati dengan jelas
      await new Promise((r) => setTimeout(r, 600));
      const res = await fetch(sumber);
      if (!res.ok) {
        throw new Error(`Gagal memuat data (${res.status})`);
      }
      daftarBuku = await res.json();
    } catch (err) {
      galat = err instanceof Error ? err.message : "Gagal memuat katalog";
      daftarBuku = [];
    } finally {
      memuat = false;
    }
  });
</script>

{#if memuat}
  <p class="memuat">Memuat katalog...</p>
{:else if galat}
  <p class="galat">{galat}</p>
{:else if daftarBuku.length === 0}
  <p class="kosong">Katalog kosong. Belum ada buku yang tersedia.</p>
{:else}
  <ul class="daftar">
    {#each daftarBuku as buku (buku.id)}
      <li>
        <strong>{buku.judul}</strong> oleh {buku.penulis}
        <StatusStok stok={buku.stok} />
      </li>
    {/each}
  </ul>
{/if}

<style>
  .memuat {
    color: #475569;
    font-style: italic;
  }
  .kosong {
    color: #64748b;
  }
  .galat {
    color: #b91c1c;
  }
  .daftar {
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }
  li {
    line-height: 1.5;
  }
</style>
<script>
  import { onMount } from "svelte";
  import StatusStok from "./StatusStok.svelte";

  let { sumber = "/data/buku.json" } = $props();

  let memuat = $state(true);
  let daftarBuku = $state([]);
  let galat = $state("");

  onMount(async () => {
    memuat = true;
    galat = "";
    try {
      // Jeda singkat agar status memuat dapat diamati dengan jelas
      await new Promise((r) => setTimeout(r, 600));
      const res = await fetch(sumber);
      if (!res.ok) {
        throw new Error(`Gagal memuat data (${res.status})`);
      }
      daftarBuku = await res.json();
    } catch (err) {
      galat = err instanceof Error ? err.message : "Gagal memuat katalog";
      daftarBuku = [];
    } finally {
      memuat = false;
    }
  });
</script>

{#if memuat}
  <p class="memuat">Memuat katalog...</p>
{:else if galat}
  <p class="galat">{galat}</p>
{:else if daftarBuku.length === 0}
  <p class="kosong">Katalog kosong. Belum ada buku yang tersedia.</p>
{:else}
  <ul class="daftar">
    {#each daftarBuku as buku (buku.id)}
      <li>
        <strong>{buku.judul}</strong> oleh {buku.penulis}
        <StatusStok stok={buku.stok} />
      </li>
    {/each}
  </ul>
{/if}

<style>
  .memuat {
    color: #475569;
    font-style: italic;
  }
  .kosong {
    color: #64748b;
  }
  .galat {
    color: #b91c1c;
  }
  .daftar {
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }
  li {
    line-height: 1.5;
  }
</style>

<script>
  import { onMount } from "svelte";
  import StatusStok from "./StatusStok.svelte";

  let { sumber = "/data/buku.json" } = $props();

  let memuat = $state(true);
  let daftarBuku = $state([]);
  let galat = $state("");

  onMount(async () => {
    memuat = true;
    galat = "";
    try {
      // Jeda singkat agar status memuat dapat diamati dengan jelas
      await new Promise((r) => setTimeout(r, 600));
      const res = await fetch(sumber);
      if (!res.ok) {
        throw new Error(`Gagal memuat data (${res.status})`);
      }
      daftarBuku = await res.json();
    } catch (err) {
      galat = err instanceof Error ? err.message : "Gagal memuat katalog";
      daftarBuku = [];
    } finally {
      memuat = false;
    }
  });
</script>

{#if memuat}
  <p class="memuat">Memuat katalog...</p>
{:else if galat}
  <p class="galat">{galat}</p>
{:else if daftarBuku.length === 0}
  <p class="kosong">Katalog kosong. Belum ada buku yang tersedia.</p>
{:else}
  <ul class="daftar">
    {#each daftarBuku as buku (buku.id)}
      <li>
        <strong>{buku.judul}</strong> oleh {buku.penulis}
        <StatusStok stok={buku.stok} />
      </li>
    {/each}
  </ul>
{/if}

<style>
  .memuat {
    color: #475569;
    font-style: italic;
  }
  .kosong {
    color: #64748b;
  }
  .galat {
    color: #b91c1c;
  }
  .daftar {
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }
  li {
    line-height: 1.5;
  }
</style>
<script>
  import { onMount } from "svelte";
  import StatusStok from "./StatusStok.svelte";

  let { sumber = "/data/buku.json" } = $props();

  let memuat = $state(true);
  let daftarBuku = $state([]);
  let galat = $state("");

  onMount(async () => {
    memuat = true;
    galat = "";
    try {
      // Jeda singkat agar status memuat dapat diamati dengan jelas
      await new Promise((r) => setTimeout(r, 600));
      const res = await fetch(sumber);
      if (!res.ok) {
        throw new Error(`Gagal memuat data (${res.status})`);
      }
      daftarBuku = await res.json();
    } catch (err) {
      galat = err instanceof Error ? err.message : "Gagal memuat katalog";
      daftarBuku = [];
    } finally {
      memuat = false;
    }
  });
</script>

{#if memuat}
  <p class="memuat">Memuat katalog...</p>
{:else if galat}
  <p class="galat">{galat}</p>
{:else if daftarBuku.length === 0}
  <p class="kosong">Katalog kosong. Belum ada buku yang tersedia.</p>
{:else}
  <ul class="daftar">
    {#each daftarBuku as buku (buku.id)}
      <li>
        <strong>{buku.judul}</strong> oleh {buku.penulis}
        <StatusStok stok={buku.stok} />
      </li>
    {/each}
  </ul>
{/if}

<style>
  .memuat {
    color: #475569;
    font-style: italic;
  }
  .kosong {
    color: #64748b;
  }
  .galat {
    color: #b91c1c;
  }
  .daftar {
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }
  li {
    line-height: 1.5;
  }
</style>
