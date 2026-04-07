const donatur = [
  {nama:"Rizal", nominal:50000},
  {nama:"Aldi", nominal:100000}
];

const total = donatur.reduce((sum,d)=>sum+d.nominal,0);
document.getElementById("total").textContent = "Rp"+total.toLocaleString();

const listEl = document.getElementById("list");
donatur.forEach(d=>{
  const li = document.createElement("li");
  li.textContent=`${d.nama} - Rp${d.nominal.toLocaleString()}`;
  listEl.appendChild(li);
});
