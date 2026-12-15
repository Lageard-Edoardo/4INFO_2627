
function creaAutomobile(marca, modello, anno, colore, cilindrata) {
  return {

    marca: marca,
    modello: modello,
    anno: anno,
    colore: colore,
    cilindrata: cilindrata,

    accendi: function() {
      console.log(`La ${this.marca} ${this.modello} (${this.colore}) è stata accesa. Motore ${this.cilindrata}cc avviato!`);
    },

    descrivi: function() {
      console.log(`Scheda auto: ${this.marca} ${this.modello}, anno ${this.anno}, colore ${this.colore}, cilindrata ${this.cilindrata}cc.`);
    },
  };
}

const auto1 = creaAutomobile("Fiat", "Panda", 2020, "Bianco", 1200);
const auto2 = creaAutomobile("Alfa Romeo", "Giulia", 2022, "Rosso", 2200);
const auto3 = creaAutomobile("BMW", "Golf", 2019, "Nero", 1600);
const auto4 = creaAutomobile("Ferrari", "Roma", 2023, "Grigio", 3900);
const auto5 = creaAutomobile("Toyota", "Yaris", 2021, "Blu", 1500);

const listaAuto = [auto1, auto2, auto3, auto4, auto5];

listaAuto.forEach((auto, indice) => {
  console.log(`--- Automobile---`);
  auto.descrivi();
  auto.accendi();
});
