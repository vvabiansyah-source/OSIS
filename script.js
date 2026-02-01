let suaraPutra = [0,0,0];
let suaraPutri = [0,0,0];

function tampil(menu) {
  document.getElementById("putra").classList.add("hidden");
  document.getElementById("putri").classList.add("hidden");
  document.getElementById(menu).classList.remove("hidden");
}

function pilihPutra(no) {
  suaraPutra[no-1]++;
  tampilHasil();
}

function pilihPutri(no) {
  suaraPutri[no-1]++;
  tampilHasil();
}

function tampilHasil() {
  let totalPutra = suaraPutra.reduce((a,b)=>a+b,0);
  let totalPutri = suaraPutri.reduce((a,b)=>a+b,0);

  let hp = suaraPutra.map((s,i)=>`Putra ${i+1}: ${(totalPutra? s/totalPutra*100:0).toFixed(2)}%`).join(" | ");
  let hi = suaraPutri.map((s,i)=>`Putri ${i+1}: ${(totalPutri? s/totalPutri*100:0).toFixed(2)}%`).join(" | ");

  document.getElementById("hasilPutra").innerText = hp;
  document.getElementById("hasilPutri").innerText = hi;
}
