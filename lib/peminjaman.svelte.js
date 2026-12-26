export const keranjang = $state({
  items: [],
});

export function tambahPinjaman(judul) {
  keranjang.items.push(judul);
}
