/** Dijalankan sebelum halaman digambar, supaya mode malam nggak berkedip putih dulu. */
export const SKRIP_TEMA = `try{if(localStorage.getItem("rk-tema")==="gelap")document.documentElement.dataset.tema="gelap"}catch(e){}`;
